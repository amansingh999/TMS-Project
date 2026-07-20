# Final AI Usage Summary

## Tool

**Cursor** (Agent mode + Ask mode)

## Project

Support Ticket Management System — full-stack TypeScript monorepo

## Timeline

| Phase | AI role | Human role |
|-------|---------|------------|
| Planning | Architecture, stack, 7-phase roadmap | Approved plan before any code |
| Phases 1–7 | Implemented scoped features per phase | Said "Proceed with Phase N"; verified build/tests |
| Submission | Generated assessment documentation | Fill personal info; final review |

## Prompts count (by category)

| Category | File | Sessions |
|----------|------|----------|
| Planning | `ai-prompts/planning.md` | 1 |
| Design | `ai-prompts/design.md` | 1 (embedded in planning) |
| Implementation | `ai-prompts/implementation.md` | 7 |
| Testing | `ai-prompts/testing.md` | 2 |
| Debugging | `ai-prompts/debugging.md` | 1 |
| Documentation | `ai-prompts/documentation.md` | 2 |

## What was accepted vs changed

**Accepted:** Monorepo layout, Prisma + SQLite, separate status endpoint, Vitest integration tests, phased delivery, React component structure.

**Changed/rejected:** Zod 3 syntax → Zod 4; single-shot full app generation → phased; added `parseIdParam` after TS errors.

## Validation methods

- `npm test` (35 tests)
- `npm run build` / `npm run build:frontend`
- Manual API and UI testing
- Code review against acceptance criteria checklist

## Responsible use

- No secrets pasted into prompts or committed
- Reviewed AI-generated code before proceeding
- Did not blindly copy without running tests
- Documented limitations and assumptions honestly

## Evidence location

- `ai-prompts/` — prompt history by activity
- `tool-specific/cursor-workflow/` — Cursor-specific workflow
- `debugging-notes.md` — issues found and fixed
- `reflection.md` — detailed reflection
