import { createCollection, localStorageCollectionOptions } from '@tanstack/react-db';

export interface UserRecord {
    id: string;
    name: string;
    email: string;
    role: string;
}

export const usersCollection = createCollection(
    localStorageCollectionOptions<UserRecord>({
        storageKey: 'users-list-collection',
        getKey: (user) => user.id,
    })
);