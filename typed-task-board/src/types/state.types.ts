import {
  TaskPriority,
  ReadonlyTask,
  TaskStatus
} from "./task.types.js";

export interface TaskFilter {
  search: string;
  priority: TaskPriority | "all";
  status: TaskStatus | "all";
}

export interface TaskFormData {
  title: string;
  description: string;
  priority: TaskPriority;
  assignee: string;
  tags: string;
  status: TaskStatus;
}

export interface ValidationError {
  [field: string]: string;
}

export interface AppState {
  tasks: ReadonlyArray<ReadonlyTask>;

  filter: TaskFilter;

  selectedTaskId: string | null;

  formValues: TaskFormData | null;

  formErrors: ValidationError;

  loading: boolean;

  error: string | null;

  apiFailureMode: boolean;
}

export type CompleteTaskFilter = Required<TaskFilter>;


// Require <T> utility
export const DEFAULT_FILTER: CompleteTaskFilter = {
  search: "",
  priority: "all",
  status: "all"
};