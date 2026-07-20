# Support Ticket Management System (TMS)

Internal tool for managing support tickets — create, update, assign, comment, search, and track tickets through a defined lifecycle.

## Tech Stack

- **Backend:** Node.js, Express, TypeScript, Prisma, SQLite
- **Frontend:** React, Vite (Phase 5+)

## Prerequisites

- Node.js 18+
- npm 9+

## Getting Started

```bash
# Install dependencies
npm install

# Copy environment file and adjust if needed
cp backend/.env.example backend/.env

# Run database migrations
npm run db:migrate

# Seed users
npm run db:seed

# Start development server
npm run dev

# In a second terminal, start the frontend
npm run dev:frontend
```

- Backend API: `http://localhost:3001`
- Frontend UI: `http://localhost:5173`

The frontend proxies `/api` requests to the backend during development.

## API Endpoints

### Users

| Method | Endpoint         | Description        |
|--------|------------------|--------------------|
| GET    | `/api/health`    | Health check       |
| GET    | `/api/users`     | List seeded users  |
| GET    | `/api/users/:id` | Get user by ID     |

### Tickets (Phase 2)

| Method | Endpoint           | Description                                      |
|--------|--------------------|--------------------------------------------------|
| GET    | `/api/tickets`     | List tickets (`?status=`, `?q=` search)          |
| GET    | `/api/tickets/:id` | Get ticket details                               |
| GET    | `/api/tickets/:id/comments` | List comments for a ticket              |
| POST   | `/api/tickets`     | Create ticket (default status: `OPEN`)           |
| POST   | `/api/tickets/:id/comments` | Add a comment to a ticket               |
| PATCH  | `/api/tickets/:id` | Update title, description, priority, or assignee |
| PATCH  | `/api/tickets/:id/status` | Change ticket status (state machine enforced) |

**List tickets query parameters:**

| Param    | Description                                      |
|----------|--------------------------------------------------|
| `status` | Filter by ticket status (e.g. `OPEN`)            |
| `q`      | Keyword search in title and description          |

Example: `GET /api/tickets?status=OPEN&q=login`

**Status transition body example:**

```json
{
  "status": "IN_PROGRESS"
}
```

**Allowed transitions:**

- `OPEN` → `IN_PROGRESS`, `CANCELLED`
- `IN_PROGRESS` → `RESOLVED`, `CANCELLED`
- `RESOLVED` → `CLOSED`

All other transitions return `422 INVALID_STATUS_TRANSITION`.

**Create ticket body example:**

```json
{
  "title": "Cannot login",
  "description": "User reports login failure after password reset",
  "priority": "HIGH",
  "createdById": "<user-uuid>",
  "assignedToId": "<agent-uuid>"
}
```

**Update ticket body example** (all fields optional, at least one required):

```json
{
  "title": "Updated title",
  "priority": "URGENT",
  "assignedToId": null
}
```

Status changes use the dedicated `/status` endpoint only — they cannot be changed via `PATCH /api/tickets/:id`.

**Add comment body example:**

```json
{
  "message": "Investigating the issue now.",
  "createdById": "<user-uuid>"
}
```

## Frontend

### Phase 5
- Ticket list view with status, priority, assignee, and creator
- Create ticket modal with validation error display

### Phase 6
- Ticket detail page (`/tickets/:id`)
- Edit title, description, priority, and assignee
- Status changes with only valid transitions shown
- Clear error display for invalid status transitions (`422`)

### Phase 7
- Search and filter tickets by keyword and status on the list page
- Comment thread on ticket detail page with add-comment form

```bash
npm run dev:frontend
```

Open `http://localhost:5173` (backend must be running on port 3001).

## Testing

```bash
# Run integration tests (uses isolated backend/test.db)
npm test
```

## Project Structure

```
tms/
├── backend/          # Express API + Prisma (canonical API source)
├── frontend/         # React SPA (Vite)
├── database/         # Assessment: schema copies + setup notes
├── tests/            # Assessment: points to backend/tests/
├── src/              # Assessment: README mapping to backend/src + frontend/src
├── ai-prompts/       # Assessment: prompt history by activity
└── tool-specific/
    └── cursor-workflow/   # Assessment: Cursor phased workflow
```

Runnable source code lives in `backend/src/` and `frontend/src/`. Integration tests live in `backend/tests/`.

## Assessment Submission Structure

This repo is organized for the **AI Practical Assessment** submission. Key documentation:

| Document | Purpose |
|----------|---------|
| `candidate-info.md` | Your details and setup summary |
| `requirements-analysis.md` | Requirements breakdown |
| `acceptance-criteria.md` | Checklist (core items complete) |
| `implementation-plan.md` | 7-phase delivery plan |
| `design-notes.md` | Architecture and decisions |
| `api-contract.md` | REST API specification |
| `data-model.md` | Prisma schema and relationships |
| `ui-flow.md` | User journeys |
| `test-strategy.md` / `test-results.md` | Testing approach and output |
| `debugging-notes.md` | Issues found and fixed |
| `reflection.md` | AI usage reflection |
| `final-ai-usage-summary.md` | Summary for assessors |
| `ai-prompts/` | Prompt history (planning → documentation) |
| `tool-specific/cursor-workflow/` | How Cursor was used |

Before submitting: fill placeholders in `candidate-info.md`, add screenshots to `pr-description.md`, and optionally rename the root folder to `ai-practical-assessment`.

## Development Phases

1. **Phase 1** — Foundation: DB schema, seed users, health + users API
2. **Phase 2** — Ticket CRUD API ✅
3. **Phase 3** — Status state machine + integration tests ✅
4. **Phase 4** — Comments + search/filter API ✅
5. **Phase 5** — Frontend: list + create tickets ✅
6. **Phase 6** — Ticket detail, edit, assign, status UI ✅
7. **Phase 7** — Comments + search/filter UI ✅
