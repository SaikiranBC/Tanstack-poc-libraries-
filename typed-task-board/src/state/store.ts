import {
  AppState,
  DEFAULT_FILTER
} from "../types/state.types.js";

export const initialState: AppState = {
  tasks: [],

  filter: DEFAULT_FILTER,

  selectedTaskId: null,

  formValues: null,

  formErrors: {},

  loading: false,

  error: null,

  apiFailureMode: false
};

let state: AppState = structuredClone(initialState);

export const getState = (): AppState => state;

export function setState(nextState: AppState): void {
  state = nextState;
}