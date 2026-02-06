# Architectural Patterns

Patterns and conventions observed across the codebase. Follow these when extending or modifying the app.

## State Management

### Centralized State with localStorage Sync

All app state lives in `App.tsx:14-15` via `useState`, initialized from `store.ts` getters. Every state update callback (`App.tsx:24-32`) calls both the React setter and the corresponding store save function in the same callback, keeping them in sync.

### Immutable Updates Only

State is never mutated. All updates use array methods:
- **Update:** `chores.map(c => c.id === id ? updated : c)` — `App.tsx:37`
- **Add:** `[...chores, newChore]` — `App.tsx:39`
- **Remove:** `chores.filter(c => c.id !== id)` — `App.tsx:45`
- **Cascading update:** `chores.map(c => c.assigneeId === id ? { ...c, assigneeId: '' } : c)` — `App.tsx:80`

### Memoized Expensive Computations

Pure utility functions are wrapped in `useMemo` with explicit dependency arrays:
- `Calendar.tsx:18` — grid computation memoized on `[year, month]`
- `Calendar.tsx:19` — chore expansion memoized on `[chores, year, month]`

## Component Patterns

### Props Down, Events Up

Data flows one direction. Parent passes state down as props, children emit changes via `on*` callback props:
- `App.tsx:90-95` passes `chores`, `members` down and `onChoreClick`, `onAddChore` up to Calendar
- `ChoreForm.tsx:14` receives `chore`, `members` down and `onSave`, `onDelete`, `onClose` up

### Naming Convention: `handle*` vs `on*`

- Parent component defines `handle*` methods (`handleSaveChore`, `handleDeleteChore` — `App.tsx:34-80`)
- These are passed to children as `on*` props (`onSave`, `onDelete` — `ChoreForm.tsx:9-11`)
- This pattern is consistent across all parent-child relationships

### Form State Encapsulation

Modal forms own their input state locally and only push changes on submit:
- `ChoreForm.tsx:15-19` — local state for title, assigneeId, date, recurrence, recurrenceEnd
- `ChoreForm.tsx:21-35` — `useEffect` syncs props to local state when the form opens
- `TeamManager.tsx:13` — local `name` state for the add-member input

### Props Interface Convention

Every component defines its own props interface named `[ComponentName]Props`:
- `Calendar.tsx:6-11` — `CalendarProps`
- `ChoreForm.tsx:5-12` — `ChoreFormProps`
- `CalendarDay.tsx:15-24` — `CalendarDayProps`

UI-specific types (like `Tab` in `App.tsx:10`) are defined locally; domain types live in `types.ts`.

## Type Patterns

### `import type` for Type-Only Imports

All components use `import type` when importing types:
- `App.tsx:2`, `Calendar.tsx:2`, `ChoreForm.tsx:2`, `CalendarDay.tsx:1`

### String Literal Unions Instead of Enums

Used for finite sets of values: `type Recurrence = 'none' | 'daily' | 'weekly' | 'monthly'` (`types.ts:1`) and `type Tab = 'calendar' | 'team'` (`App.tsx:10`).

## Business Logic Separation

### All Logic in `utils.ts` as Pure Functions

Components contain zero business logic. All calculations are in `utils.ts`:
- `generateId()` — `utils.ts:3-5`
- `formatDate()` / `parseDate()` — `utils.ts:7-17`
- `getDaysInMonthGrid()` — `utils.ts:19-45`
- `addDays()` / `addMonths()` — `utils.ts:47-57`
- `expandChoresForMonth()` — `utils.ts:59-113` (recurrence expansion with 1000-iteration safety limit)
- `getAssigneeColor()` — `utils.ts:126-133`

### Persistence Abstraction

All localStorage access goes through `store.ts` (4 functions: `getChores`, `saveChores`, `getMembers`, `saveMembers`). No component accesses localStorage directly.

## Event Handling

### stopPropagation for Nested Clickables

When a clickable element is inside another clickable:
- `CalendarDay.tsx:47-50` — chore chips stop propagation so day-click doesn't fire
- `ChoreForm.tsx:52-53` — modal content stops propagation so overlay-close doesn't fire

### Form Submission

All forms follow: `preventDefault()` → validate → call parent callback → clear local state:
- `ChoreForm.tsx:37-49`
- `TeamManager.tsx:15-20`

## Styling Conventions

### Assignee Color System

10 predefined colors in `utils.ts:126-129`, selected by member index modulo 10 via `getAssigneeColor()`. Applied as inline `backgroundColor` styles consistently across:
- `CalendarDay.tsx:54` (calendar chips)
- `ChoreList.tsx:46` (sidebar list)
- `TeamManager.tsx:57` (team view)

### State Modifier Classes

UI state is expressed via appended CSS classes:
- `Navbar.tsx:12` — `.navbar-tab.active`
- `CalendarDay.tsx:38` — `.calendar-day.today`, `.calendar-day.other-month`

### Interaction Feedback

All interactive elements have `transition: all 0.15s` and hover state changes. See `index.css:54-60` (buttons), `index.css:165-167` (calendar days), `index.css:217-219` (chore chips), `index.css:272-275` (list items).

### Modal Pattern

Overlay div with `onClick={onClose}` wraps a content div with `onClick={e => e.stopPropagation()}`. See `ChoreForm.tsx:51-53` and `index.css:316-357`.
