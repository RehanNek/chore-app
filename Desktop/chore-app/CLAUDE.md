# Chore App

A team chore management SPA with a calendar view for scheduling recurring and one-time tasks, assigning them to team members, and tracking completion.

## Tech Stack

- **Frontend:** React 19 + TypeScript 5.9 + Vite 7
- **Backend:** Express 4 (static file server only — no API routes)
- **Styling:** Plain CSS (Fluent Design-inspired, primary color `#0078d4`)
- **Persistence:** Browser localStorage (no database)
- **State Management:** React hooks (`useState`, `useCallback`, `useMemo`) — no external library

## Project Structure

```
client/                    # React SPA
  src/
    components/            # All UI components (Calendar, ChoreForm, ChoreList, etc.)
    styles/index.css       # Single CSS file for all styles
    App.tsx                # Root component — owns all app state
    types.ts               # Shared domain types (Chore, Member, Recurrence, ChoreOccurrence)
    store.ts               # localStorage read/write abstraction
    utils.ts               # Pure business logic (recurrence expansion, date math, colors)
    main.tsx               # React entry point
  vite.config.ts           # Vite config (React plugin, default port 5173)
  eslint.config.js         # ESLint with TypeScript + React Hooks rules

server/
  index.ts                 # Express server serving client/dist on port 3000
```

## Commands

All commands run from the project root:

| Command           | What it does                                       |
| ----------------- | -------------------------------------------------- |
| `npm run dev`     | Start Vite dev server (hot reload, port 5173)      |
| `npm run build`   | TypeScript check + Vite production build           |
| `npm run server`  | Start Express production server (port 3000)        |
| `npm start`       | Build then serve (combines build + server)         |
| `cd client && npm run lint` | Run ESLint across the client source        |

No test framework is configured yet.

## Key Domain Types

Defined in `client/src/types.ts:1-20`:

- **`Chore`** — id, title, assigneeId, date (YYYY-MM-DD), recurrence (`none|daily|weekly|monthly`), recurrenceEnd
- **`Member`** — id, name
- **`ChoreOccurrence`** — computed type for calendar display (chore + occurrence date)
- **`Recurrence`** — string literal union type

## Data Flow Summary

1. `App.tsx` owns `chores` and `members` state, initialized from localStorage via `store.ts`
2. State updates always go through `App.tsx` callbacks which call both the React setter and the store save function
3. Components receive data as props and emit changes via `on*` callbacks
4. Recurrence expansion happens in `utils.ts:expandChoresForMonth` — called via `useMemo` in `Calendar.tsx`

## Additional Documentation

When working on relevant areas, check these files for detailed patterns and conventions:

- [Architectural Patterns](.claude/docs/architectural_patterns.md) — state management, component composition, event handling, persistence, and styling conventions used throughout the codebase
