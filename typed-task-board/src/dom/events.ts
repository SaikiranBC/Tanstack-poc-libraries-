import {
  configureApi,
  createTask,
  deleteTask as deleteTaskApi,
  updateTask
} from "../api/taskApi.js";

import { renderApp } from "./render.js";

import { reducer } from "../state/reducer.js";
import {
  getState,
  setState
} from "../state/store.js";

import {
  PRIORITIES,
  STATUSES,
  Task,
  TaskPriority,
  TaskStatus,
  UpdateTaskPayload
} from "../types/task.types.js";

import {
  AppState,
  DEFAULT_FILTER,
  TaskFilter,
  TaskFormData
} from "../types/state.types.js";

const pendingRequests = new Set<string>();

// Type Safety DOM handling:
function requiredElement<T extends Element>(
  selector: string
): T {
  const element = document.querySelector<T>(selector);

  if (!element) {
    throw new Error(`Required DOM element not found: ${selector}`);
  }

  return element;
}

function requiredChild<T extends Element>(
  parent: ParentNode,
  selector: string
): T {
  const element = parent.querySelector(selector);

  if (!element) {
    throw new Error(`Required child element not found: ${selector}`);
  }

  return element as T;
}

function commit(nextState: AppState): void {
  setState(nextState);
  renderApp(nextState);
}

function getErrorMessage(error: unknown): string {
  return error instanceof Error
    ? error.message
    : "Something went wrong";
}

function isTaskPriority(value: string): value is TaskPriority {
  return PRIORITIES.includes(value as TaskPriority);
}

function isTaskStatus(value: string): value is TaskStatus {
  return STATUSES.includes(value as TaskStatus);
}

function isFilterField(
  value: string
): value is keyof TaskFilter {
  return value === "search" ||
    value === "priority" ||
    value === "status";
}

function getNextFilter(
  currentFilter: TaskFilter,
  field: keyof TaskFilter,
  value: string
): TaskFilter {
  if (field === "priority") {
    return {
      ...currentFilter,
      priority: isTaskPriority(value) ? value : "all"
    };
  }

  if (field === "status") {
    return {
      ...currentFilter,
      status: isTaskStatus(value) ? value : "all"
    };
  }

  return {
    ...currentFilter,
    search: value
  };
}

function readTaskForm(form: HTMLFormElement): TaskFormData {
  const titleInput = requiredChild<HTMLInputElement>(
    form,
    "#task-title-input"
  );
  const descriptionTextarea =
    requiredChild<HTMLTextAreaElement>(
      form,
      "#task-description-textarea"
    );
  const prioritySelect =
    requiredChild<HTMLSelectElement>(
      form,
      "#task-priority-select"
    );
  const assigneeInput = requiredChild<HTMLInputElement>(
    form,
    "#task-assignee-input"
  );
  const tagsInput = requiredChild<HTMLInputElement>(
    form,
    "#task-tags-input"
  );
  const statusSelect = requiredChild<HTMLSelectElement>(
    form,
    "#task-status-select"
  );
  const priority = prioritySelect.value;
  const status = statusSelect.value;

  return {
    title: titleInput.value.trim(),
    description:
      descriptionTextarea.value.trim(),
    priority: isTaskPriority(priority)
      ? priority
      : "medium",
    assignee: assigneeInput.value.trim(),
    tags: tagsInput.value.trim(),
    status: isTaskStatus(status) ? status : "todo"
  };
}

function parseTags(value: string): string[] {
  return value
    .split(",")
    .map(tag => tag.trim())
    .filter(Boolean);
}
// here it validate the user inputs and return the errors if any.
function validateTask(
  formValues: TaskFormData,
  tasks: ReadonlyArray<Task>,
  editingTaskId: string | null
): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!formValues.title.trim()) {
    errors.title = "Title required";
  }

  if (formValues.description.trim().length < 20) {
    errors.description = "Minimum 20 characters";
  }

  if (!PRIORITIES.includes(formValues.priority)) {
    errors.priority = "Invalid priority";
  }

  const duplicate = tasks.find(
    task =>
      task.id !== editingTaskId &&
      task.title.toLowerCase() ===
        formValues.title.toLowerCase()
  );

  if (duplicate) {
    errors.title = "Duplicate title not allowed";
  }

  return errors;
}

function withRequest(
  key: string,
  task: () => Promise<void>
): void {
  if (pendingRequests.has(key)) return;

  pendingRequests.add(key);

  void task().finally(() => {
    pendingRequests.delete(key);
  });
}

export function syncTaskIds(_tasks: ReadonlyArray<Task>): void {
  // The API owns ID generation in the TypeScript refactor.
}

