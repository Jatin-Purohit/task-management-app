# Project Management Dashboard

A task management app with multiple views - Kanban board, List view, and Timeline. Built with React, TypeScript and Tailwind CSS.

## Setup

```bash
# clone the repo
git clone <repo-url>
cd project-dashboard

npm install

# run dev server
npm run dev
```

Open http://localhost:5173 in your browser.

## State Management: Why Context + useReducer

I chose React Context with useReducer over Zustand. Here's my reasoning:

**Why not Zustand?**

- Zustand is great but it's another dependency to learn and maintain
- For this app size, built-in React tools are enough
- Context + useReducer is what React officially recommends for complex state

**Why Context + useReducer instead of just useState?**

- useReducer gives predictable state updates through actions
- All state changes go through one place (the reducer function)
- Easy to debug - just log the actions
- Scales better when you add more features
- Pattern matches Redux so team members already know it

**How it works in this project:**

```
TaskContext.tsx
  - TaskProvider wraps the app
  - useReducer handles state changes
  - Actions: UPDATE_STATUS, SET_FILTERS, CLEAR_FILTERS
  - useTaskContext() hook for components to access state
```

The reducer pattern makes it clear what can change and how. If someone asks "how does a task status change?", I point them to the reducer.

I'd consider Zustand if:

- Multiple unrelated stores were needed
- Lots of derived state with selectors
- Performance became an issue with large state

## Virtual Scrolling Implementation

For the ListView, I built a simple virtual scroll without any library. The idea is to only render rows that are visible on screen.

How it works:

1. Calculate total height based on row count (each row is 60px)
2. Track scroll position with onScroll event
3. Figure out which rows are in the viewport using startIndex and endIndex
4. Only render those rows
5. Use padding to maintain scroll position

```
visibleStart = Math.floor(scrollTop / rowHeight)
visibleEnd = visibleStart + Math.ceil(containerHeight / rowHeight)
```

I added a buffer of 5 rows above and below so scrolling feels smooth. The key trick is setting the inner container height to totalRows \* rowHeight so the scrollbar works correctly.

## Drag and Drop Approach

I used native HTML5 drag and drop API. No external libraries.

The flow:

1. Set draggable="true" on task cards
2. onDragStart - save the task id and source column
3. onDragOver - call preventDefault() to allow drop, show visual feedback
4. onDrop - move task to new column, update state
5. onDragEnd - cleanup

For the placeholder (drop indicator), I track which column is being hovered and show a dashed border. To avoid layout shift, I use a fixed-height placeholder div that's always in the DOM but hidden until drag happens. This way other cards don't jump around.

The tricky part was getting the drop to work between columns. I had to make sure the column itself handles onDrop, not just the cards.

## Lighthouse Score

![Lighthouse Score](./lighthouse-score.png)

## Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS

## Folder Structure

```
src/
├── Components/
│   ├── views/          # kanban, list, timeline
│   ├── Header.tsx
│   ├── FilterBar.tsx
│   ├── TaskCard.tsx
│   └── ...
├── context/
│   └── TaskContext.tsx # state management
├── hooks/
│   └── useTasks.ts     # (legacy, kept for reference)
├── data/
│   └── mockTasks.ts    # sample data
├── types/
│   └── index.ts        # typescript types
└── App.tsx
```

## What I'd improve

- Add localStorage to persist tasks
- Better mobile support
- Unit tests with Vitest
- Maybe add keyboard shortcuts for power users
