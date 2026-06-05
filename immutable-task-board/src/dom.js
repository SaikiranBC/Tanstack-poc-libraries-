import {
  DEFAULT_FILTER,
  PRIORITIES,
  STATUSES,
  STATUS_LABELS
} from "./constants.js";

const appRoot = document.querySelector("#app");

// Utility functions for DOM manipulation and rendering the app UI based on the state.
function createNode(tagName, className = "", text = "") {
  const node = document.createElement(tagName);

  if (className) {
    node.className = className;
  }

  if (text) {
    node.textContent = text;
  }

  return node;
}
// let say when i apply the filters to see the tasks, the old tasks will be removed and only the filtered tasks will be shown.
function clearChildren(element) {
  while (element.children.length > 0) {
    element.children[0].remove();
  }
}
// used for dropdowns, Proiority, status and filters.
function createOption(value, label, selectedValue) {
  const option = document.createElement("option");
  option.value = value;
  option.textContent = label;
  option.selected = value === selectedValue;
  return option;
}
// Build application layout once. for all content rendering. 
function ensureLayout() {
  if (document.querySelector("#board-container")) return;

  const page = createNode("main", "app-shell");
  const header = createNode("header", "hero");
  const title = createNode("h1", "", " Task Board");
  const subtitle = createNode(
    "p",
    "",
    "DOM APIs, event delegation, promises, and immutable state updates."
  );
  const workspace = createNode("section", "workspace");
  const sidePanel = createNode("aside", "side-panel");
  const formPanel = createNode("div", "panel");
  const filtersPanel = createNode("div", "panel");
  const boardPanel = createNode("section", "board-panel");
  const message = createNode("p", "status-message");
  const boardContainer = createNode("div", "board");

  formPanel.id = "form-panel";
  filtersPanel.id = "filters";
  message.id = "app-message";
  boardContainer.id = "board-container";

//   header.append(title, subtitle);
  sidePanel.append(formPanel, filtersPanel);
  boardPanel.append(message, boardContainer);
  workspace.append(sidePanel, boardPanel);
  page.append(header, workspace);
  appRoot.append(page);
}
// which created input fields for task creation and editing.
function createField({
  label,
  name,
  value = "",
  type = "text",
  options = null,
  error = ""
}) {
  const wrapper = createNode("label", "field");
  const labelText = createNode("span", "field-label", label);
  const input = options
    ? document.createElement("select")
    : document.createElement("input");
  const errorNode = createNode("span", "field-error");

  input.name = name;

  if (options) {
    options.forEach(option =>
      input.append(
        createOption(option.value, option.label, value)
      )
    );
  } else {
    input.type = type;
    input.value = value;
  }

  errorNode.dataset.errorFor = name;
  errorNode.textContent = error;
  wrapper.append(labelText, input, errorNode);

  return wrapper;
}
// which creates the text area input fields.
function createTextAreaField({
  label,
  name,
  value = "",
  error = ""
}) {
  const wrapper = createNode("label", "field");
  const labelText = createNode("span", "field-label", label);
  const input = document.createElement("textarea");
  const errorNode = createNode("span", "field-error");

  input.name = name;
  input.rows = 4;
  input.value = value;
  errorNode.dataset.errorFor = name;
  errorNode.textContent = error;
  wrapper.append(labelText, input, errorNode);

  return wrapper;
}
// In a form, which will render the task card for create task and edit task. 
function renderTaskForm(state) {
  const panel = document.querySelector("#form-panel");
  const values = state.formValues ?? {
    title: "",
    description: "",
    priority: "Medium",
    assignee: "",
    tags: "",
    status: "todo"
  };
  const editingTask = state.tasks.find(
    task => task.id === state.selectedTaskId
  );
  const title = createNode(
    "h2",
    "",
    editingTask ? "Edit Task" : "Create Task"
  );
  const form = document.createElement("form");
  const actions = createNode("div", "form-actions");
  const submitButton = createNode(
    "button",
    "button primary",
    editingTask ? "Update Task" : "Create Task"
  );

  clearChildren(panel);
  form.id = "task-form";
  form.dataset.editingId = editingTask?.id ?? "";
  submitButton.type = "submit";
  submitButton.disabled = state.loading;

  form.append(
    createField({
      label: "Title",
      name: "title",
      value: values.title,
      error: state.formErrors.title
    }),
    createTextAreaField({
      label: "Description",
      name: "description",
      value: values.description,
      error: state.formErrors.description
    }),
    createField({
      label: "Priority",
      name: "priority",
      value: values.priority,
      options: PRIORITIES.map(priority => ({
        value: priority,
        label: priority
      })),
      error: state.formErrors.priority
    }),
    createField({
      label: "Assignee",
      name: "assignee",
      value: values.assignee
    }),
    createField({
      label: "Tags",
      name: "tags",
      value: values.tags
    }),
    createField({
      label: "Status",
      name: "status",
      value: values.status,
      options: STATUSES.map(status => ({
        value: status,
        label: STATUS_LABELS[status]
      }))
    })
  );

  actions.append(submitButton);

  if (editingTask) {
    const cancelButton = createNode(
      "button",
      "button ghost",
      "Cancel Edit"
    );
    cancelButton.type = "button";
    cancelButton.dataset.action = "cancel-edit";
    actions.append(cancelButton);
  }

  form.append(actions);
  panel.append(title, form);
}
// The UI does not store task information directly. Instead, the UI is generated from the state through rendering functions.
export function renderApp(state) {
  ensureLayout();
  renderTaskForm(state);
  renderFilters(state.filter, state);
  renderStatusMessage(state);
  renderTaskBoard(getFilteredTasks(state.tasks, state.filter), state.filter);
}

