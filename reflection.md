# Reflection

## What I Built

A Support Ticket Management System with:

- REST API for users, tickets, comments
- Strict ticket status state machine (backend + tests)
- React UI for list, create, detail, edit, status, comments, search/filter
- 35 integration tests, all passing

## How I Used AI (across the lifecycle)

| Stage | How AI was used |
|-------|-----------------|
| Planning | Generated full architecture and 7-phase roadmap in Ask mode |
| Design | Stack selection, DB schema, API design, state machine rules |
| Implementation | Phase-by-phase coding in Agent mode after explicit approval |
| Testing | Integration test matrices for state machine, comments, search |
| Debugging | Fixed Zod v4, TypeScript, Vitest config issues |
| Documentation | Generated assessment submission docs from project history |

## What AI Helped With Most

- **Phased delivery plan** — kept scope reviewable
- **Boilerplate** — Express layers, Prisma schema, React components, test setup
- **State machine test matrix** — comprehensive valid/invalid transition cases
- **Consistent patterns** — error format, validation middleware, API client

## What AI Got Wrong

- Used Zod 3 `required_error` syntax with Zod 4 installed (caught by build)
- Initial `req.params` typing needed explicit guards for Express 5 types
- Brief corruption of `types/index.ts` during rapid edits (caught and fixed)

## How I Validated AI Output

- Ran `npm run build` after each phase
- Ran `npm test` after Phases 3–4 and at submission
- Manual HTTP tests (PowerShell/curl) for status transitions
- Manual browser testing for UI flows
- Reviewed that status could not be changed via general PATCH endpoint

## What I Would Improve Next

- Add authentication and protect API routes
- Extract shared `assertUserExists` to avoid duplication
- Add E2E tests for critical UI paths
- PostgreSQL for production-like deployment
- CI workflow running tests on every push

## Reusable Workflow (prompts, rules, specs, templates)

1. Start in **Ask mode** — get plan only, no code
2. Approve plan and **one phase** at a time
3. **Agent mode** — "Proceed with Phase N"
4. Verify build + tests before next phase
5. Keep `ai-prompts/` updated with prompts and accept/reject decisions
6. Use workspace rules: minimal diffs, no secrets, tests on behavior changes

See `ai-prompts/` and `tool-specific/cursor-workflow/` for reusable prompt patterns.
