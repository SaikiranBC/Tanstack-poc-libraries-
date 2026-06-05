# JavaScript Runtime Behaviour Lab

## Project Overview

JavaScript Runtime Behaviour Lab is a browser-based learning application built to demonstrate important JavaScript fundamentals through small, predefined code experiments.

The main idea of the project is:

1. Read a JavaScript code example.
2. Predict what the output will be.
3. Run the code in the browser.
4. Compare the actual output with the prediction.
5. Learn from the explanation.

This creates a simple "Predict -> Run -> Learn" workflow. Instead of only reading theory, the user actively thinks through the JavaScript execution model and then verifies the result by running the example.

## Why This Project Was Built

The goal of this project is to explain JavaScript runtime behaviour in a practical way.

JavaScript concepts like hoisting, closures, promises, async/await, microtasks, macrotasks, and the event loop are often confusing when learned only from definitions. This lab makes those concepts easier by showing real examples and letting the user execute them directly.

The application covers:

- Hoisting
- Scope and temporal dead zone
- Closures
- Promise execution
- Async / await
- Microtasks vs macrotasks
- Event loop execution order
- Error handling in asynchronous code

## How I Structured the Project

The project is intentionally kept simple and separated into small files. Each file has one clear responsibility.

```text
js-runtime-lab/
├── index.html
├── README.md
├── styles/
│   └── main.css
└── src/
    ├── experiments.js
    ├── index.js
    ├── logger.js
    ├── runner.js
    └── ui.js
```

This structure separates:

- Static HTML layout
- Styling
- Experiment data
- UI rendering
- Code execution logic
- Console log capturing

Because of this separation, adding a new experiment does not require changing the app logic. Most new examples can be added only in `experiments.js`.

## End-To-End Application Flow

The application starts from `index.html`.

`index.html` loads the page layout, category tabs, the experiment container, CSS, and the main JavaScript module.

```html
<script type="module" src="./src/index.js"></script>
```

After that:

1. `index.js` imports all experiments from `experiments.js`.
2. It loads the default category, which is `Hoisting`.
3. When the user clicks a tab, `index.js` filters the experiments by category.
4. The filtered experiments are passed to `renderExperiments()` in `ui.js`.
5. `ui.js` creates cards for each experiment.
6. The user types their predicted output.
7. When the user clicks `Run Code`, `ui.js` calls `runExperiment()` from `runner.js`.
8. `runner.js` executes the predefined code.
9. `logger.js` captures `console.log()` output.
10. The UI displays the actual output and compares it with the user's prediction.

## Core Files And Their Responsibilities

### `index.html`

This is the main HTML file.

It contains:

- Page heading
- Short project tagline
- Navigation tabs
- Main container where experiments are rendered
- Script tag that loads the JavaScript app

The tabs use `data-category` values:

- `Hoisting`
- `Closures`
- `Promises`
- `Event Loop`

These category values match the categories inside `experiments.js`. This is how the app knows which experiments to show when a tab is clicked.

### `styles/main.css`

This file contains all styling for the application.

It styles:

- Page layout
- Header
- Tabs
- Experiment cards
- Code blocks
- Textarea
- Buttons
- Output area
- Correct and incorrect prediction messages
- Explanation box

No JavaScript logic is written here. It is only responsible for presentation.

### `src/experiments.js`

This is the data source of the application.

All predefined JavaScript examples are stored here as objects inside the `experiments` array.

Each experiment contains:

- `id`: Unique number for the experiment
- `category`: Which tab/category it belongs to
- `title`: Name shown on the card
- `code`: JavaScript code that will be displayed and executed
- `expected`: Expected output of the code
- `explanation`: Short explanation of the concept

Example structure:

```js
{
  id: 1,
  category: "Hoisting",
  title: "Var Hoisting",
  code: `
console.log(name);
var name = "Intern";
`,
  expected: "undefined",
  explanation:
    "var declarations are hoisted and initialized with undefined."
}
```

Keeping experiment data in one file makes the project easy to extend. If we want to add a new concept later, we can add a new object here without changing the runner or UI logic.

### `src/index.js`

This file connects the category navigation with the experiment data.

It does three main things:

1. Imports experiments.
2. Loads the default category.
3. Handles tab clicks.

When a tab is clicked, the file reads the tab's `data-category`, filters the experiments, and sends the matching experiments to the UI renderer.

This keeps navigation logic separate from UI rendering.

### `src/ui.js`

This file is responsible for displaying experiments on the page.

It creates each experiment card dynamically using JavaScript.

Each card displays:

- Category
- Title
- Code snippet
- Prediction textarea
- Run button
- Actual output area
- Correct or incorrect status
- Explanation

For Event Loop experiments, the UI also displays:

- Expected output order
- Actual output order after running the code

The important part of this file is the comparison logic.

When the user clicks `Run Code`:

1. The experiment code is executed.
2. The actual output is returned.
3. The user's predicted output is read from the textarea.
4. The prediction is compared with the actual output.
5. The UI displays either a correct or incorrect message.

This is what satisfies the requirement that the user can predict, execute, and compare output.

### `src/runner.js`

This file is responsible for executing the JavaScript code examples.

It uses an async wrapper so examples with promises, async/await, and timers can run properly.

The runner:

