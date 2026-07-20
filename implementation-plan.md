# Implementation Plan

## Overview

Deliver a full-stack Support Ticket Management System in **seven incremental phases**, each producing a runnable, testable application. Backend-first approach ensures the state machine and validation are proven before UI work.

**Stack:** TypeScript, Express, Prisma, SQLite, React, Vite, Vitest, Supertest.

## Task Breakdown

| Phase | Focus | Key deliverables |
|-------|--------|------------------|
| 1 | Foundation | Monorepo, Prisma schema, migrations, seed users, health + users API |
| 2 | Ticket CRUD | Create, list, get, update; Zod validation; error middleware |
| 3 | State machine | `PATCH /tickets/:id/status`, pure transition logic, 22 integration tests |
| 4 | Comments + search | Comment API, `?status=` and `?q=` on list tickets |
| 5 | Frontend base | React app, ticket list, create modal, API client |
| 6 | Detail UI | View/edit ticket, assignee, status selector with error display |
| 7 | Comments + filter UI | Comment thread, search/filter on list page |

## Milestones

1. **M1** — API boots, DB migrated, users seeded
2. **M2** — Full ticket CRUD without status changes on PATCH
3. **M3** — State machine enforced; all transition tests green
4. **M4** — Comments and search/filter APIs complete
5. **M5** — End-to-end create + list in browser
6. **M6** — Full ticket lifecycle manageable in UI
7. **M7** — Feature-complete per core acceptance criteria

## AI Usage Plan

- **Phase 0:** AI generates architecture plan; human approves stack and phasing
- **Per phase:** Human says "Proceed with Phase N"; AI implements only that scope
- **After each phase:** Human (or AI) runs build/tests; human approves next phase
- **Submission:** AI generates assessment docs from implementation history
- **Human responsibility:** Fill candidate info, verify tests, review AI code, reject unsafe patterns

## Risks

| Risk | Impact |
|------|--------|
| Invalid transitions slip through | High — core requirement |
| AI generates entire app at once | Hard to review/test |
| SQLite search case sensitivity | Medium — UX quirk |
| No auth | Medium — acceptable for scope |
| Zod/dependency version drift | Low — build failures |

## Mitigation

- Dedicated status endpoint + pure `status-machine.ts` + mandatory integration tests
- Strict phased delivery with approval gates
- Document search limitation; optional future `mode: insensitive` on Postgres
- Document assumption; use seeded user dropdowns in UI
- Pin dependencies; fix build errors before proceeding
