import type { User } from '../types/auth';

const STORAGE_KEY = 'auth-user';

export const saveUser = (user: User) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
};

export const getUser = (): User | null => {
    const data = localStorage.getItem(STORAGE_KEY);

    if (!data) {
        return null;
    }

    return JSON.parse(data);
};

export const removeUser = () => {
    localStorage.removeItem(STORAGE_KEY);
};