# CodeBridge frontend

## Scope and workflow

- This is the independent CodeBridge React frontend. Inspect the sibling `Backend` folder for API contracts. Each backend change requires explicit user approval for that issue.
- Keep repositories, dependencies, lockfiles, and environment files separate. Never copy or expose secrets.
- Implement only the approved phase. Report backend blockers and wait for approval before fixing them or starting another phase.
- Run `npm run lint` and `npm run build` after implementation. Report changed files and verification results. Update the relevant docs when approved work changes architecture or API assumptions.
- Commit or push only with explicit user approval.

## Technology and architecture

- Use modern JavaScript, JSX, ES modules, functional React components, and hooks. Keep the project free of TypeScript source and configuration.
- Use React, Vite, Tailwind CSS v4, Redux Toolkit, React Redux, declarative React Router, and Lucide React. Add Motion or GSAP only when an approved feature requires it.
- Use native Fetch with `async`/`await`, `try`/`catch`, appropriate headers, and `credentials: 'include'` for cookie-based auth. Check HTTP status and handle JSON and non-JSON errors. Follow the backend source for endpoint and response contracts.
- Keep API services separate from presentation. Organize by feature, reuse components where appropriate, and keep abstractions proportional to the work.
- Use Redux for shared state and local state for component interactions. Keep JWTs in the server-issued HTTP-only cookie. Never persist them in Redux, `localStorage`, or `sessionStorage`.
- Keep Axios, TanStack Query, RTK Query, Zustand, and frontend testing libraries out of the project.

## Design

- Follow [Platinum Signature](docs/DESIGN_SYSTEM.md) and review the user's reference images before implementing each page.
- Keep the light visual language consistent. Support responsive layouts, keyboard access, and reduced motion.
- Discovery displays one developer profile at a time. Advance the card after the Connect or Skip request succeeds.
