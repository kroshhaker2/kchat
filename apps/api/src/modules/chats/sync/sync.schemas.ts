import { z } from 'zod';

import { messageSchema } from '../messages/messages.schemas.js';
import { versionSchema } from '#shared/schemas/versions.schemas.js';
import { unixTimestampMsSchema } from '#shared/schemas/timestamps.schemas.js';

export const chatSchema = z.object({
    id: z.uuidv7(),
    title: z.string(),
    lastMessageAt: unixTimestampMsSchema.nullable(),
});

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

export const syncParamsSchema = z.object({
    chatId: z.uuidv7(),
});
