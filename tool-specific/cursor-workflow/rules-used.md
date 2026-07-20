# Rules Used in Cursor

## Workspace rules (followed)

| Rule | How it applied |
|------|----------------|
| Follow existing patterns | Matched Express layers, React component style |
| Minimal diffs | Phase-scoped changes only |
| No secrets in repo | `.env` gitignored; `.env.example` committed |
| Tests on behavior changes | Integration tests for state machine, comments, search |
| Secure defaults | Zod validation, no eval, CORS for dev origin only |
| Branch safety | `cursor/tms-phase-*` branches, not main |

## User rules (followed)

| Rule | How it applied |
|------|----------------|
| Phased delivery | Stopped after each phase for approval |
| Windows/PowerShell | Used `;` instead of `&&` where needed |
| No commits unless asked | Git init + branches; no unsolicited commits |
| Code citations | Used in summaries where helpful |

## Original project constraints (from first prompt)

- Do not generate entire project at once
- Integration tests mandatory for status state machine
- Backend must reject invalid transitions
- Frontend must handle rejection properly
- Seeded users only (no user CRUD UI)

## Assessment-specific

- Only filled `tool-specific/cursor-workflow/` (not other tool folders)
- Kept `backend/` and `frontend/` as canonical runnable code
- Added assessment docs without breaking `npm run dev` or `npm test`
