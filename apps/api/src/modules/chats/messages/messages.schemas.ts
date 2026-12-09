import { publicIdParamSchema, publicIdSchema } from '#shared/schemas/ids.schemas.js';
import { unixTimestampMsSchema } from '#shared/schemas/timestamps.schemas.js';
import { versionSchema } from '#shared/schemas/versions.schemas.js';
import { z } from 'zod';

export const messageSchema = z.object({
    id: publicIdSchema,
    content: z.string(),
    authorId: publicIdSchema,
    editedAt: unixTimestampMsSchema.nullable(),
    createdAt: unixTimestampMsSchema,
});

export const messagesResponseSchema = z.object({
    chatId: publicIdSchema,
    messages: z.array(messageSchema),
    version: versionSchema,
    hasMore: z.boolean(),
});

export const messageResponseSchema = z.object({
    chatId: publicIdSchema,
    message: messageSchema,
});

export const createMessageRequestSchema = z.object({
    content: z.string().trim().min(1).max(4096),
});

export const chatIdParamsSchema = z.object({
    chatId: publicIdParamSchema,
});
