# Test Strategy

## Test Scope

Integration tests against the real Express app and SQLite test database. No separate unit test suite (optional stretch). No E2E browser tests (optional stretch).

**Run:** `npm test` from repository root.

## Unit Tests

Not implemented. State machine logic is covered indirectly via HTTP integration tests. A small unit test on `status-machine.ts` would be a low-cost addition.

## Component Tests

Not implemented. React components are exercised manually via the running UI.

## API / Integration Tests

| File | Tests | Focus |
|------|-------|-------|
| `tickets.status-machine.test.ts` | 22 | Valid transitions (200), invalid (422), 404, 400 |
| `comments.test.ts` | 6 | Create, list, 404, validation |
| `tickets.search-filter.test.ts` | 7 | Status filter, keyword search, combined, empty results |

**Tooling:** Vitest + Supertest

**Isolation:** `backend/test.db`, migrate + seed in `setup.ts`, tickets cleared `beforeEach`

## Edge Case Tests

Covered in integration suite:

- Terminal status cannot transition
- Same-status transition rejected
- Unknown ticket UUID
- Invalid status enum in body
- Empty search query
- Invalid status filter query

## Tests Not Covered (and why)

| Gap | Reason |
|-----|--------|
| E2E (Playwright/Cypress) | Time scope; API + manual UI verification used |
| Frontend unit tests | Scope; manual UI testing |
| Load/performance tests | Out of scope for assessment |
| Auth/security penetration | No auth in v1 |
| Concurrent status updates | Edge case; not required |

See `test-results.md` for latest run output.
