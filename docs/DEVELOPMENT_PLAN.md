# CodeBridge development plan

## Completed groundwork

- Phase 1 covered workspace verification, backend source inspection, API contracts, and the approved frontend stack and design direction.
- JavaScript and JSX are the selected frontend language and component format. The applications have independent repositories and dependency trees.

## Phase 2 — Frontend foundation

Scope includes Vite, Tailwind CSS v4, ESLint, declarative React Router, a Redux store, the development proxy, a frontend-only environment example, and project documentation. The root route hosts a temporary verification screen. The Redux session starts `unknown`. This phase ends with frontend lint, build, and local server checks.

## Future phases

1. **Platinum Signature design system.** Review the supplied references and approve typography, palette, spacing, borders, focus states, and motion principles. Implement shared CSS tokens and the first reusable controls and surfaces.
2. **Landing and authentication.** Build the landing hero, metallic strands, and signup and login screens once their references are supplied. Integrate the Fetch service, session restoration, protected routing, and logout after the backend fixes are approved.
3. **Discovery.** Build the single-card experience, keyboard and button actions, swipe gestures, and loading, empty, and retry states. Integrate the live feed and request writes once those contracts work reliably.
4. **Profile and network.** Build profile, edit, onboarding, connection requests, and network screens as reference images and working contracts become available.
5. **Later features.** Scope settings, messaging, notifications, and production API routing before implementation.

The route plan covers `/`, `/login`, `/signup`, `/discover`, `/profile`, `/profile/edit`, `/onboarding`, `/requests`, `/network`, and `/settings`. Only `/` is wired in Phase 2.

## Backend dependencies

Login and logout block reliable session transitions. The feed and send logic block production discovery. Accept/reject and user population affect requests and network. Profile validation also has gaps. The [backend API notes](BACKEND_API.md) record the current behavior and affected routes.

Proceed only with explicit user approval for the next phase. Each backend fix requires separate explicit approval. Live backend and database verification starts only when authorized.
