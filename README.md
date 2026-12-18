# CodeBridge frontend

CodeBridge is a professional developer networking and collaboration platform. This repository contains its React frontend. The current implementation serves a temporary Platinum Signature foundation screen at `/`.

## Stack

React, modern JavaScript and JSX, Vite, Tailwind CSS v4, declarative React Router, Redux Toolkit, React Redux, Lucide React, and ESLint. API integration will use native Fetch and the backend-issued HTTP-only session cookie.

## Getting started

Use Node.js 22.13 or later within the Node 22 line and npm. Phase 2 was verified with Node.js 22.23.3 and npm 10.9.9. From the frontend folder in PowerShell, run:

```powershell
npm.cmd ci
Copy-Item -LiteralPath '.env.example' -Destination '.env.local'
npm.cmd run dev
```

Copy the environment template on first setup. Keep any existing local overrides on subsequent runs. Vite serves the frontend at [http://localhost:5173](http://localhost:5173) and reports an error if the port is occupied.

| Variable | Purpose | Example |
| --- | --- | --- |
| `VITE_API_BASE` | Public browser API path for future service functions | `/api` |
| `API_PROXY_TARGET` | Vite development server's backend target | `http://127.0.0.1:3001` |

Keep private environment files local. Use `.env.example` for public defaults and never copy backend credentials into this repository.

## Checks and build

```powershell
npm.cmd run lint
npm.cmd run build
npm.cmd run preview
```

The build is generated in `dist/`. Preview serves the production bundle for local inspection.

## Backend relationship

`CodeBridge-Frontend` and the sibling `Backend` folder are independent applications with separate repositories, dependencies, lockfiles, and environment configuration. In development, Vite forwards `/api` to `API_PROXY_TARGET` with the full path preserved. The configured default uses the backend's source fallback port. The production deployment will configure its own API routing.

The temporary frontend screen runs with the backend offline. Phase 2 includes the Redux store and router setup. Live authentication, protected routes, discovery, and other application pages are pending.

## Project references

- [Backend API and integration notes](docs/BACKEND_API.md)
- [Platinum Signature design direction](docs/DESIGN_SYSTEM.md)
- [Development plan](docs/DEVELOPMENT_PLAN.md)
- [Project instructions for Codex](AGENTS.md)

Place supplied raw design references in `design/references/` and approved application assets in `src/assets/` or `public/` as appropriate.