- Starts a logger
- Temporarily replaces `console.log`
- Executes the experiment code
- Waits briefly for async code like `setTimeout`
- Returns the captured output
- Restores the original `console.log`

It also returns timing information such as:

- Start time
- Completed time
- Duration

This keeps code execution separate from UI rendering.

### `src/logger.js`

This file captures anything printed using `console.log()`.

Normally, `console.log()` prints only to the browser console. In this project, we need to show that output inside the application UI.

The logger collects all logged values into an array and returns them as a string.

It also handles objects by converting them into JSON strings, which is useful for examples like the simulated API response:

```js
{ id: 1, name: "Arun" }
```

## Experiment Categories

### 1. Hoisting

Hoisting means JavaScript moves declarations into memory before code execution.

This project includes examples for:

- `var` hoisting
- Function declaration hoisting
- Temporal dead zone with `let`
- Temporal dead zone with `const`
- Difference between `var`, `let`, and `const`
- Function expression behaviour before initialization
- Variable shadowing inside block scope

These examples show that `var` is initialized with `undefined`, while `let` and `const` cannot be accessed before initialization.

### 2. Closures

A closure happens when a function remembers variables from its outer scope, even after the outer function has finished running.

This project includes:

- Counter factory
- Multiplier generator
- Loop closure problem using `var`
- Loop fix using `let`
- Loop fix using IIFE

The counter example shows private state because `count` is not directly accessible from outside. The only way to update or read it is through returned methods like `increment()`, `decrement()`, and `getValue()`.

### 3. Promises And Async/Await

Promises are used to handle asynchronous operations.

This project includes examples for:

- Promise creation
- Promise resolution
- Promise rejection
- `.then()`
- `.catch()`
- `.finally()`
- `Promise.all()`
- Rejection inside `Promise.all()`
- Async / await
- Converting promise chains to async / await
- Error handling with try/catch
- Simulated API request using delayed promise

The simulated API example uses `setTimeout()` to behave like a real network request:

```js
function fetchUser(){
  return new Promise(resolve=>{
    setTimeout(()=>{
      resolve({
        id:1,
        name:"Arun"
      });
    },1000);
  });
}
```

This helps explain how asynchronous data is received later, not immediately.

### 4. Event Loop

The event loop decides when synchronous code, microtasks, and macrotasks run.

This project includes examples for:

- Basic execution order
- Microtask priority
- Multiple timers
- Nested microtask inside a timer

These examples demonstrate that:

- Synchronous code runs first.
- Promise callbacks run as microtasks.
- `setTimeout()` callbacks run later as macrotasks/tasks.

The Event Loop cards show the expected output order before the user runs the code. After running, the actual output order is displayed so the user can compare the behaviour.

## How Data Is Separated From UI

The project separates experiment data from the UI.

`experiments.js` only stores what should be shown:

- Code
- Expected output
- Title
- Explanation
- Category

`ui.js` decides how that data should be displayed.

This separation is useful because:

- Experiments can be added easily.
- UI logic does not need to know JavaScript theory.
- Data remains clean and reusable.
- Categories can be filtered without rewriting UI code.

For example, when the user clicks `Promises`, the app does not manually create promise cards. Instead, it filters:

```js
experiments.filter(exp => exp.category === "Promises")
```

Then the same renderer displays the matching experiments.

## How Prediction And Comparison Works

Each experiment card has a textarea where the user types the predicted output.

When the user clicks `Run Code`, the app:

1. Runs the predefined code.
2. Captures the actual output.
3. Trims the prediction text.
4. Trims the actual output.
5. Compares both strings.

If both match, the user sees:

```text
Correct Prediction
```

If they do not match, the user sees:

```text
Incorrect Prediction
```

This gives instant feedback and makes the app interactive instead of only informational.

## How Asynchronous Examples Are Handled

Some examples do not finish immediately. For example:

- `setTimeout`
- Promises
- Async / await
- Simulated API requests

To support this, `runner.js` wraps the experiment code inside an async function and waits for delayed tasks before returning the output.

This allows the UI to correctly show outputs from asynchronous examples.

## From Scratch To Developed

The project was developed in these steps:

1. Created a simple HTML page with a header, tabs, and experiment container.
2. Added CSS to style the page, cards, code blocks, output area, and buttons.
3. Created `experiments.js` to store all JavaScript examples separately from UI code.
4. Built `index.js` to load experiments by category and handle tab navigation.
5. Built `ui.js` to render experiment cards dynamically.
6. Added a prediction textarea and run button for each experiment.
7. Built `logger.js` to capture `console.log()` output.
8. Built `runner.js` to execute experiment code and return actual output.
9. Added comparison logic to show correct or incorrect prediction.
10. Added Hoisting, Closures, Promises, Async/Await, and Event Loop experiments.
11. Added special Event Loop display for expected and actual output order.
12. Verified that the JavaScript files pass syntax checks and the app has no linter errors.

## Final Result

The final application is a browser-based JavaScript learning lab.

It allows users to:

- Navigate between JavaScript concept categories.
- Read predefined examples.
- Predict the output.
- Run the code.
- See the actual output.
- Compare prediction against result.
- Read a short explanation for each concept.

This makes the project useful for learning, demos, and presentations about JavaScript runtime behaviour.
