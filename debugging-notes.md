# Debugging Notes

## Issue 1: Zod v4 API mismatch

### Problem

`npm run build` failed: `required_error` is not valid on `z.string()` in Zod 4.x.

### How I Investigated

TypeScript compiler error pointed to `backend/src/validators/ticket.validator.ts`.

### How AI Helped

AI initially used Zod 3-style `required_error` option when adding validators in Phase 2.

### What I Validated

Re-ran `npm run build` after removing `required_error` and using `.min(1, 'message')` instead.

### Final Fix

Updated validator to Zod 4-compatible syntax; build passed.

---

## Issue 2: Express `req.params.id` TypeScript error

### Problem

`tsc` error: `string | string[]` not assignable to `string` in user controller.

### How I Investigated

Read Express 5 type definitions for `req.params`.

### How AI Helped

AI added explicit `typeof id !== 'string'` guard in Phase 1 fix.

### What I Validated

`npm run build` clean; API still returns 404 for bad IDs.

### Final Fix

`parseIdParam()` utility in `backend/src/utils/params.ts` reused across controllers.

---

## Issue 3: Vitest `poolOptions` deprecation

### Problem

Vitest 4 warned: `poolOptions` removed.

### How I Investigated

Read Vitest migration guide linked in warning.

### Final Fix

Removed `poolOptions` from `vitest.config.ts`; kept `fileParallelism: false` for SQLite safety.

---

## Issue 4: PowerShell command chaining

### Problem

`&&` and `||` failed in PowerShell during agent shell commands.

### Final Fix

Used `;` separators or separate commands for Windows compatibility during development.
