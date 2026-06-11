export class Repository {
    constructor() {
        this.items = [];
    }
    add(item) {
        this.items.push(item);
        return item;
    }
    getById(id) {
        return this.items.find(item => item.id === id);
    }
    getAll() {
        return [...this.items];
    }
    update(id, changes) {
        const item = this.items.find(item => item.id === id);
        if (!item) {
            return undefined;
        }
        Object.assign(item, changes);
        return item;
    }
    delete(id) {
        const index = this.items.findIndex(item => item.id === id);
        if (index === -1) {
            return false;
        }
        this.items.splice(index, 1);
        return true;
    }
}
export const taskRepository = new Repository();
