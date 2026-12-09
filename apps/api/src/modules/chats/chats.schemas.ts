import { unixTimestampMsSchema } from '#shared/schemas/timestamps.schemas.js';
import { z } from 'zod';

export const chatSchema = z.object({
    id: z.uuidv7(),
    title: z.string(),
    lastMessageAt: unixTimestampMsSchema.nullable(),
});

export const chatsResponseSchema = z.object({
    chats: z.array(chatSchema),
});

export const chatResponseSchema = z.object({
    chat: chatSchema,
});

export const nullResponseSchema = z.null();

export const createChatRequestSchema = z.strictObject({
    title: z.string().trim().min(1).max(100),
});

export const addMemberRequestSchema = z.object({
    userId: z.uuidv7(),
});

export const addMemberParamsSchema = z.object({
    chatId: z.uuidv7(),
});
