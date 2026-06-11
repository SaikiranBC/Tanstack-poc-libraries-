import { PRIORITIES } from "./types/task.types";
export function validateTask(formData, tasks, editingTaskId = null) {
    const errors = {};
    if (!formData.title.trim()) {
        errors.title = "Title required";
    }
    if (formData.description.trim().length < 20) {
        errors.description = "Minimum 20 characters";
    }
    if (!PRIORITIES.includes(formData.priority)) {
        errors.priority = "Invalid priority";
    }
    const duplicate = tasks.find(task => task.id !== editingTaskId &&
        task.title.toLowerCase() === formData.title.toLowerCase());
    if (duplicate) {
        errors.title = "Duplicate title not allowed";
    }
    return errors;
}
export function formValuesFromTaskInput(input) {
    return {
        title: input.title,
        description: input.description,
        priority: input.priority,
        assignee: input.assignee,
        tags: input.tags.join(", "),
        status: input.status
    };
}
