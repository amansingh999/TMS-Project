# Cursor Workflow

## Tool

**Cursor** — used for planning (Ask mode) and implementation (Agent mode).

## Why Cursor

- Phased agent execution with file edits and terminal commands
- Ask mode for architecture without touching code
- Workspace rules for security and code style
- Git branch workflow per phase

## Workflow summary

```mermaid
flowchart LR
    A[Ask: Full plan] --> B[Approve plan]
    B --> C[Agent: Phase 1]
    C --> D[Verify build/runtime]
    D --> E{Approve?}
    E -->|Yes| F[Agent: Phase N+1]
    E -->|No| G[Fix / adjust]
    G --> D
    F --> D
```

## Modes used

| Mode | Purpose |
|------|---------|
| **Ask** | Initial 7-phase architecture plan; assessment structure advice |
| **Agent** | Phase 1–7 implementation; assessment doc generation |

## Key practices

1. **One phase per approval** — never "build everything"
2. **Verify before next phase** — `npm run build`, `npm test`, manual API/UI
3. **Branch per phase** — `cursor/tms-phase-N-*`
4. **No secrets in prompts** — `.env` gitignored
5. **Review AI output** — especially validators, types, and state machine rules

## Repository layout note

Assessment rubric expects `src/`, `tests/`, `database/`. This project keeps runnable code in:

- `backend/src/` — API source
- `frontend/src/` — UI source
- `backend/tests/` — integration tests (see root `tests/README.md`)
- `backend/prisma/` — schema (see `database/` copies)

See `src/README.md` for the mapping.

## Related files

- `phase-approvals.md` — approval gate after each phase
- `rules-used.md` — Cursor/user rules followed
- `../../ai-prompts/` — full prompt history
- `../../tool-workflow.md` — high-level AI tool usage
