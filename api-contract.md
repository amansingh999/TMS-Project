# API Contract

Base URL: `http://localhost:3001/api`

All successful responses: `{ "data": <payload> }`

All error responses: `{ "error": { "code": string, "message": string, "details"?: object } }`

---

## GET /health

**Purpose:** Health check

### Response

```json
{ "status": "ok" }
```

---

## GET /users

**Purpose:** List seeded users (for dropdowns)

### Response

```json
{
  "data": [
    { "id": "uuid", "name": "Dave User", "email": "dave.user@tms.local", "role": "USER" }
  ]
}
```

---

## GET /users/:id

**Purpose:** Get one user

### Error Responses

| HTTP | Code |
|------|------|
| 404 | `USER_NOT_FOUND` |

---

## GET /tickets

**Purpose:** List tickets (newest first)

### Query parameters

| Param | Type | Description |
|-------|------|-------------|
| status | enum | Filter by ticket status |
| q | string | Keyword search in title and description |

### Validation Rules

- `q` if present must be non-empty after trim
- `status` must be valid `TicketStatus` enum

### Error Responses

| HTTP | Code |
|------|------|
| 400 | `VALIDATION_ERROR` |

---

## GET /tickets/:id

**Purpose:** Ticket detail with `createdBy` and `assignedTo`

### Error Responses

| HTTP | Code |
|------|------|
| 404 | `TICKET_NOT_FOUND` |

---

## POST /tickets

**Purpose:** Create ticket (default status `OPEN`)

### Request

```json
{
  "title": "Cannot login",
  "description": "User reports login failure",
  "priority": "HIGH",
  "createdById": "uuid",
  "assignedToId": "uuid-or-null"
}
```

### Validation Rules

- `title`: required, 1–200 chars
- `description`: required, 1–5000 chars
- `priority`: optional, default `MEDIUM`
- `createdById`: required UUID, must exist
- `assignedToId`: optional UUID, must exist if provided

### Response

HTTP `201` with created ticket object.

---

## PATCH /tickets/:id

**Purpose:** Update title, description, priority, assignee (**not status**)

### Request

```json
{
  "title": "Updated title",
  "priority": "URGENT",
  "assignedToId": null
}
```

### Validation Rules

- At least one field required
- `assignedToId: null` unassigns ticket

---

## PATCH /tickets/:id/status

**Purpose:** Change ticket status (state machine enforced)

### Request

```json
{ "status": "IN_PROGRESS" }
```

### Validation Rules

- `status` required, valid enum
- Transition must be allowed from current status

### Error Responses

| HTTP | Code | Details |
|------|------|---------|
| 422 | `INVALID_STATUS_TRANSITION` | `{ "from", "to" }` |
| 404 | `TICKET_NOT_FOUND` | |

---

## GET /tickets/:id/comments

**Purpose:** List comments for ticket (oldest first)

### Error Responses

| HTTP | Code |
|------|------|
| 404 | `TICKET_NOT_FOUND` |

---

## POST /tickets/:id/comments

**Purpose:** Add comment

### Request

```json
{
  "message": "Investigating now.",
  "createdById": "uuid"
}
```

### Validation Rules

- `message`: required, 1–2000 chars
- `createdById`: required UUID, must exist

### Response

HTTP `201` with created comment.
