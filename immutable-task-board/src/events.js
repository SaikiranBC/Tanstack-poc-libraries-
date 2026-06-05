import {
  createTaskApi,
  deleteTaskApi,
  updateTaskApi,
  configureApi
} from "./api.js";
import { renderApp } from "./dom.js";
import {
  addTask,
  clearSelection,
  deleteTask,
  editTask,
  moveTask,
  resetBoard,
  selectTask,
  setApiFailureMode,
  setError,
  setFormFeedback,
  setLoading,
  updateFilter
} from "./reducers.js";
import { getState, setState } from "./state.js";
import { validateTask } from "./validation.js";

const pendingRequests = new Set();


// taskIdGenerator uses an IIFE closure; likewise sequence variable is generated and maintained inside the closure.
const taskIdGenerator = (() => {
  let sequence = 1;

  return {
    sync(tasks) {
      const largestId = tasks.reduce((largest, task) => {
        const numericId = Number(task.id.replace("TASK-", ""));
        return Number.isNaN(numericId)
          ? largest
          : Math.max(largest, numericId);
      }, 0);

      sequence = largestId + 1;
    },
    next() {
      const id = `TASK-${String(sequence).padStart(3, "0")}`;
      sequence += 1;
      return id;
    }
  };
})();
// Seed tasks for initial load and testing purposes.
function commit(nextState) {

  console.group("State Update");

  console.log(
    "Previous State:",
    structuredClone(getState())
  );

  console.log(
    "Next State:",
    structuredClone(nextState)
  );

  console.groupEnd();

  setState(nextState); // update the memory

  renderApp(nextState);  // update the UI
}
// Read Form inputs and convert them into a task object that can be used for creating or updating tasks. rest will remain same.
function readTaskForm(form) {
  const formData = new FormData(form);

  return {
    title: String(formData.get("title") ?? "").trim(),
    description: String(formData.get("description") ?? "").trim(),
    priority: String(formData.get("priority") ?? ""),
    assignee: String(formData.get("assignee") ?? "").trim(),
    tags: String(formData.get("tags") ?? "")
      .split(",")
      .map(tag => tag.trim())
      .filter(Boolean),
    status: String(formData.get("status") ?? "todo")
  };
}
// tags are stored .
function formValuesFromTaskInput(input) {
  return {
    ...input,
    tags: input.tags.join(", ")
  };
}
// Prevent duplicate actions, if i dlt one task and click on dlt 2nnd task, it will smothly handle the request . 
function withRequest(key, task) {
  if (pendingRequests.has(key)) return;

  pendingRequests.add(key);
  return Promise.resolve(task()).finally(() => {
    pendingRequests.delete(key);
  });
}

