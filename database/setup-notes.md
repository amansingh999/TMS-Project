# Database Setup Notes

## Engine

- **SQLite** (file-based, persists across restarts)
- **ORM:** Prisma 6
- **Dev database:** `backend/dev.db` (gitignored)
- **Test database:** `backend/test.db` (gitignored)

## Environment

Copy `backend/.env.example` to `backend/.env`:

```
PORT=3001
DATABASE_URL="file:./dev.db"
CORS_ORIGIN=http://localhost:5173
```

## Commands (from repository root)

```bash
npm install
npm run db:migrate    # Apply Prisma migrations
npm run db:seed       # Seed 5 users (admin, agents, users)
npm run db:reset      # Reset DB + re-migrate + re-seed (destructive)
```

## Schema artifacts

| Location | Contents |
|----------|----------|
| `database/schema-or-migrations/schema.prisma` | Prisma schema (copy of canonical) |
| `database/schema-or-migrations/migrations/` | SQL migration history |
| `database/seed-data/seed.ts` | User seed script (copy of canonical) |

**Canonical source** (used by the running app): `backend/prisma/`

## Seeded users

| Name | Role |
|------|------|
| Alice Admin | ADMIN |
| Bob Agent | AGENT |
| Carol Agent | AGENT |
| Dave User | USER |
| Eve User | USER |

No user-management UI — users are referenced by ID in ticket/comment APIs.

## Entities

- **User** — seeded only
- **Ticket** — title, description, priority, status, assignee, creator
- **Comment** — message on a ticket, linked to author
