import { z } from 'zod';

import { unixTimestampMsSchema } from './timestamps.schemas.js';

export const authTokenResponseSchema = z.object({
    token: z.string(),
    expiresAt: unixTimestampMsSchema,
});

export const authCookieResponseSchema = z.null();

export const meResponseSchema = z.object({
    id: z.uuidv7(),
    username: z.string(),
    nickname: z.string(),
});

export const loginRequestSchema = z.object({
    username: z
        .string()
        .trim()
        .toLowerCase()
        .min(4)
        .max(20)
        .regex(/^[a-z0-9_]+$/),

    password: z.string().max(128),

    sessionType: z.enum(['bearer', 'cookie']),
});

export const registerRequestSchema = z.object({
    username: z
        .string()
        .trim()
        .toLowerCase()
        .min(4)
        .max(20)
        .regex(/^[a-z0-9_]+$/),

    nickname: z.string().trim().min(1).max(32),

    password: z.string().min(12).max(128),

    sessionType: z.enum(['bearer', 'cookie']),
});