export function syncTaskIds(tasks) {
  taskIdGenerator.sync(tasks);
}
// create task, update task, dlt and move task and rest will remain same.
export function initEvents() {
  const app = document.querySelector("#app");
  const boardContainer = document.querySelector("#board-container");

  app.addEventListener("submit", handleSubmit);
  app.addEventListener("input", handleFilterInput);
  app.addEventListener("change", handleFailureModeChange);
  app.addEventListener("click", handleAppClick);
// Event Delegation is used to handle clicks on editsm dlt, amd move, update the task.
  boardContainer.addEventListener("click", event => {
    const button = event.target.closest("[data-action]");

    if (!button) return;

    const card = button.closest("[data-task-id]");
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
// works on search and filter inputs and rest will remain same.
function handleFilterInput(event) {
  const input = event.target;

  if (!input.closest("#filters")) return;
  if (!["search", "priority", "status"].includes(input.name)) return;

  commit(
    updateFilter(setError(getState(), null), {
      [input.name]: input.value
    })
  );
}
// Simulate API failure check box.
function handleFailureModeChange(event) {
  if (event.target.id !== "api-failure-mode") return;

  configureApi({
    failureMode: event.target.checked
  });
  commit(
    setApiFailureMode(
      setError(getState(), null),
      event.target.checked
    )
  );
}
// it handles clear filters, reset board, and cancel edit actions and rest will remain same.
function handleAppClick(event) {
  const button = event.target.closest("[data-action]");

  if (!button) return;

  if (button.dataset.action === "clear-filters") {
    commit(
      updateFilter(setError(getState(), null), {
        priority: "all",
        status: "all",
        search: ""
      })
    );
  }

  if (button.dataset.action === "reset-board") {
    configureApi({ failureMode: false });
    taskIdGenerator.sync([]);
    commit(resetBoard());
  }

  if (button.dataset.action === "cancel-edit") {
    commit(clearSelection(setError(getState(), null)));
  }
}
// when click edit, will edit only one task at a time.
function handleEdit(card) {
  commit(
    selectTask(
      setError(getState(), null),
      card.dataset.taskId
    )
  );
}
// it triggred when create/edit form is submitted. 
function handleSubmit(event) {
  const form = event.target.closest("#task-form");

  if (!form) return;

  event.preventDefault();

  const currentState = getState();
  const editingId = form.dataset.editingId || null;
  const taskInput = readTaskForm(form);  // read form values and convert to task object
  const formValues = formValuesFromTaskInput(taskInput);
  const errors = validateTask(
    taskInput,
    currentState.tasks,
    editingId
  );

  if (Object.keys(errors).length > 0) {
    commit(setFormFeedback(currentState, errors, formValues));
    return;
  }

  if (editingId) {
    saveEditedTask(editingId, taskInput, formValues);
    return;
  }

  createNewTask(taskInput, formValues);
}
// it creates a new task using the form data, handles API interaction, and updates the state accordingly. rest will remain same.
function createNewTask(taskInput, formValues) {
  withRequest("create", async () => {
    const currentState = getState();
    const task = {
      id: taskIdGenerator.next(), // 004
      ...taskInput,
      createdAt: new Date().toISOString()
    };
    // show loading amd these update the state.
    commit(
      setLoading(
        setFormFeedback(setError(currentState, null), {}, formValues),
        true
      )
    );

    try {
      const savedTask = await createTaskApi(task);
      commit(setLoading(addTask(getState(), savedTask), false));
    } catch (error) {
      commit(
        setLoading(
          setError(
            setFormFeedback(getState(), {}, formValues),
            `Create failed: ${error.message}`
          ),
          false
        )
      );
    }
  });
}
// it saves the edited task, handles API interaction, and updates the state accordingly. rest will remain same.
function saveEditedTask(editingId, taskInput, formValues) {
  withRequest(`edit:${editingId}`, async () => {
    const currentState = getState();
    const existingTask = currentState.tasks.find(
      task => task.id === editingId
    );

    if (!existingTask) return;

    const updatedTask = {
      ...existingTask,
      ...taskInput
    };

    commit(
      setLoading(
        setFormFeedback(setError(currentState, null), {}, formValues),
        true
      )
    );

    try {
      const savedTask = await updateTaskApi(updatedTask);
      commit(setLoading(editTask(getState(), savedTask), false));
    } catch (error) {
      commit(
        setLoading(
          setError(
            setFormFeedback(getState(), {}, formValues),
            `Update failed: ${error.message}`
          ),
          false
        )
      );
    }
  });
}
// it handles the delete task action, interacts with the API, and updates the state accordingly. rest will remain same.
function handleDelete(card) {
  const taskId = card.dataset.taskId;

  withRequest(`delete:${taskId}`, async () => {
    const currentState = getState();

    commit(setLoading(setError(currentState, null), true));

    try {
      await deleteTaskApi(taskId);
      commit(setLoading(deleteTask(getState(), taskId), false));
    } catch (error) {
      commit(
        setLoading(
          setError(getState(), `Delete failed: ${error.message}`),
          false
        )
      );
    }
  });
}
// it handles moving a task to a different status column, interacts with the API, and updates the state accordingly. rest will remain same.
function handleMove(card, button) {
  const taskId = card.dataset.taskId;
  const destinationStatus = button.dataset.status;
  const listElement = card.parentElement;
  const columnElement = listElement.parentElement;
  const currentStatus = columnElement.dataset.status;

  if (!destinationStatus || destinationStatus === currentStatus) return;

  withRequest(`move:${taskId}`, async () => {
    const previousState = getState();
    const nextState = setLoading(
      setError(moveTask(previousState, taskId, destinationStatus), null),
      true
    );
    const movedTask = nextState.tasks.find(task => task.id === taskId);

    commit(nextState);

    try {
      await updateTaskApi(movedTask);
      commit(setLoading(setError(getState(), null), false));
    } catch (error) {
      commit({
        ...previousState,
        loading: false,
        error: `Move failed and rolled back: ${error.message}`
      });
    }
  });
}