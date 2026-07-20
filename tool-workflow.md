# Tool Workflow

## Primary tool: Cursor

This project was built using **Cursor** in **Agent mode**, with phased delivery and explicit approval between phases.

## Workflow

1. **Planning (Ask mode)** — Requested a full architecture plan and Phase 1 scope only; no code until approved.
2. **Phased implementation (Agent mode)** — Seven phases, each producing a working increment:
   - Phase 1: Foundation (DB, seed, users API)
   - Phase 2: Ticket CRUD API
   - Phase 3: Status state machine + integration tests
   - Phase 4: Comments + search/filter API
   - Phase 5: Frontend list + create
   - Phase 6: Ticket detail, edit, status UI
   - Phase 7: Comments + search/filter UI
3. **Validation after each phase** — `npm run build`, `npm test`, manual API/UI checks before proceeding.
4. **Documentation** — Assessment docs generated at submission time from implementation history.

## Cursor-specific practices

- Used **Ask mode** for planning and submission-structure guidance (read-only).
- Used **Agent mode** for implementation with workspace rules (branch safety, minimal diffs, tests on behavior changes).
- Stopped after each phase and waited for explicit **"Proceed with Phase N"** approval.
- Reviewed AI output: fixed Zod v4 API mismatch, TypeScript param typing, Vitest config deprecation.

## Tool-specific folder

See `tool-specific/cursor-workflow/` for phase-approval notes and reusable prompts.
