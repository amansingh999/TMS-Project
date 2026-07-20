# AI Prompts — Design

Design decisions were produced in the initial planning session (Ask mode) and refined during implementation.

## Stack selection

| Layer | Choice | Accepted? |
|-------|--------|-----------|
| Language | TypeScript | Yes |
| Backend | Express | Yes |
| ORM | Prisma | Yes |
| Database | SQLite | Yes |
| Validation | Zod | Yes |
| Frontend | React + Vite | Yes |
| Tests | Vitest + Supertest | Yes |

**Rejected:** Next.js full-stack — kept API and SPA separate for clearer integration testing.

## Architecture

```
React SPA → Express REST → Services → Prisma → SQLite
```

- **Layers:** routes → controllers → services → Prisma
- **State machine:** pure `status-machine.ts`, called only from ticket service
- **Status API:** dedicated endpoint, not general PATCH

## Database design

- **User** — seeded only, read-only API
- **Ticket** — title, description, priority, status, assignee, creator
- **Comment** — message, ticketId, createdById
- **Enums:** Role, Priority, TicketStatus

Full schema created in Phase 1 migration even though ticket APIs came in Phase 2.

## API error format

```json
{
  "error": {
    "code": "INVALID_STATUS_TRANSITION",
    "message": "...",
    "details": { "from": "OPEN", "to": "CLOSED" }
  }
}
```

## Frontend design

- List page (`/`) — tickets table, create modal, search/filter (Phase 7)
- Detail page (`/tickets/:id`) — edit, status, comments (Phases 6–7)
- Frontend state machine mirrors backend for dropdown UX; backend is source of truth

## Assumptions documented

- No authentication — `createdById` from form body
- No pagination on list (v1)
- SQLite `contains` search is case-sensitive
