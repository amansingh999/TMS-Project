# Acceptance Criteria

## Core

- [x] A user can create a ticket via the UI
- [x] A user can view all tickets from the database
- [x] A user can open a ticket detail view
- [x] A user can update ticket fields and reassign the ticket
- [x] A user can add comments on a ticket
- [x] Status changes only through valid transitions; invalid ones rejected
- [x] Keyword search and status filtering on ticket list
- [x] Data remains available after a system restart

## Validation

- [x] Backend validates required fields (Zod schemas on API boundary)
- [x] Invalid user references rejected (`INVALID_REFERENCE`)
- [x] Invalid query parameters rejected (`VALIDATION_ERROR`)

## Error Handling

- [x] Consistent JSON error shape: `{ error: { code, message, details? } }`
- [x] UI displays validation errors on create/update forms
- [x] UI displays `422` status transition errors on detail page
- [x] UI displays load failures (banner on list/detail)

## Testing

- [x] Integration tests for status machine — valid transitions succeed
- [x] Integration tests for status machine — invalid transitions return 422
- [x] Integration tests for comments API
- [x] Integration tests for search/filter API
- [x] All 35 tests pass via `npm test`

## Documentation

- [x] README with setup and run instructions
- [x] API contract documented (`api-contract.md`)
- [x] Data model documented (`data-model.md`)
- [x] Assessment submission structure and AI prompt history included
- [x] No secrets (`.env`, `*.db`) committed
