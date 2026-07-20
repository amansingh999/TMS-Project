# Requirement Analysis

## Selected Project Option

**Support Ticket Management System** — internal tool for managing support tickets through a defined lifecycle.

## My Understanding (in your own words)

Users need a small internal application to create support tickets, assign them to agents, discuss them via comments, and track progress through statuses. The hardest requirement is the **ticket status state machine**: only specific transitions are allowed, the backend must reject invalid transitions, and the UI must show meaningful errors. Users are seeded in the database; there is no user-registration UI. The system must persist data across restarts and validate input at the API layer.

## Functional Requirements

| # | Requirement |
|---|-------------|
| 1 | **User** entity (seeded only) — id, name, email, role |
| 2 | **Ticket** entity — title, description, priority, status, assignee, creator, timestamps |
| 3 | **Comment** entity — message on a ticket, author, timestamp |
| 4 | Create a ticket |
| 5 | List and view tickets |
| 6 | Update ticket fields: title, description, priority, assignee |
| 7 | Change status only through valid transitions (state machine) |
| 8 | Add comments to a ticket |
| 9 | Search tickets by keyword (title/description) and filter by status |
| 10 | Persist data in a database |
| 11 | Backend validation for all writes |
| 12 | Frontend error handling for API failures |
| 13 | Integration tests proving state machine rules |

### Status transitions (allowed only)

- Open → In Progress
- In Progress → Resolved
- Resolved → Closed
- Open → Cancelled
- In Progress → Cancelled

All other transitions must be **rejected by the backend**.

## Non-Functional Requirements

- Runnable locally with minimal setup (Node.js, npm)
- Clear separation: API (Express) / UI (React) / data (Prisma + SQLite)
- Consistent JSON error format for API consumers
- No secrets committed to the repository
- Integration tests runnable via single command (`npm test`)

## Assumptions

- No authentication UI — `createdById` is selected from seeded users in forms
- SQLite is sufficient for assessment/demo (production could use PostgreSQL)
- Single-tenant internal tool (no multi-org isolation)
- Keyword search is case-sensitive on SQLite (`contains`); acceptable for scope
- English-only UI

## Clarifications (questions for a product owner)

1. Should agents be the only valid assignees, or can any user be assigned?
2. Can tickets be reopened from Closed/Cancelled?
3. Should search include comment text, or only ticket title/description?
4. Is pagination required for ticket list at scale?

**Decisions taken:** Assignees limited to AGENT/ADMIN in UI; terminal states have no outbound transitions; search is title/description only; no pagination in v1.

## Edge Cases

| Scenario | Expected behavior |
|----------|-------------------|
| Invalid status transition | HTTP 422 `INVALID_STATUS_TRANSITION` |
| Unknown ticket/user ID | HTTP 404 |
| Invalid `createdById` / `assignedToId` | HTTP 400 `INVALID_REFERENCE` |
| Empty title/description/message | HTTP 400 `VALIDATION_ERROR` |
| Empty PATCH body (no fields) | HTTP 400 |
| Empty search query `?q=` | HTTP 400 |
| Status change via general ticket PATCH | Not allowed — dedicated `/status` endpoint only |
| Terminal status (Closed/Cancelled) | No further transitions |
