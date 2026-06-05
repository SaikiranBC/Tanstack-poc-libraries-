import { DEFAULT_FILTER } from "./constants.js";
import { initialState } from "./state.js";

export function setTasks(state, tasks) {
  return {
    ...state,
    tasks: [...tasks]
  };
}

export function addTask(state, task) {
  return {
    ...state,
    tasks: [...state.tasks, task],
    selectedTaskId: null,
    formValues: null,
    formErrors: {}
  };
}

export function deleteTask(state, taskId) {
  return {
    ...state,
    tasks: state.tasks.filter(task => task.id !== taskId),
    selectedTaskId:
      state.selectedTaskId === taskId
        ? null
        : state.selectedTaskId
  };
}

export function editTask(state, updatedTask) {
  return {
    ...state,
    tasks: state.tasks.map(task =>
      task.id === updatedTask.id
        ? updatedTask
        : task
    ),
    selectedTaskId: null,
    formValues: null,
    formErrors: {}
  };
}

export function moveTask(state, taskId, status) {
  return {
    ...state,
    tasks: state.tasks.map(task =>
      task.id === taskId
        ? {
            ...task,
            status
          }
        : task
    )
  };
}

export function updateFilter(state, filter) {
  return {
    ...state,
    filter: {
      ...state.filter,
      ...filter
    }
  };
}

export function selectTask(state, taskId) {
  const task = state.tasks.find(
    currentTask => currentTask.id === taskId
  );

  return {
    ...state,
    selectedTaskId: taskId,
    formValues: task
      ? {
          title: task.title,
          description: task.description,
          priority: task.priority,
          assignee: task.assignee,
          tags: task.tags.join(", "),
          status: task.status
        }
      : null,
    formErrors: {}
  };
}

export function clearSelection(state) {
  return {
    ...state,
    selectedTaskId: null,
    formValues: null,
    formErrors: {}
  };
}

export function setFormFeedback(state, formErrors, formValues) {
  return {
    ...state,
    formErrors: { ...formErrors },
    formValues: formValues ? { ...formValues } : null
  };
}

export function setLoading(state, loading) {
  return {
    ...state,
    loading
  };
}

export function setError(state, error) {
  return {
    ...state,
    error
  };
}

export function setApiFailureMode(state, apiFailureMode) {
  return {
    ...state,
    apiFailureMode
  };
}

export function resetBoard() {
  return {
    ...initialState,
    filter: { ...DEFAULT_FILTER }
  };
}