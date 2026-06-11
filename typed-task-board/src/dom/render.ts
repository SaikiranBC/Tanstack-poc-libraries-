import {
  PRIORITIES,
  STATUSES,
  STATUS_LABELS,
  Task,
  TaskPriority,
  TaskStatus
} from "../types/task.types.js";

import {
  AppState,
  DEFAULT_FILTER,
  TaskFilter,
  TaskFormData
} from "../types/state.types.js";

type SelectOption = {
  value: string;
  label: string;
};

type FieldConfig = {
  id?: string;
  label: string;
  name: keyof TaskFormData | keyof TaskFilter;
  value?: string;
  type?: string;
  options?: ReadonlyArray<SelectOption>;
  error?: string;
};

type TaskAction =
  | "edit"
  | "delete"
  | "move"
  | "cancel-edit"
  | "clear-filters"
  | "reset-board";

const appRoot = document.querySelector<HTMLElement>("#app");

// Type Safety DOM handling:
function requiredElement<T extends Element>(
  selector: string
): T {
  const element = document.querySelector<T>(selector);

  if (!element) {
    throw new Error(`Missing DOM element: ${selector}`);
  }

  return element;
}

function createNode<K extends keyof HTMLElementTagNameMap>(
  tagName: K,
  className = "",
  text = ""
): HTMLElementTagNameMap[K] { // TypeScript automatically returns the correct element type.
  const node = document.createElement(tagName);

  if (className) {
    node.className = className;
  }

  if (text) {
    node.textContent = text;
  }

  return node;
}

function clearChildren(element: Element): void {
  while (element.children.length > 0) {
    element.children[0]?.remove();
  }
}

function createOption(
  value: string,
  label: string,
  selectedValue: string
): HTMLOptionElement {
  const option = document.createElement("option");
  option.value = value;
  option.textContent = label;
  option.selected = value === selectedValue;

  return option;
}

function formatPriority(priority: TaskPriority): string {
  return priority.charAt(0).toUpperCase() + priority.slice(1);
}

function ensureLayout(): void {
  if (document.querySelector("#board-container")) return;
  if (!appRoot) {
    throw new Error("Missing #app root element");
  }

  const page = createNode("main", "app-shell");
  const header = createNode("header", "hero");
  const title = createNode("h1", "", "Task Board");
  const subtitle = createNode(
    "p",
    "",
    "Generics, Utility Types, Type-Safe DOM Handling & State Management"
  );
  const workspace = createNode("section", "workspace");
  const sidePanel = createNode("aside", "side-panel");
  const formPanel = createNode("div", "panel");
  const filtersPanel = createNode("div", "panel");
  const boardPanel = createNode("section", "board-panel");
  const message = createNode("p", "status-message");
  const boardContainer = createNode("div", "board");
  const modalContainer = createNode("div", "modal-container");

  formPanel.id = "form-panel";
  filtersPanel.id = "filters";
  message.id = "app-message";
  boardContainer.id = "board-container";
  modalContainer.id = "modal-container";
  modalContainer.hidden = true;

  header.append(title, subtitle);
  sidePanel.append(formPanel, filtersPanel);
  boardPanel.append(message, boardContainer);
  workspace.append(sidePanel, boardPanel);
  page.append(header, workspace, modalContainer);
  appRoot.append(page);
}

function createField({
  id,
  label,
  name,
  value = "",
  type = "text",
  options,
  error = ""
}: FieldConfig): HTMLLabelElement {
  const wrapper = createNode("label", "field");
  const labelText = createNode("span", "field-label", label);
  const input: HTMLInputElement | HTMLSelectElement = options
    ? document.createElement("select")
    : document.createElement("input");
  const errorNode = createNode("span", "field-error");

  input.name = name;
  input.id = id ?? `${String(name)}-field`;

  if (options) {
    options.forEach(option =>
      input.append(
        createOption(option.value, option.label, value)
      )
    );
  } else {
    const textInput = input as HTMLInputElement;
    textInput.type = type;
    textInput.value = value;
  }

  errorNode.dataset.errorFor = name;
  errorNode.textContent = error;
  wrapper.append(labelText, input, errorNode);

  return wrapper;
}

function createTextAreaField({
  id,
  label,
  name,
  value = "",
  error = ""
}: FieldConfig): HTMLLabelElement {
  const wrapper = createNode("label", "field");
  const labelText = createNode("span", "field-label", label);
  const input = document.createElement("textarea");
  const errorNode = createNode("span", "field-error");

  input.name = name;
  input.id = id ?? `${String(name)}-field`;
  input.rows = 4;
  input.value = value;
  errorNode.dataset.errorFor = name;
  errorNode.textContent = error;
  wrapper.append(labelText, input, errorNode);

  return wrapper;
}

