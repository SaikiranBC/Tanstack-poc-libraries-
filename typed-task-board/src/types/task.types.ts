export type TaskStatus =
  | "todo"
  | "in-progress"
  | "completed";
// export const status: TaskStatus = "finished";  
export type TaskPriority =
  | "low"
  | "medium"
  | "high"
  | "critical";
// export const status: TaskPriority = "Serious"; 
export interface Task {
  id: string;
  title: string;
  description: string;
  priority: TaskPriority;
  assignee: string;
  status: TaskStatus;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}
// const task: Task = {
//   title: "Fix Login"
// };
export type ReadonlyTask = Readonly<Task>;

// Utility Types

export type CreateTaskPayload =
  Omit<
    Task,
    "id" |
    "createdAt" |
    "updatedAt"
  >;

export type UpdateTaskPayload =
  Partial<
    Pick<
      Task,
      | "title"
      | "description"
      | "priority"
      | "assignee"
      | "status"
      | "tags"
    >
  >;

export type TaskCardView =
  Pick<
    Task,
    | "id"
    | "title"
    | "priority"
    | "assignee"
    | "status"
  >;

export type TasksByStatus =
  Record<
    TaskStatus,
    ReadonlyArray<ReadonlyTask>
  >;


// | Constants (Used Across UI)


export const PRIORITIES: ReadonlyArray<TaskPriority> = [
  "low",
  "medium",
  "high",
  "critical"
];

export const STATUSES: ReadonlyArray<TaskStatus> = [
  "todo",
  "in-progress",
  "completed"
];

export const STATUS_LABELS:
  Record<TaskStatus, string> = {
    todo: "To Do",

    "in-progress": "In Progress",

    completed: "Completed"
  };