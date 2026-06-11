import { DEFAULT_FILTER } from "../types/state.types.js";
import { initialState } from "./store.js";
//state management works heres
export function reducer(state, action) {
    // Discriminated Unions
    switch (action.type) {
        case "SET_TASKS":
            return {
                ...state,
                tasks: [...action.payload]
            };
        case "ADD_TASK":
            return {
                ...state,
                tasks: [
                    ...state.tasks,
                    action.payload
                ],
                selectedTaskId: null,
                formValues: null,
                formErrors: {}
            };
        case "UPDATE_TASK":
            return {
                ...state,
                tasks: state.tasks.map(task => task.id === action.payload.id
                    ? {
                        ...task,
                        ...action.payload.changes,
                        updatedAt: new Date().toISOString()
                    }
                    : task),
                selectedTaskId: null,
                formValues: null,
                formErrors: {}
            };
        case "DELETE_TASK":
            return {
                ...state,
                tasks: state.tasks.filter(task => task.id !== action.payload.id),
                selectedTaskId: state.selectedTaskId === action.payload.id
                    ? null
                    : state.selectedTaskId
            };
        case "MOVE_TASK":
            return {
                ...state,
                tasks: state.tasks.map(task => task.id === action.payload.id
                    ? {
                        ...task,
                        status: action.payload.status,
                        updatedAt: new Date().toISOString()
                    }
                    : task)
            };
        case "SET_FILTER":
            return {
                ...state,
                filter: action.payload
            };
        case "SELECT_TASK": {
            const selectedTask = state.tasks.find(task => task.id === action.payload.id);
            return {
                ...state,
                selectedTaskId: action.payload.id,
                formValues: selectedTask
                    ? {
                        title: selectedTask.title,
                        description: selectedTask.description,
                        priority: selectedTask.priority,
                        assignee: selectedTask.assignee,
                        tags: selectedTask.tags.join(", "),
                        status: selectedTask.status
                    }
                    : null,
                formErrors: {}
            };
        }
        case "CLEAR_SELECTION":
            return {
                ...state,
                selectedTaskId: null,
                formValues: null,
                formErrors: {}
            };
        case "SET_FORM_FEEDBACK":
            return {
                ...state,
                formErrors: {
                    ...action.payload.formErrors
                },
                formValues: action.payload.formValues
                    ? { ...action.payload.formValues }
                    : null
            };
        case "SET_LOADING":
            return {
                ...state,
                loading: action.payload
            };
        case "SET_ERROR":
            return {
                ...state,
                error: action.payload
            };
        case "SET_API_FAILURE_MODE":
            return {
                ...state,
                apiFailureMode: action.payload
            };
        case "RESET_BOARD":
            return {
                ...structuredClone(initialState),
                filter: { ...DEFAULT_FILTER }
            };
        default:
            return state;
    }
}
