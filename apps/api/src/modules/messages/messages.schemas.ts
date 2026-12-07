import { z } from 'zod';

export const messageSchema = z.object({
    id: z.number().int(),
    content: z.string(),
    edited: z.boolean(),
    authorId: z.number().int(),
    createdAt: z.number().int().nonnegative(),
});

export const messagesResponseSchema = z.object({
    chatId: z.number().int(),
    messages: z.array(messageSchema),
});

export const messageResponseSchema = z.object({
    chatId: z.number().int(),
    message: messageSchema,
});

export const createMessageRequestSchema = z.object({
    content: z.string().trim().min(1).max(4096),
});

export const chatIdParamsSchema = z.object({
    chatId: z.coerce.number().int().positive(),
});
