import { z } from 'zod';

export const userSchema = z.object({
    id: z.uuidv7(),
    username: z.string(),
    nickname: z.string(),
    avatarUrl: z.url().nullable(),
});

export const userResponseSchema = z.object({
    user: userSchema,
});

export const usersResponseSchema = z.object({
    users: z.array(userSchema),
});

export const userIdParamsSchema = z.object({
    userId: z.uuidv7(),
});

export const searchUserQuerySchema = z.object({
    search: z.string().trim().min(2).max(64),
});
