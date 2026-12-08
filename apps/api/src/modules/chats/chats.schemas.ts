import { z } from 'zod';

export const chatSchema = z.object({
    id: z.number().int(),
    title: z.string(),
    lastMessageAt: z.number().int().nonnegative().nullable(),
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
    userId: z.number().int(),
});

export const addMemberParamsSchema = z.object({
    chatId: z.coerce.number().int().positive(),
});
