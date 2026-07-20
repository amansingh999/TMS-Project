# Design Notes

## Architecture Overview

```
┌─────────────────┐     HTTP/JSON      ┌──────────────────────────────┐
│  React SPA      │ ◄────────────────► │  Express API (TypeScript)     │
│  frontend/      │   /api proxy       │  backend/                     │
└─────────────────┘                    │  routes → controllers →       │
                                       │  services → Prisma            │
                                       └──────────────┬───────────────┘
                                                      │
                                                      ▼
                                              ┌───────────────┐
                                              │ SQLite (file) │
                                              └───────────────┘
```

Monorepo with npm workspaces: `backend/`, `frontend/`.

## Frontend Design

- **React 19 + Vite + React Router**
- Pages: `TicketListPage`, `TicketDetailPage`
- Components: `TicketList`, `TicketForm`, `TicketEditForm`, `StatusSelector`, `CommentList`, `CommentForm`, `SearchFilter`, `ErrorMessage`, `Layout`
- API client: `apiFetch` wrapper with `ApiError` and validation field parsing
- Dev proxy: Vite proxies `/api` → `localhost:3001`
- Status UI mirrors backend rules via `frontend/src/utils/status-machine.ts`

## Backend Design

- **Express** with layered architecture:
  - `routes/` — HTTP mapping, Zod `validateBody` middleware
  - `controllers/` — request/response, param parsing
  - `services/` — business logic, Prisma calls
  - `validators/` — Zod schemas
  - `middleware/error-handler.ts` — `AppError`, `ZodError`
- **Status changes** isolated to `PATCH /api/tickets/:id/status`
- **`createApp()`** exported for Supertest without listening on a port

## Database Design

See `data-model.md`. Prisma schema with User, Ticket, Comment. SQLite file `backend/dev.db`. Cascade delete on comments when ticket deleted.

## Validation Strategy

- **Zod** at API boundary (`validateBody`, query parsing in controller)
- **Business rules** in services (`assertUserExists`, `assertValidTransition`)
- **Frontend** displays `VALIDATION_ERROR` field errors and business error messages

## Error Handling Strategy

| Code | HTTP | Example |
|------|------|---------|
| `VALIDATION_ERROR` | 400 | Missing title |
| `INVALID_REFERENCE` | 400 | Unknown `createdById` |
| `TICKET_NOT_FOUND` | 404 | Bad ticket ID |
| `INVALID_STATUS_TRANSITION` | 422 | Open → Closed |
| `INTERNAL_SERVER_ERROR` | 500 | Unexpected |

Frontend: `ErrorMessage` banner for page-level errors; inline errors on forms and status selector.

## Testing Strategy Link

See `test-strategy.md` and `test-results.md`. Mandatory state machine coverage in `backend/tests/integration/tickets.status-machine.test.ts`.
