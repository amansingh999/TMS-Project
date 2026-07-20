# Source Code Layout

This assessment uses an npm workspaces monorepo. Application source code lives in:

| Path | Description |
|------|-------------|
| `backend/src/` | Express API — routes, controllers, services, validators, middleware |
| `frontend/src/` | React SPA — pages, components, API client, types |

## Backend entry points

- `backend/src/index.ts` — server startup
- `backend/src/app.ts` — Express app factory (used by tests)

## Frontend entry points

- `frontend/src/main.tsx` — React bootstrap
- `frontend/src/App.tsx` — routing
