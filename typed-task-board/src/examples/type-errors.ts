import { Task } from "../types/task.types.js";

const task: Task = {
  id: "TASK-999",
  title: "Compile safety example",
  description: "This task demonstrates invalid domain assignments.",
  priority: "high",
  assignee: "Neeraj",
  status: "todo",
  tags: ["TypeScript"],
  createdAt: "2026-06-08T08:30:00Z",
  updatedAt: "2026-06-08T08:30:00Z"
};

// @ts-expect-error "finished" is not assignable to TaskStatus.
task.status = "finished";

// @ts-expect-error "urgent" is not assignable to TaskPriority.
task.priority = "urgent";

// export const status: TaskPriority = "Serious"; 
