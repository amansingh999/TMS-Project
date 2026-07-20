# Tests

Integration tests are implemented in **`backend/tests/`** and executed via:

```bash
npm test
```

## Structure

```
backend/tests/
├── integration/
│   ├── setup.ts                          # Test DB migrate + seed
│   ├── tickets.status-machine.test.ts    # 22 tests — mandatory state machine
│   ├── comments.test.ts                  # 6 tests — comment API
│   └── tickets.search-filter.test.ts     # 7 tests — search/filter API
└── helpers/
    └── fixtures.ts                       # Test data factories
```

## Test database

- Isolated SQLite file: `backend/test.db` (gitignored)
- Created and seeded before the test suite runs
- Tickets/comments cleared between tests

## Latest results

See `test-results.md` at the repository root.
