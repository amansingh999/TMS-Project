# AI Prompts — Testing

## Phase 3 — Integration tests (mandatory)

**Context:** Phase 3 implementation included status machine tests as a core requirement.

**AI output:**
- `backend/tests/integration/tickets.status-machine.test.ts`
- Test matrix: all allowed transitions → 200; invalid transitions → 422 `INVALID_STATUS_TRANSITION`
- Isolated test DB (`backend/test.db`) with `fileParallelism: false`

**Prompt (implicit):** Status machine integration tests were specified in the original planning prompt.

**Validated:**
```bash
npm test
# 22 tests passed (Phase 3)
```

---

## Phase 4 — Comments and search tests

**AI output:**
- `comments.test.ts` — create/list comments, 404 for missing ticket
- `tickets.search-filter.test.ts` — `?status=`, `?q=`, combined filters

**Validated:**
```bash
npm test
# 35 tests passed (Phase 4+)
```

---

## Manual verification — Phase 3

**User prompt:** `how i test phase 3 changes you did`

**AI response:** Provided steps:
1. `npm test` for automated tests
2. `npm run dev` + create ticket via API
3. `PATCH /api/tickets/:id/status` with valid/invalid bodies
4. Confirm 422 for e.g. OPEN → CLOSED

**User validated:** Manual API testing on Windows (PowerShell).

---

## What was not tested (documented)

| Area | Reason |
|------|--------|
| E2E (Playwright) | Out of v1 scope |
| Unit tests for pure state machine | Covered by integration tests |
| Frontend component tests | Time/scope; manual UI verification |

See `test-strategy.md` and `test-results.md` for full strategy and output.
