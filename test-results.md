# Test Results

**Date:** 2026-07-17  
**Command:** `npm test` (from repository root)  
**Environment:** Windows, Node.js, Vitest 4.1.10

## Output

```
> tms@1.0.0 test
> npm run test --workspace=backend

> backend@1.0.0 test
> vitest run

 RUN  v4.1.10 D:/TMS Project/backend

 Test Files  3 passed (3)
      Tests  35 passed (35)
   Start at  23:08:04
   Duration  27.34s
```

## Summary

| Suite | Tests | Status |
|-------|-------|--------|
| `tickets.status-machine.test.ts` | 22 | Pass |
| `comments.test.ts` | 6 | Pass |
| `tickets.search-filter.test.ts` | 7 | Pass |
| **Total** | **35** | **Pass** |

## Build verification

```
npm run build:frontend  # Pass (tsc + vite build)
npm run build --workspace=backend  # Pass (tsc)
```

## Manual checks performed

- API health, CRUD, status transitions via HTTP
- Frontend list, create, detail, edit, status, comments, search/filter in browser
