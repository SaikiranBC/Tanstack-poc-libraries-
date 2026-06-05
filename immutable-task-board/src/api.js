const seedTasks = [
  {
    id: "TASK-001",
    title: "Fix login UI",
    description: "Correct validation issue in login form",
    priority: "High",
    assignee: "Neeraj",
    status: "todo",
    createdAt: "2026-05-29T10:30:00Z",
    tags: ["UI", "Bug"]
  },
  {
    id: "TASK-002",
    title: "Review onboarding copy",
    description: "Update the new employee onboarding task descriptions.",
    priority: "Medium",
    assignee: "Priya",
    status: "inprogress",
    createdAt: "2026-05-30T09:10:00Z",
    tags: ["Content"]
  },
  {
    id: "TASK-003",
    title: "Archive completed tickets",
    description: "Move finished sprint tickets into the completed archive.",
    priority: "Low",
    assignee: "Aarav",
    status: "completed",
    createdAt: "2026-05-31T11:45:00Z",
    tags: ["Ops"]
  }
];

const apiConfig = {
  failureMode: false,
  failureRate: 0.75
};

export function configureApi(options) {
  apiConfig.failureMode =
    options.failureMode ?? apiConfig.failureMode;
  apiConfig.failureRate =
    options.failureRate ?? apiConfig.failureRate;
}

function simulateDelay() {
  return 700;
}

function shouldFail() {
  if (!apiConfig.failureMode) return false;

  return Math.random() < apiConfig.failureRate;
}
//PROMISE-BASED FAKE BACKEND BEHAVIOUR
export function createTaskApi(task) { // POST - here theh api calls when creating a task and rest will remain same.
  return fakeApi(task);
}

export function updateTaskApi(task) { // PUT - here theh api calls when updating a task and rest will remain same.
  return fakeApi(task);
}

export function deleteTaskApi(taskId) { // here theh api calls when deleting a task and rest will remain same.
  return fakeApi(taskId);
}

export function fetchTasksApi() { // GET - here theh api calls when fetching the tasks and rest will remain same.
  return fakeApi(seedTasks);
}
//
function fakeApi(payload) { // this is a fake api function that simulates a backend call with a delay and potential failure. It returns a promise that resolves with the provided payload after a delay, or rejects with an error if the failure mode is enabled and the random check fails.
  return new Promise(
    (resolve, reject) => {
      setTimeout(() => {
        if (shouldFail()) {
          reject(
            new Error("API Failed")
          );
          return;
        }

        resolve(structuredClone(payload));
      }, simulateDelay());
    }
  );
}