export function getFilteredTasks(tasks, filter) {
  const searchTerm = filter.search.trim().toLowerCase();

  return tasks.filter(task => {
    const matchesPriority =
      filter.priority === "all" ||
      task.priority === filter.priority;
    const matchesStatus =
      filter.status === "all" ||
      task.status === filter.status;
    const matchesSearch =
      !searchTerm ||
      task.title.toLowerCase().includes(searchTerm) ||
      task.description.toLowerCase().includes(searchTerm) ||
      task.assignee.toLowerCase().includes(searchTerm);

    return matchesPriority && matchesStatus && matchesSearch;
  });
}

export function renderTaskBoard(tasks, filter = DEFAULT_FILTER) {
  const boardContainer = document.querySelector("#board-container");

  clearChildren(boardContainer);

  STATUSES.forEach(status => {
    const column = createNode("section", "task-column");
    const heading = createNode("div", "column-heading");
    const title = createNode("h2", "", STATUS_LABELS[status]);
    const count = createNode("span", "task-count", "0");
    const list = createNode("div", "task-list");

    column.dataset.status = status;
    count.dataset.countFor = status;
    list.dataset.statusList = status;

    heading.append(title, count);
    column.append(heading, list);

    tasks
      .filter(task => task.status === status)
      .forEach(task => list.append(renderTaskCard(task)));

    boardContainer.append(column);
  });

  highlightFilteredCards(filter);
  updateColumnCounts();
}
// Entire application. will be rendered. when we create, edit, move or delete a task, or apply filters. It will update the UI to reflect the current state of the application.
export function renderTaskCard(task) {
  const card = createNode("article", "task-card");
  const header = createNode("div", "card-header");
  const id = createNode("span", "task-id", task.id);
  const priority = createNode(
    "span",
    `priority priority-${task.priority.toLowerCase()}`,
    task.priority
  );
  const title = createNode("h3", "", task.title);
  const description = createNode("p", "description", task.description);
  const meta = createNode("div", "card-meta");
  const assignee = createNode("span", "", `Assignee: ${task.assignee || "-"}`);
  const created = createNode(
    "span",
    "",
    `Created: ${new Date(task.createdAt).toLocaleDateString()}`
  );
  const tags = createNode("div", "tags");
  const actions = createNode("div", "card-actions");
  const moveActions = createNode("div", "move-actions");

  card.dataset.taskId = task.id;
  card.dataset.priority = task.priority;
  card.dataset.status = task.status;
  header.append(id, priority);
  meta.append(assignee, created);

  task.tags.forEach(tag => {
    tags.append(createNode("span", "tag", tag));
  });

  actions.append(
    createActionButton("Edit", "edit"),
    createActionButton("Delete", "delete")
  );

  STATUSES.filter(status => status !== task.status).forEach(status => {
    const button = createActionButton(
      `Move to ${STATUS_LABELS[status]}`,
      "move"
    );
    button.dataset.status = status;
    moveActions.append(button);
  });

  card.append(
    header,
    title,
    description,
    meta,
    tags,
    actions,
    moveActions
  );

  return card;
}

