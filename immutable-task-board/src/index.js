import { initialState } from "./state.js";
import { fetchTasksApi } from "./api.js";
import { renderApp } from "./dom.js";
import { initEvents, syncTaskIds } from "./events.js";
import { setError, setLoading, setTasks } from "./reducers.js";
import { getState, setState } from "./state.js";

function commit(nextState) { // new state
  setState(nextState); // update the state with the new state
  renderApp(nextState); //renderAPP(new state)
}

async function startApp() {
  commit(initialState);
  initEvents();
  commit(setLoading(getState(), true));

  // API requerst to fetch initial tasks
  try {
    const tasks = await fetchTasksApi();
    syncTaskIds(tasks);
    commit(setLoading(setTasks(getState(), tasks), false)); // update state with fetched tasks and set loading to false
  } catch (error) {
    commit(
      setLoading(
        setError(getState(), `Unable to load tasks: ${error.message}`),
        false
      )
    );
  }
}
window.getAppState = getState;
startApp();