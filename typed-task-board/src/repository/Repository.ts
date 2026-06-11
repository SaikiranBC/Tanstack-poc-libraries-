import { Task } from "../types/task.types.js";

export interface Entity {
  id: string;
}

export class Repository<T extends Entity> {
  private items: T[] = [];

  add(item: T): T {
    this.items.push(item);
    return item;
  }

  getById(id: string): T | undefined {
    return this.items.find(
      item => item.id === id
    );
  }

  getAll(): ReadonlyArray<T> {
    return [...this.items];
  }

  update(
    id: string,
    changes: Partial<T>
  ): T | undefined {

    const item = this.items.find(
      item => item.id === id
    );

    if (!item) {
      return undefined;
    }

    Object.assign(item, changes);

    return item;
  }

  delete(id: string): boolean {
    const index =
      this.items.findIndex(
        item => item.id === id
      );

    if (index === -1) {
      return false;
    }

    this.items.splice(index, 1);

    return true;
  }
}

export const taskRepository = new Repository<Task>();