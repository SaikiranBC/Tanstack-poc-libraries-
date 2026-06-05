# Immutable DOM-Based Task Management Board

This project satisfies the ticket requirement using only HTML, CSS, and browser JavaScript. It intentionally avoids React, Bootstrap, state-management libraries, and unsafe dynamic `innerHTML`.

## How to Run

Open `index.html` in a browser, or serve the folder with a simple local server:

```bash
python3 -m http.server 5173
```

Then open `http://localhost:5173/immutable-task-board/` from the workspace root server.

## Ticket Coverage

- Three task columns are rendered for `To Do`, `In Progress`, and `Completed`.
- Create and edit forms validate title, description length, priority, and duplicate titles.
- Task cards show ID, title, priority, assignee, tags, created date, edit/delete buttons, and move buttons.
- A single state object drives the UI from `src/state.js`.
- Immutable reducer functions in `src/reducers.js` cover add, edit, delete, move, filter update, and reset.
- `renderApp(state)`, `renderTaskBoard(tasks)`, `renderTaskCard(task)`, and `renderFilters(filter)` are implemented in `src/dom.js`.
- Filtering supports search by title, description, or assignee, plus priority and status filters.
- Visible task counts are calculated by traversing rendered column children.
- Task actions use event delegation on the board container in `src/events.js`.
- Fake API functions in `src/api.js` return Promises with simulated delay and configurable failure mode.
- Moving a task uses optimistic UI update and rolls back to the previous immutable state if the fake API fails.

## DOM Concepts Demonstrated

- `querySelector` is used to locate root containers and current UI regions.
- `querySelectorAll` is used to traverse rendered cards and columns.
- `closest()` is used to identify clicked task cards and action buttons.
- `parentElement` is used during move actions to identify the source column.
- `children` is used to count visible cards in each column.
- `dataset` stores task IDs, statuses, actions, and priority metadata.
- `createElement` and `append` build all dynamic task UI safely.
- `remove` clears old rendered child nodes.
- `classList` applies loading, error, priority, and filter highlight classes.
- Event bubbling enables one delegated click listener for all dynamic task-card buttons.

## State vs UI

Application state is the source of truth. DOM nodes are rendered from the current state and filters. The code avoids directly changing task card text or status in place because that approach becomes hard to reason about when validation, filters, async saving, and rollback are involved.

The chosen rendering strategy is rebuilding the affected board and form areas from the current immutable state. This keeps the UI predictable and makes optimistic rollback simple: the previous state object is preserved, and the app can render it again if the fake backend rejects the request.

## Demo Checklist

1. Create a task with a short description to see field-level validation.
2. Create a valid task and confirm it appears in the selected status column.
3. Try creating another task with the same title to see duplicate prevention.
4. Edit a task and confirm the form is populated by finding the card with `closest()` and `dataset.taskId`.
5. Delete a task and confirm the board re-renders from state.
6. Move a task between columns and watch the visible counts update.
7. Search and filter by priority/status without mutating the original task list.
8. Enable `Simulate API failure`, move a task, and observe rollback on failure.
9. Open browser DevTools and inspect `data-task-id`, `data-action`, parent columns, and child card counts.

## Presentation

The PPT is included at `presentation/dom-and-immutability.pptx` and covers the required 10-14 slide topics:

- DOM basics and browser node creation.
- State vs UI representation.
- Problems with uncontrolled DOM mutation.
- Immutable add/edit/delete/move examples.
- DOM traversal methods used.
- Event bubbling and event delegation.
- Promise-based fake backend.
- Optimistic update and rollback.
- Application architecture, challenges, screenshots/demo flow, and learning summary.
