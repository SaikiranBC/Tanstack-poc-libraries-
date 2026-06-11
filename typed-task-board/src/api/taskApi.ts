import { ApiResponse } from "../types/api.types.js";

import {
  Task,
  CreateTaskPayload,
  UpdateTaskPayload
} from "../types/task.types.js";

/**
 * Generic Request Wrapper
 * Ticket Requirement:
 * request<T>()
 */
export async function request<T>(
  executor: () => Promise<T>
): Promise<ApiResponse<T>> {

  const data = await executor();

  return {
    success: true,
    data
  };
}

const apiConfig = {
  failureMode: false,
  failureRate: 0.75
};

let taskSequence = 4;

export function configureApi(options: {
  failureMode?: boolean;
  failureRate?: number;
}): void {
  apiConfig.failureMode =
    options.failureMode ?? apiConfig.failureMode;
  apiConfig.failureRate =
    options.failureRate ?? apiConfig.failureRate;
}

function shouldFail(): boolean {
  if (!apiConfig.failureMode) return false;

  return Math.random() < apiConfig.failureRate;
}

function nextTaskId(): string {
  const id = `TASK-${String(taskSequence).padStart(3, "0")}`;
  taskSequence += 1;

  return id;
}

/**
 * Fake Seed Data
 */
const seedTasks: Task[] = [
  {
    id: "TA",
    title: "Fix login UI",
    description: "Correct validation issue in login form",
    priority: "high",
    assignee: "Neeraj",
    status: "todo",
    tags: ["UI", "Bug"],
    createdAt: "2026-05-29T10:30:00Z",
    updatedAt: "2026-05-29T10:30:00Z"
  },

  {
    id: "TASK-002",
    title: "Review onboarding copy",
    description:
      "Update the onboarding task descriptions for new employees",
    priority: "medium",
    assignee: "Priya",
    status: "in-progress",
    tags: ["Content"],
    createdAt: "2026-05-30T09:10:00Z",
    updatedAt: "2026-05-30T09:10:00Z"
  },

  {
    id: "TASK-003",
    title: "Archive completed tickets",
    description:
      "Move finished sprint tickets into the completed archive",
    priority: "low",
    assignee: "Aarav",
    status: "completed",
    tags: ["Ops"],
    createdAt: "2026-05-31T11:45:00Z",
    updatedAt: "2026-05-31T11:45:00Z"
  }
];

/**
 * Simulate API Delay
 */
function delay(ms: number): Promise<void> {
  return new Promise(resolve =>
    setTimeout(resolve, ms)
  );
}

async function withFakeBackend<T>(
  payload: T
): Promise<T> {
  await delay(700);

  if (shouldFail()) {
    throw new Error("API Failed");
  }

  return structuredClone(payload);
}

/**
 * GET Tasks
 */
export async function fetchTasks():
Promise<ApiResponse<Task[]>> {

  return request(async () => {

    return withFakeBackend(seedTasks);

  });
}

/**
 * CREATE Task
 */
export async function createTask(
  payload: CreateTaskPayload
): Promise<ApiResponse<Task>> {

  return request(async () => {

    const task: Task = {

      ...payload,

      id: nextTaskId(),

      createdAt:
        new Date().toISOString(),

      updatedAt:
        new Date().toISOString()

    };

    return withFakeBackend(task);
  });
}

/**
 * UPDATE Task
 */
export async function updateTask(
  id: string,
  payload: UpdateTaskPayload
): Promise<ApiResponse<Task>> {

  return request(async () => {

    const existingTask = seedTasks.find(
      task => task.id === id
    );
    const task: Task = {

      id,

      title: payload.title ?? "",

      description:
        payload.description ?? "",

      priority:
        payload.priority ?? "low",

      assignee:
        payload.assignee ?? "",

      status:
        payload.status ?? "todo",

      tags:
        payload.tags ?? [],

      createdAt:
        existingTask?.createdAt ??
        new Date().toISOString(),

      updatedAt:
        new Date().toISOString()

    };

    return withFakeBackend(task);
  });
}

/**
 * DELETE Task
 */
export async function deleteTask(
  id: string
): Promise<ApiResponse<{ id: string }>> {

  return request(async () => {

    return withFakeBackend({ id });

  });
}