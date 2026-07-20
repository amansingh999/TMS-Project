# AI Prompts — Planning

## Session 1: Initial architecture request

**Mode:** Ask  
**Date:** 2026-07-13

### Prompt

> I want to build a **Support Ticket Management System** from scratch. Please act as a senior software architect and full-stack engineer.
>
> Before writing any code, analyze the requirements and create a complete development plan. Decide the most suitable tech stack, project structure, folder organization, database design, API structure, coding standards, testing strategy, and development roadmap.
>
> **Important:** Do **not** generate the entire project at once. Break the implementation into small, logical phases where each phase produces a working, testable application. After completing each phase, stop, explain what was implemented, ensure there are no build or runtime errors, and wait for my approval before continuing to the next phase.
>
> Features: User (seeded), Ticket, Comment — create/update/list/view tickets, assign, comments, search/filter, persistence, backend validation, error handling, integration tests for status state machine.
>
> Status transitions: Open → In Progress, In Progress → Resolved, Resolved → Closed, Open → Cancelled, In Progress → Cancelled. Any other transition must be rejected.
>
> Start by proposing the complete implementation plan and Phase 1 only.

### AI response summary

- 7-phase roadmap (foundation → CRUD → state machine → comments/search → frontend phases)
- Stack: TypeScript, Express, Prisma, SQLite, React, Vite, Zod, Vitest + Supertest
- Monorepo: `backend/` + `frontend/`
- Dedicated `PATCH /tickets/:id/status` endpoint
- Full Prisma schema upfront in Phase 1
- Detailed Phase 1 scope only

### Decision

| Item | Outcome |
|------|---------|
| Phased delivery | **Accepted** — matches requirement |
| Tech stack | **Accepted** — no changes requested |
| Separate status endpoint | **Accepted** |
| SQLite | **Accepted** |
| 7 phases | **Accepted** |

### Next step

User switched to Agent mode and said **"Proceed with Phase 1"**.
