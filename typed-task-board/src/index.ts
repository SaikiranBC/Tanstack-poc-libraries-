import { fetchTasks } from "./api/taskApi.js";
import {
  initEvents,
  syncTaskIds
} from "./dom/events.js";
import { renderApp } from "./dom/render.js";
import { reducer } from "./state/reducer.js";
import {
  getState,
  initialState,
  setState
} from "./state/store.js";
import { AppState } from "./types/state.types.js";

declare global {
  interface Window {
    getAppState: () => AppState;
  }
}

function commit(nextState: AppState): void {
  setState(nextState);
  renderApp(nextState);
}

async function startApp(): Promise<void> {
  commit(initialState);
  initEvents();
  commit(
    reducer(getState(), {
      type: "SET_LOADING",
      payload: true
    })
  );

  try {
    const response = await fetchTasks();
    syncTaskIds(response.data);
    commit(
      reducer(
        reducer(getState(), {
          type: "SET_TASKS",
          payload: response.data
        }),
        {
          type: "SET_LOADING",
          payload: false
        }
      )
    );
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Unable to load tasks";

    commit(
      reducer(
        reducer(getState(), {
          type: "SET_ERROR",
          payload: `Unable to load tasks: ${message}`
        }),
        {
          type: "SET_LOADING",
          payload: false
        }
      )
    );
  }
}

window.getAppState = getState;
void startApp();