function renderTaskForm(state: AppState): void {
  const panel = requiredElement<HTMLElement>("#form-panel");
  const values: TaskFormData = state.formValues ?? {
    title: "",
    description: "",
    priority: "medium",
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
      id: "task-title-input",
      label: "Title",
      name: "title",
      value: values.title,
      error: state.formErrors.title
    }),
    createTextAreaField({
      id: "task-description-textarea",
      label: "Description",
      name: "description",
      value: values.description,
      error: state.formErrors.description
    }),
    createField({
      id: "task-priority-select",
      label: "Priority",
      name: "priority",
      value: values.priority,
      options: PRIORITIES.map(priority => ({
        value: priority,
        label: formatPriority(priority)
      })),
      error: state.formErrors.priority
    }),
    createField({
      id: "task-assignee-input",
      label: "Assignee",
      name: "assignee",
      value: values.assignee
    }),
    createField({
      id: "task-tags-input",
      label: "Tags",
      name: "tags",
      value: values.tags
    }),
    createField({
      id: "task-status-select",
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
    const cancelButton = createActionButton(
      "Cancel Edit",
      "cancel-edit"
    );
    cancelButton.className = "button ghost";
    actions.append(cancelButton);
  }

  form.append(actions);
  panel.append(title, form);
}

export function renderApp(state: AppState): void {
  ensureLayout();
  renderTaskForm(state);
  renderFilters(state.filter, state);
  renderStatusMessage(state);
  renderTaskBoard(
    getFilteredTasks(state.tasks, state.filter),
    state.filter
  );
}

export function getFilteredTasks(
  tasks: ReadonlyArray<Task>,
  filter: TaskFilter
): ReadonlyArray<Task> {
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

export function renderTaskBoard(
  tasks: ReadonlyArray<Task>,
  filter: TaskFilter = DEFAULT_FILTER
): void {
  const boardContainer =
    requiredElement<HTMLElement>("#board-container");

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

export function renderTaskCard(task: Task): HTMLElement {
  const card = createNode("article", "task-card");
  const header = createNode("div", "card-header");
  const id = createNode("span", "task-id", task.id);
  const priority = createNode(
    "span",
    `priority priority-${task.priority}`,
    formatPriority(task.priority)
  );
  const title = createNode("h3", "", task.title);
  const description = createNode("p", "description", task.description);
  const meta = createNode("div", "card-meta");
  const assignee = createNode(
    "span",
    "",
    `Assignee: ${task.assignee || "-"}`
  );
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

function createActionButton(
  label: string,
  action: TaskAction
): HTMLButtonElement {
  const button = createNode("button", "button small", label);
  button.type = "button";
  button.dataset.action = action;

  return button;
}

export function renderFilters(
  filter: TaskFilter,
  state: AppState | null = null
): void {
  const filters = requiredElement<HTMLElement>("#filters");
  const title = createNode("h2", "", "Search and Filter");
  const form = createNode("div", "filters-grid");
  const clearButton = createActionButton(
    "Clear Filters",
    "clear-filters"
  );
  const resetButton = createActionButton(
    "Reset Board",
    "reset-board"
  );
  const failureLabel = createNode("label", "checkbox-field");
  const failureCheckbox = document.createElement("input");
  const total = createNode("p", "visible-total");

  clearChildren(filters);
  clearButton.className = "button ghost";
  resetButton.className = "button danger";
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
      id: "filter-search-input",
      label: "Search",
      name: "search",
      value: filter.search
    }),
    createField({
      id: "filter-priority-select",
      label: "Priority",
      name: "priority",
      value: filter.priority,
      options: [
        { value: "all", label: "All priorities" },
        ...PRIORITIES.map(priority => ({
          value: priority,
          label: formatPriority(priority)
        }))
      ]
    }),
    createField({
      id: "filter-status-select",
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

function renderStatusMessage(state: AppState): void {
  const message = requiredElement<HTMLElement>("#app-message");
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

function highlightFilteredCards(filter: TaskFilter): void {
  const hasActiveFilter = Boolean(
    filter.search.trim() ||
    filter.priority !== "all" ||
    filter.status !== "all"
  );
  const cards = document.querySelectorAll<HTMLElement>(
    "[data-task-id]"
  );

  cards.forEach(card => {
    card.classList.toggle(
      "is-filter-match",
      hasActiveFilter
    );
  });
}

function updateColumnCounts(): void {
  let visibleTotal = 0;

  document.querySelectorAll<HTMLElement>(".task-column").forEach(
    column => {
      const status = column.dataset.status as TaskStatus | undefined;
      const list = column.querySelector<HTMLElement>(
        "[data-status-list]"
      );

      if (!status || !list) return;

      const count = list.children.length;
      const countNode = column.querySelector<HTMLElement>(
        `[data-count-for="${status}"]`
      );

      visibleTotal += count;

      if (countNode) {
        countNode.textContent = String(count);
      }
    }
  );

  requiredElement<HTMLElement>("#visible-total").textContent =
    `Visible tasks: ${visibleTotal}`;
}
