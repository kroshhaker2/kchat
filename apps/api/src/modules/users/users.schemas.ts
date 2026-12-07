import { z } from 'zod';

export const userSchema = z.object({
    id: z.number().int(),
    username: z.string(),
    nickname: z.string(),
    avatarUrl: z.url().nullable(),
});

export const userResponseSchema = z.object({
    user: userSchema,
});

export const userIdParamsSchema = z.object({
    userId: z.coerce.number().int().positive(),
});
