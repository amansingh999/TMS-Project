# AI Prompts — Implementation

Each phase was triggered with a short approval prompt after verifying the previous phase.

---

## Phase 1 — Foundation

**Prompt:** `Proceed with Phase 1`  
**Mode:** Agent

**AI output:**
- Monorepo with npm workspaces
- Express + TypeScript backend scaffold
- Prisma schema (User, Ticket, Comment) + migration
- Seed 5 users
- `GET /api/health`, `GET /api/users`, `GET /api/users/:id`
- `.gitignore`, `.env.example`, README

**Accepted:** Full schema upfront, layered structure, `createApp()` for testability.

**Validated:** `npm run dev`, health + users API, data persists after restart.

**Branch:** `cursor/tms-phase-1-foundation`

---

## Phase 2 — Ticket CRUD API

**Prompt:** `Proceed with Phase 2`  
**Mode:** Agent

**AI output:**
- Zod validators + `validateBody` middleware
- `GET/POST /api/tickets`, `GET/PATCH /api/tickets/:id`
- `AppError`, consistent error JSON
- `parseIdParam()` utility

**Accepted:** All endpoints as planned.

**Changed:** Zod `required_error` → `.min(1, 'message')` after Zod 4 build failure.

**Validated:** `npm run build`, manual API calls.

**Branch:** `cursor/tms-phase-2-ticket-crud`

---

## Phase 3 — Status state machine

**Prompt:** `Proceed with Phase 3`  
**Mode:** Agent

**AI output:**
- `backend/src/services/status-machine.ts`
- `PATCH /api/tickets/:id/status`
- 22 integration tests (valid + invalid transitions)
- Status blocked on general PATCH

**Accepted:** Separate status endpoint, 422 for invalid transitions.

**Validated:** `npm test` — 22/22 passed; user asked "how i test phase 3" — manual curl/PowerShell steps provided.

**Branch:** `cursor/tms-phase-3-status-machine`

---

## Phase 4 — Comments + search/filter API

**Prompt:** `Proceed with Phase 4`  
**Mode:** Agent

**AI output:**
- `GET/POST /api/tickets/:id/comments`
- `GET /api/tickets?status=&q=`
- 13 additional integration tests (35 total)

**Accepted:** Query params on existing list endpoint.

**Validated:** `npm test` — 35/35 passed.

**Branch:** `cursor/tms-phase-4-comments-search`

---

## Phase 5 — Frontend foundation

**Prompt:** `Proceed with Phase 5`  
**Mode:** Agent

**AI output:**
- Vite + React 19 + React Router
- API client, ticket list, create modal
- Dev proxy `/api` → `:3001`

**Accepted:** Plain CSS (no Tailwind) to match minimal scope.

**Validated:** `npm run build:frontend`, manual UI test.

**Branch:** `cursor/tms-phase-5-frontend`

---

## Phase 6 — Ticket detail UI

**Prompt:** `Proceed with Phase 6`  
**Mode:** Agent

**AI output:**
- Route `/tickets/:id`
- `TicketEditForm`, `StatusSelector`
- Frontend `utils/status-machine.ts`
- 422 error display on invalid status

**Accepted:** Mirror backend transitions in dropdown.

**Changed:** Moved status badge CSS to global `index.css`.

**Validated:** Build + manual status change flows.

**Branch:** `cursor/tms-phase-6-ticket-detail`

---

## Phase 7 — Comments + search/filter UI

**Prompt:** `Proceed with Phase 7`  
**Mode:** Agent

**AI output:**
- `SearchFilter` on list page
- `CommentList`, `CommentForm` on detail page
- API extensions in `comments.ts`, `tickets.ts`

**Accepted:** All UI flows complete.

**Changed:** Restored `ApiErrorBody` in `types/index.ts` after edit glitch.

**Validated:** `npm run build:frontend`, `npm test`.

**Branch:** `cursor/tms-phase-7-comments-search-ui`
