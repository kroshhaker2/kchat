import { z } from 'zod';

import { messageSchema } from './messages.schemas.js';
import { versionSchema } from './versions.schemas.js';

export const snapshotSchema = z.object({
    mode: z.literal('snapshot'),
    messages: z.array(messageSchema),
    version: versionSchema,
    hasMore: z.boolean(),
});

export const deltaSchema = z.object({
    mode: z.literal('delta'),
    version: versionSchema,
    upsert: z.object({
        messages: z.array(messageSchema),
    }),

    delete: z.object({
        messages: z.array(z.uuidv7()),
    }),
});

export const noopSchema = z.object({
    mode: z.literal('noop'),
    version: versionSchema,
});

export const syncResponseSchema = z.discriminatedUnion('mode', [
    snapshotSchema,
    deltaSchema,
    noopSchema,
]);

export type Sync = z.infer<typeof syncResponseSchema>;

export const syncParamsSchema = z.object({
    chatId: z.uuidv7(),
});

export const syncQuerySchema = z.object({
    sinceVersion: z.string().regex(/^\d+$/).transform(Number).pipe(versionSchema).optional(),
});
