# Typed Task Board

TypeScript refactor of the DOM-based immutable task board. The goal is not only to rename `.js` files to `.ts`, but to enforce a safer application model at compile time.

## What Was Refactored

- Added strict TypeScript configuration in `tsconfig.json`.
- Defined typed domain models for tasks, filters, state, validation, actions, and API responses.
- Replaced loose reducer operations with a discriminated-union `TaskAction` model.
- Used utility types including `Pick`, `Omit`, `Partial`, `Readonly`, `Record`, and `Required`.
- Added a generic fake API layer with `request<T>()` and `ApiResponse<T>`.
- Added a reusable generic `Repository<T extends Entity>`.
- Reworked DOM rendering and events with typed `querySelector<T>()` checks and null guards.
- Preserved the previous simple DOM-only UI and immutable state behavior from `immutable-task-board`.

## Run Commands

From the repository root:

```bash
npm --prefix typed-task-board run typecheck
npm --prefix typed-task-board run build
npm --prefix typed-task-board run start
```

From this folder:

```bash
npm run typecheck
npm run build
npm run start
```

Open:

```text
http://localhost:5173
```

## Compile-Safety Demo

`src/examples/type-errors.ts` intentionally demonstrates invalid domain values with `@ts-expect-error`. TypeScript rejects invalid operations such as:

```ts
task.status = "finished";
task.priority = "urgent";
```

## Typed DOM Handling

The app uses safe DOM narrowing for required elements such as:

- `HTMLFormElement` for `#task-form`
- `HTMLInputElement` for title and search fields
- `HTMLTextAreaElement` for description
- `HTMLSelectElement` for priority/status dropdowns
- `HTMLElement` for board and modal containers

No dynamic task data is rendered with `innerHTML`.
