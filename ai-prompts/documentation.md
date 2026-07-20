# AI Prompts — Documentation

## README (ongoing)

**When:** Phase 1 + updated each phase

**AI output:** Root `README.md` with:
- Setup instructions (`npm install`, migrate, seed, dev)
- API endpoint tables
- Status transition rules
- Frontend phase notes
- Test commands

**Validated:** Assessor can follow README to run the app.

---

## Assessment submission docs

**User prompt:**

> I need to submit this project in above structure, please create those files or suggest me how i can create these files. Organise my project in required structure.

**AI response (Ask mode):** Full mapping plan — keep `backend/` and `frontend/`, add assessment docs around them.

**User prompt:** `Yes please generate it.`

**AI output (Agent mode):**
- `candidate-info.md`, `requirements-analysis.md`, `acceptance-criteria.md`
- `implementation-plan.md`, `design-notes.md`, `api-contract.md`, `data-model.md`
- `ui-flow.md`, `test-strategy.md`, `test-results.md`, `debugging-notes.md`
- `code-review-notes.md`, `review-fixes.md`, `pr-description.md`
- `reflection.md`, `final-ai-usage-summary.md`
- `database/`, `tests/README.md`, `src/README.md`
- `ai-prompts/` (this folder)
- `tool-specific/cursor-workflow/`

**Approach:** Documentation only — no changes to runnable application code.

---

## Files requiring manual completion

| File | Action needed |
|------|---------------|
| `candidate-info.md` | Fill name, role, dates |
| `pr-description.md` | Add screenshots before submit |
| Root folder | Optionally rename to `ai-practical-assessment` |