export function initEvents(): void {
  const app = requiredElement<HTMLElement>("#app");
  const taskForm = requiredElement<HTMLFormElement>("#task-form");
  const titleInput = requiredElement<HTMLInputElement>(
    "#task-title-input"
  );
  const descriptionTextarea =
    requiredElement<HTMLTextAreaElement>(
      "#task-description-textarea"
    );
  const prioritySelect =
    requiredElement<HTMLSelectElement>(
      "#task-priority-select"
    );
  const searchField = requiredElement<HTMLInputElement>(
    "#filter-search-input"
  );
  const boardContainer =
    requiredElement<HTMLElement>("#board-container");
  const modalContainer =
    requiredElement<HTMLElement>("#modal-container");

  taskForm.dataset.ready = "true";
  titleInput.dataset.ready = "true";
  descriptionTextarea.dataset.ready = "true";
  prioritySelect.dataset.ready = "true";
  searchField.dataset.ready = "true";
  modalContainer.dataset.ready = "true";

  app.addEventListener("submit", handleSubmit);
  app.addEventListener("input", handleFilterInput);
  app.addEventListener("change", handleFailureModeChange);
  app.addEventListener("click", handleAppClick);

  boardContainer.addEventListener("click", event => {
    if (!(event.target instanceof Element)) return;

    const button = event.target.closest<HTMLElement>(
      "[data-action]"
    );

    if (!button) return;

    const card = button.closest<HTMLElement>(
      "[data-task-id]"
    );
    const action = button.dataset.action;

    if (!card) return;

    if (action === "edit") {
      handleEdit(card);
    }

    if (action === "delete") {
      handleDelete(card);
    }

    if (action === "move") {
      handleMove(card, button);
    }
  });
}
// Narrowing pointing here
function handleFilterInput(event: Event): void {
  if (!(event.target instanceof HTMLInputElement) &&
      !(event.target instanceof HTMLSelectElement)) {
    return;
  }

  const input = event.target;

  if (!input.closest("#filters")) return;
  if (!isFilterField(input.name)) return;

  const nextFilter = getNextFilter(
    getState().filter,
    input.name,
    input.value
  );

  commit(
    reducer(
      reducer(getState(), {
        type: "SET_ERROR",
        payload: null
      }),
      {
        type: "SET_FILTER",
        payload: nextFilter
      }
    )
  );
}
// narrowing pointing here.
function handleFailureModeChange(event: Event): void {
  if (!(event.target instanceof HTMLInputElement)) return;
  if (event.target.id !== "api-failure-mode") return;

  configureApi({
    failureMode: event.target.checked
  });

  commit(
    reducer(
      reducer(getState(), {
        type: "SET_ERROR",
        payload: null
      }),
      {
        type: "SET_API_FAILURE_MODE",
        payload: event.target.checked
      }
    )
  );
}

function handleAppClick(event: MouseEvent): void {
  if (!(event.target instanceof Element)) return;

  const button = event.target.closest<HTMLElement>(
    "[data-action]"
  );

  if (!button) return;

  if (button.dataset.action === "clear-filters") {
    commit(
      reducer(
        reducer(getState(), {
          type: "SET_ERROR",
          payload: null
        }),
        {
          type: "SET_FILTER",
          payload: DEFAULT_FILTER
        }
      )
    );
  }

  if (button.dataset.action === "reset-board") {
    configureApi({ failureMode: false });
    commit(reducer(getState(), { type: "RESET_BOARD" }));
  }

  if (button.dataset.action === "cancel-edit") {
    commit(
      reducer(
        reducer(getState(), {
          type: "SET_ERROR",
          payload: null
        }),
        { type: "CLEAR_SELECTION" }
      )
    );
  }
}

function handleEdit(card: HTMLElement): void {
  const taskId = card.dataset.taskId;

  if (!taskId) return;

  commit(
    reducer(
      reducer(getState(), {
        type: "SET_ERROR",
        payload: null
      }),
      {
        type: "SELECT_TASK",
        payload: { id: taskId }
      }
    )
  );
}
// start of the submit event handling.
function handleSubmit(event: SubmitEvent): void {
  const form = event.target;

  if (!(form instanceof HTMLFormElement)) return;

  event.preventDefault();

  const currentState = getState();
  const editingId = form.dataset.editingId || null;
  const formValues = readTaskForm(form); // read form values and convert to task object.
  const errors = validateTask(
    formValues,
    currentState.tasks,
    editingId
  );

  if (Object.keys(errors).length > 0) {
    commit(
      reducer(currentState, {
        type: "SET_FORM_FEEDBACK",
        payload: {
          formErrors: errors,
          formValues
        }
      })
    );
    return;
  }

  if (editingId) {
    saveEditedTask(editingId, formValues);
    return;
  }

  createNewTask(formValues);
}

