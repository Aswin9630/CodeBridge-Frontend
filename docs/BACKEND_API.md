# CodeBridge backend API

This contract was checked against the sibling `Backend` source at `5ae4c088999a892b56d4dcd7eee95eb55644a073`. It records route and dependency behavior from inspection. The backend and MongoDB were kept offline during frontend initialization.

Express mounts the routers at `/api/auth` and `/api/request`. The source lives in `src/routes/Authentication`, `src/routes/Connection`, their corresponding controllers, `src/models`, and `src/middlewares/verifyUser.js` in the backend repo.

## Routes

`User` is the serialized user record with `_id` and applicable profile fields. Auth and profile responses can include email and account flags. They omit the password. `Request` is the connection request record with `_id`, `fromUserId`, `toUserId`, `status`, and timestamps.

| Method and path | Auth cookie | Request | Response and current behavior |
| --- | --- | --- | --- |
| `POST /api/auth/signup` | Optional | JSON `firstName`, `lastName`, `email`, `password` and optional profile fields below. | `201 { success: true, message, user }` and sets `token`. `400` validation, `409` duplicate email, `500` on other failures. |
| `POST /api/auth/login` | Optional | JSON `email`, `password`. | Intended `200 { success: true, message, user }` and a `token` cookie. Valid credentials currently return `500` because Express rejects `res.status("200")`. The cookie header is set before the invalid status call. `400` validation and `401` incorrect credentials. |
| `POST /api/auth/logout` | Optional | No body. | Intended `200 { success: true, message }` and cookie removal. The handler lacks the `res` argument and fails with Express's default `500` handling. |
| `GET /api/auth/profile` | Required | No body. | `200 { success: true, user }`. Auth middleware may return `401` or `500`. |
| `PATCH /api/auth/profile/edit` | Required | Partial JSON with at least one allowlisted field. | `200 { success: true, message, data: User }`. `400` for no allowed fields, `404` if the user disappears before update, and a potentially non-JSON `500` on an exception due to the `res.sttus` typo. |
| `GET /api/request/users/request/feed` | Required | Optional query `page` and `limit`. No body. | Declared success is `201 { success: true, message, data: User[] }`. The installed Mongoose version rejects the first projection's second argument, so the handler currently returns JSON `500`. |
| `POST /api/request/send/:status/:toUserId` | Required | `interested` for Connect or `ignored` for Skip. `toUserId` is the target user's MongoDB ID. No body. | `200 { success: true, message, request: Request }`. `404` for an unsupported status or a missing target, `401` for the self/duplicate branches, and `500` on exceptions. The self and duplicate predicates are defective. |
| `POST /api/request/review/:status/:requestId` | Required | `accepted` or `rejected`. `requestId` is the incoming request's MongoDB ID. No body. | Searches for a matching request with the current user as recipient and status `interested`. `404` for unsupported status or no eligible request. Intended `200 { success: true, message, data }`. A matching request currently triggers JSON `500` because `save()` is called on the model. |
| `GET /api/request/users/requests/received` | Required | No body or pagination. | `200 { success: true, data: Request[] }` for incoming `interested` requests. The malformed `populate` expression leaves `fromUserId` as an ID. `500` on exceptions. |
| `GET /api/request/users/requests/connections` | Required | No body or pagination. | Declared success is `200 { data }`, with the intended data containing the other user for each accepted connection. An empty query result returns `{ data: [] }`. Accepted records currently lead to JSON `500` during mapping. |

## Validation and response details

- Signup requires both names to be 2–50 characters in the validator. The model accepts a last name as short as one character, and the signup error message also says one. Signup requires a valid email and a password of 8–72 characters. Login requires a valid email and a nonempty password. Both routes trim and normalize email.
- Optional signup fields are `skills`, `photoURL`, `headline`, `bio`, `currentIndustry`, `experienceLevel`, `interests`, and `lookingFor`. `skills` and `interests` are arrays of nonempty strings, `photoURL` must include a protocol, and signup caps headline, bio, and industry at 120, 1,000, and 100 characters respectively.
- Profile edit accepts `firstName`, `lastName`, `headline`, `bio`, `skills`, `photoURL`, `currentIndustry`, `experienceLevel`, `interests`, `lookingFor`, and `location` with `city` and `country`. It discards extra fields and applies Mongoose validators. Send both location values when updating location because the controller sets the object as a whole. The signup-specific URL and industry checks are absent on profile edit.
- Signup accepts `beginner`, `intermediate`, `experienced`, and `expert` as experience levels. The schema accepts `beginner`, `student`, `intermediate`, `experience`, and `expert`. The supported intersection is `beginner`, `intermediate`, and `expert`.
- `lookingFor` accepts `mentor`, `mentee`, `co-founder`, `developer`, `designer`, `collaborator`, and `networking`.
- Signup and login validation errors use `400 { success: false, message, errors: [{ field, message }] }`. Handled errors usually use `{ success: false, message }`. Connections success omits `success`. Express default responses can be non-JSON.
- Feed pagination parses integers, defaults `page` to 1 and `limit` to 10, caps `limit` at 50, and calculates `(page - 1) * limit`. The controller has no lower-bound validation, stable sort, total, cursor, or `hasMore` field. With an eligibility set that changes after every action, offset pagination can skip users.

## Session and integration

- Signup and login sign a JWT containing the user ID. The JWT expiry is configurable and defaults to one day. The `token` cookie lasts 24 hours and uses `HttpOnly`, `SameSite=Lax`, and `Secure` in production. Middleware verifies the cookie and loads the user on each protected request. Missing, expired, or invalid tokens and missing users produce `401`. Other authentication failures can produce `500`.
- Later API services should use native `fetch` with `async`/`await`, `try`/`catch`, JSON headers when sending JSON, and `credentials: 'include'`. Check `response.ok` or the explicit status, parse responses safely, and normalize errors. Select the payload using the route contract (`user`, `data`, or `request`). Interpret `401` by endpoint because connection sending also uses it for business branches.
- Plan to restore the session through `GET /api/auth/profile` during the auth phase. Treat a profile `401` as signed out and distinguish server and network failures. Keep the JWT in the HTTP-only cookie.
- The backend installs `cors` but does not register it. In development, use relative `/api` requests through Vite's proxy. The backend source fallback is port `3001`. Confirm the actual development port before live integration. Production API routing and cookie deployment require separate review.

## Additional blockers and coverage gaps

- The feed repeats `_id` in its eligibility filter, overwriting the exclusion for existing requests. It needs a projection that supplies the public fields required by the discovery card.
- The send handler compares a user document to an ObjectId and queries a nonexistent sender field for duplicate requests. Its compound index allows duplicates. Disable repeat submissions in the UI while a write is pending and advance only after success.
- Accepted connections call a nonexistent `.string()` method on an ObjectId and attempt to populate `toUserId`, which has no user reference in the schema. Received requests currently lack sender display data.
- Auth imports use lowercase `authentication` for directories tracked as `Authentication`. This can prevent startup on a case-sensitive filesystem.
- Photos are URL-based. The API has no upload, messaging, notifications, password recovery, or settings routes and exposes no onboarding completion field. Account flags exist in the schema and are unenforced by the inspected auth flow.

Backend fixes require separate explicit approval for each issue.
