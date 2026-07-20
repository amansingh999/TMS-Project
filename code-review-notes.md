# Code Review Notes

## AI-Assisted Review Summary

After each implementation phase, the following were checked:

- Layered backend structure maintained (routes → controllers → services)
- Status changes only via dedicated endpoint
- Zod validation at API boundary
- Consistent error JSON format
- Frontend mirrors state machine for dropdown options
- No secrets in committed files

## My Review Observations

| Area | Observation | Action |
|------|-------------|--------|
| State machine | Pure function + service enforcement | Kept as designed |
| Duplicate `assertUserExists` | In ticket and comment services | Accepted for minimal scope; could extract to user.service |
| Frontend state machine | Duplicates backend rules | Intentional for UX; backend is source of truth |
| SQLite search | Case-sensitive `contains` | Documented limitation |
| No auth | `createdById` from form | Documented assumption |
| `tests/` at root | Points to `backend/tests/` | README explains for assessors |

## Changes Made After Review

- Moved shared badge CSS to `frontend/src/index.css` (Phase 6)
- Added `parseIdParam` helper to avoid repeated param validation
- Fixed Zod 4 compatibility after build failure
- Added integration tests for comments and search (Phase 4)

## Suggestions Rejected (and why)

| Suggestion | Reason |
|------------|--------|
| Generate entire app in one prompt | Hard to review; violates phased plan |
| Add authentication in v1 | Out of core scope; increases complexity |
| PostgreSQL from day one | SQLite sufficient for assessment; Prisma allows swap later |
| E2E test suite in v1 | Time scope; integration tests cover critical backend rules |
