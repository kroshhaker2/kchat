import { z } from 'zod';

import { unixTimestampMsSchema } from './timestamps.schemas.js';
import { versionSchema } from './versions.schemas.js';

export const messageSchema = z.object({
    id: z.uuidv7(),
    content: z.string(),
    authorId: z.uuidv7(),
    editedAt: unixTimestampMsSchema.nullable(),
    createdAt: unixTimestampMsSchema,
});

export const messagesResponseSchema = z.object({
    chatId: z.uuidv7(),
    messages: z.array(messageSchema),
    version: versionSchema,
    hasMore: z.boolean(),
});

export const messageResponseSchema = z.object({
    chatId: z.uuidv7(),
    message: messageSchema,
});

export const createMessageRequestSchema = z.object({
    content: z.string().trim().min(1).max(4096),
});

export const chatIdParamsSchema = z.object({
    chatId: z.uuidv7(),
});
