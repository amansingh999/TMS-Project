# AI Prompts — Debugging

Issues discovered during build/test runs; fixes applied with AI assistance.

---

## Zod v4 `required_error`

**When:** Phase 2 build  
**Symptom:** `npm run build` failed on validator syntax

**AI had used:** `z.string({ required_error: '...' })` (Zod 3 style)

**Fix applied:** `.min(1, 'Title is required')` etc.

**Validated:** `npm run build` passes

---

## Express `req.params.id` typing

**When:** Phase 1–2  
**Symptom:** TypeScript error — `string | string[]` not assignable to `string`

**Fix:** `parseIdParam()` in `backend/src/utils/params.ts`

**Validated:** Build clean; 404 for invalid IDs

---

## Vitest `poolOptions` deprecation

**When:** Phase 3  
**Symptom:** Vitest 4 warning about removed `poolOptions`

**Fix:** Removed from `vitest.config.ts`; kept `fileParallelism: false`

**Validated:** Tests run without deprecation noise

---

## PowerShell command chaining

**When:** Throughout development on Windows  
**Symptom:** `&&` / `||` failed in agent shell

**Fix:** Use `;` or separate commands

**Note:** Documented in `debugging-notes.md` for assessors on Windows

---

## `types/index.ts` corruption

**When:** Phase 7  
**Symptom:** Missing `ApiErrorBody` interface after rapid edits

**Fix:** Restored interface manually with AI help

**Validated:** `npm run build:frontend` passes
