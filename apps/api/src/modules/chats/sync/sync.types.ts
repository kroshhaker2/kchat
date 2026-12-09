import type z from 'zod';
import type { syncResponseSchema } from './sync.schemas.js';

export type Sync = z.infer<typeof syncResponseSchema>;

export type EntitiesIds = {
    messages: Array<string>;
};

export const EntitiesIds = {
    create(): EntitiesIds {
        return {
            messages: [],
        };
    },
};
