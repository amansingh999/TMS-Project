# AI Prompts — Code Review

No dedicated "run code review" prompts were used. Review was continuous after each phase.

## Self-review process

After each phase, I checked:

1. **Build:** `npm run build` / `npm run build:frontend`
2. **Tests:** `npm test` (from Phase 3 onward)
3. **API contract:** Endpoints match `implementation-plan.md`
4. **State machine:** Status only via `/status` endpoint
5. **Secrets:** No `.env` or `*.db` in git
6. **Error UX:** Frontend shows validation and 422 messages

## Prompt pattern used (implicit)

> After implementing Phase N, verify there are no build or runtime errors before stopping.

This was part of the original planning requirement and enforced by saying only **"Proceed with Phase N"** after manual checks.

## Items flagged during review

| Finding | Action |
|---------|--------|
| Duplicate `assertUserExists` | Accepted for v1 scope |
| Frontend duplicates state machine | Intentional for UX |
| No auth | Documented assumption |
| Case-sensitive SQLite search | Documented limitation |

## Assessment submission review

**User prompt:** Organize project for `ai-practical-assessment` submission structure.

**AI response (Ask mode):** Mapped existing `backend/` + `frontend/` to assessment folders without breaking the app.

**User prompt:** `Yes please generate it.`

**Action:** Generated all assessment markdown files, `ai-prompts/`, `database/`, `tool-specific/cursor-workflow/`.

See `code-review-notes.md` and `review-fixes.md` for detailed notes.
