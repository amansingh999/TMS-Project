# UI Flow

## Screen map

| Route | Screen | Purpose |
|-------|--------|---------|
| `/` | Ticket list | Browse, search, filter, create |
| `/tickets/:id` | Ticket detail | View, edit, change status, comment |

## Flow 1: Create ticket

1. User opens app at `/`
2. Clicks **Create Ticket**
3. Modal form: title, description, priority, created by, assignee
4. Submit → `POST /api/tickets`
5. On success: modal closes, list refreshes
6. On validation error: inline field errors + message

## Flow 2: Search and filter

1. User enters keyword and/or selects status on list page
2. Clicks **Apply Filters** → `GET /api/tickets?status=&q=`
3. Table updates with matching tickets
4. **Clear** resets filters and reloads all tickets

## Flow 3: View and update ticket

1. User clicks ticket title in list → `/tickets/:id`
2. Overview shows priority, assignee, status, description
3. **Edit Ticket** panel: change fields → **Save Changes** → `PATCH /api/tickets/:id`
4. Success message shown inline

## Flow 4: Change status

1. On detail page, **Status** panel shows current badge
2. User selects allowed next status from dropdown (options from frontend state machine)
3. **Update Status** → `PATCH /api/tickets/:id/status`
4. On success: badge updates, success message
5. On invalid transition (should not happen if UI correct): `422` error displayed
6. Terminal tickets (Closed/Cancelled): message only, no dropdown

## Flow 5: Comments

1. On detail page, scroll to **Comments**
2. Existing comments listed chronologically
3. User selects author, enters message → **Add Comment** → `POST /api/tickets/:id/comments`
4. New comment appended to list without full page reload

## Error handling (UI)

| Scenario | UI behavior |
|----------|-------------|
| List load failure | Red dismissible banner |
| Form validation | Field-level + summary error |
| Invalid status | Inline error in status panel |
| Ticket not found | Banner + back link |

## Navigation

- Header **TMS** logo → home `/`
- Detail page **← Back to tickets** → home `/`
