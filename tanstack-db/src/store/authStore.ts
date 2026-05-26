import { createCollection, localStorageCollectionOptions } from '@tanstack/react-db';
import type { User } from '../types/auth';

export const authCollection = createCollection(
    localStorageCollectionOptions<User>({
        storageKey: 'auth-user-collection',
        storage: typeof window !== 'undefined' ? window.sessionStorage : undefined,
        getKey: (user) => user.id,
    })
);