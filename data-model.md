# Data Model

## Entity Relationship

```
User 1──* Ticket (createdBy)
User 1──* Ticket (assignedTo, optional)
User 1──* Comment (createdBy)
Ticket 1──* Comment
```

## User

| Field | Type | Notes |
|-------|------|-------|
| id | UUID | Primary key |
| name | String | Display name |
| email | String | Unique |
| role | Enum | ADMIN, AGENT, USER |

**Seeded only** — no CRUD UI.

## Ticket

| Field | Type | Notes |
|-------|------|-------|
| id | UUID | Primary key |
| title | String | Max 200 chars (validated) |
| description | String | Max 5000 chars |
| priority | Enum | LOW, MEDIUM, HIGH, URGENT; default MEDIUM |
| status | Enum | See state machine below; default OPEN |
| assignedToId | UUID? | FK → User |
| createdById | UUID | FK → User, required |
| createdAt | DateTime | Auto |
| updatedAt | DateTime | Auto |

## Comment

| Field | Type | Notes |
|-------|------|-------|
| id | UUID | Primary key |
| ticketId | UUID | FK → Ticket, cascade delete |
| message | String | Max 2000 chars |
| createdById | UUID | FK → User |
| createdAt | DateTime | Auto |

## Ticket Status State Machine

```
OPEN ──────────► IN_PROGRESS ──────► RESOLVED ──────► CLOSED
  │                    │
  └────► CANCELLED ◄───┘
```

| From | Allowed to |
|------|------------|
| OPEN | IN_PROGRESS, CANCELLED |
| IN_PROGRESS | RESOLVED, CANCELLED |
| RESOLVED | CLOSED |
| CLOSED | _(none — terminal)_ |
| CANCELLED | _(none — terminal)_ |

Implementation: `backend/src/services/status-machine.ts`

## Schema location

- Canonical: `backend/prisma/schema.prisma`
- Submission copy: `database/schema-or-migrations/schema.prisma`