function createNewTask(formValues: TaskFormData): void {
  withRequest("create", async () => {
    const currentState = getState();

    commit(
      reducer(
        reducer(
          reducer(currentState, {
            type: "SET_ERROR",
            payload: null
          }),
          {
            type: "SET_FORM_FEEDBACK",
            payload: {
              formErrors: {},
              formValues
            }
          }
        ),
        {
          type: "SET_LOADING",
          payload: true
        }
      )
    );

    try {
      const response = await createTask({
        title: formValues.title,
        description: formValues.description,
        priority: formValues.priority,
        assignee: formValues.assignee,
        tags: parseTags(formValues.tags),
        status: formValues.status
      });

      commit(
        reducer(
          reducer(getState(), {
            type: "ADD_TASK",
            payload: response.data
          }),
          {
            type: "SET_LOADING",
            payload: false
          }
        )
      );
    } catch (error) {
      commit(
        reducer(
          reducer(getState(), {
            type: "SET_ERROR",
            payload: `Create failed: ${getErrorMessage(error)}`
          }),
          {
            type: "SET_LOADING",
            payload: false
          }
        )
      );
    }
  });
}

function saveEditedTask(
  editingId: string,
  formValues: TaskFormData
): void {
  withRequest(`edit:${editingId}`, async () => {
    const currentState = getState();
    const existingTask = currentState.tasks.find(
      task => task.id === editingId
    );

    if (!existingTask) return;

    const changes: UpdateTaskPayload &
      Partial<Pick<Task, "createdAt">> = {
        title: formValues.title,
        description: formValues.description,
        priority: formValues.priority,
        assignee: formValues.assignee,
        tags: parseTags(formValues.tags),
        status: formValues.status,
        createdAt: existingTask.createdAt
      };

    commit(
      reducer(
        reducer(
          reducer(currentState, {
            type: "SET_ERROR",
            payload: null
          }),
          {
            type: "SET_FORM_FEEDBACK",
            payload: {
              formErrors: {},
              formValues
            }
          }
        ),
        {
          type: "SET_LOADING",
          payload: true
        }
      )
    );

    try {
      const response = await updateTask(editingId, changes);

      commit(
        reducer(
          reducer(getState(), {
            type: "UPDATE_TASK",
            payload: {
              id: editingId,
              changes: response.data
            }
          }),
          {
            type: "SET_LOADING",
            payload: false
          }
        )
      );
    } catch (error) {
      commit(
        reducer(
          reducer(getState(), {
            type: "SET_ERROR",
            payload: `Update failed: ${getErrorMessage(error)}`
          }),
          {
            type: "SET_LOADING",
            payload: false
          }
        )
      );
    }
  });
}

function handleDelete(card: HTMLElement): void {
  const taskId = card.dataset.taskId;

  if (!taskId) return;

  withRequest(`delete:${taskId}`, async () => {
    commit(
      reducer(
        reducer(getState(), {
          type: "SET_ERROR",
          payload: null
        }),
        {
          type: "SET_LOADING",
          payload: true
        }
      )
    );

    try {
      await deleteTaskApi(taskId);

      commit(
        reducer(
          reducer(getState(), {
            type: "DELETE_TASK",
            payload: { id: taskId }
          }),
          {
            type: "SET_LOADING",
            payload: false
          }
        )
      );
    } catch (error) {
      commit(
        reducer(
          reducer(getState(), {
            type: "SET_ERROR",
            payload: `Delete failed: ${getErrorMessage(error)}`
          }),
          {
            type: "SET_LOADING",
            payload: false
          }
        )
      );
    }
  });
}

function handleMove(
  card: HTMLElement,
  button: HTMLElement
): void {
  const taskId = card.dataset.taskId;
  const destinationStatus = button.dataset.status;
  const listElement = card.parentElement;
  const columnElement = listElement?.parentElement;
  const currentStatus = columnElement?.dataset.status;

  if (!taskId || !destinationStatus) return;
  if (!isTaskStatus(destinationStatus)) return;
  if (destinationStatus === currentStatus) return;

  withRequest(`move:${taskId}`, async () => {
    const previousState = getState();
    const nextState = reducer(
      reducer(
        reducer(previousState, {
          type: "MOVE_TASK",
          payload: {
            id: taskId,
            status: destinationStatus
          }
        }),
        {
          type: "SET_ERROR",
          payload: null
        }
      ),
      {
        type: "SET_LOADING",
        payload: true
      }
    );
    const movedTask = nextState.tasks.find(
      task => task.id === taskId
    );

    if (!movedTask) return;

    commit(nextState);

    try {
      await updateTask(taskId, movedTask);
      commit(
        reducer(
          reducer(getState(), {
            type: "SET_ERROR",
            payload: null
          }),
          {
            type: "SET_LOADING",
            payload: false
          }
        )
      );
    } catch (error) {
      commit({
        ...previousState,
        loading: false,
        error:
          `Move failed and rolled back: ${getErrorMessage(error)}`
      });
    }
  });
}
