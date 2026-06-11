import { DEFAULT_FILTER } from "../types/state.types.js";
export const initialState = {
    tasks: [],
    filter: DEFAULT_FILTER,
    selectedTaskId: null,
    formValues: null,
    formErrors: {},
    loading: false,
    error: null,
    apiFailureMode: false
};
let state = structuredClone(initialState);
export const getState = () => state;
export function setState(nextState) {
    state = nextState;
}