function createActionButton(label, action) {
  const button = createNode("button", "button small", label);
  button.type = "button";
  button.dataset.action = action;
  return button;
}
// Simulate API Failure, search and filters tasks. 
export function renderFilters(filter, state = null) {
  const filters = document.querySelector("#filters");
  const title = createNode("h2", "", "Search and Filter");
  const form = createNode("div", "filters-grid");
  const clearButton = createNode("button", "button ghost", "Clear Filters");
  const resetButton = createNode("button", "button danger", "Reset Board");
  const failureLabel = createNode("label", "checkbox-field");
  const failureCheckbox = document.createElement("input");
  const total = createNode("p", "visible-total");

  clearChildren(filters);
  clearButton.type = "button";
  clearButton.dataset.action = "clear-filters";
  resetButton.type = "button";
  resetButton.dataset.action = "reset-board";
  failureCheckbox.type = "checkbox";
  failureCheckbox.id = "api-failure-mode";
  failureCheckbox.checked = Boolean(state?.apiFailureMode);
  total.id = "visible-total";
  total.textContent = "Visible tasks: 0";

  failureLabel.append(
    failureCheckbox,
    createNode("span", "", "Simulate API failure")
  );

  form.append(
    createField({
      label: "Search",
      name: "search",
      value: filter.search
    }),
    createField({
      label: "Priority",
      name: "priority",
      value: filter.priority,
      options: [
        { value: "all", label: "All priorities" },
        ...PRIORITIES.map(priority => ({
          value: priority,
          label: priority
        }))
      ]
    }),
    createField({
      label: "Status",
      name: "status",
      value: filter.status,
      options: [
        { value: "all", label: "All statuses" },
        ...STATUSES.map(status => ({
          value: status,
          label: STATUS_LABELS[status]
        }))
      ]
    })
  );

  filters.append(
    title,
    form,
    failureLabel,
    total,
    clearButton,
    resetButton
  );
}
// Saving task board changes... or show error when API request fails.
function renderStatusMessage(state) {
  const message = document.querySelector("#app-message");
  message.textContent = "";
  message.classList.remove("is-error", "is-loading");

  if (state.loading) {
    message.textContent = "Saving task board changes...";
    message.classList.add("is-loading");
  }

  if (state.error) {
    message.textContent = state.error;
    message.classList.add("is-error");
  }
}
// Filtered cards get highlighted.
function highlightFilteredCards(filter) {
  const hasActiveFilter =
    filter.search.trim() ||
    filter.priority !== "all" ||
    filter.status !== "all";
  const cards = document.querySelectorAll("[data-task-id]");

  cards.forEach(card => {
    card.classList.toggle("is-filter-match", Boolean(hasActiveFilter));
  });
}

function updateColumnCounts() {
  let visibleTotal = 0;

  document.querySelectorAll(".task-column").forEach(column => {
    const status = column.dataset.status;
    const list = column.querySelector("[data-status-list]");
    const count = list.children.length;
    const countNode = column.querySelector(`[data-count-for="${status}"]`);

    visibleTotal += count;
    countNode.textContent = String(count);
  });

  document.querySelector("#visible-total").textContent =
    `Visible tasks: ${visibleTotal}`;
}