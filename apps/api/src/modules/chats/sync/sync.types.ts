import type z from 'zod';
import type { syncResponseSchema } from './sync.schemas.js';

export type Sync = z.infer<typeof syncResponseSchema>;

export type EntitiesIds<T> = {
    messages: Array<T>;
};

export const EntitiesIds = {
    create<T>(): EntitiesIds<T> {
        return {
            messages: [],
        };
    },
};
