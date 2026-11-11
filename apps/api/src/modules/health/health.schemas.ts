import { z } from 'zod';

export const livenessResponseSchema = z.object({
    status: z.literal('ok'),
});

export const readinessResponseSchema = z.object({
    status: z.enum(['ready', 'not_ready']),
    checks: z.object({
        database: z.enum(['up', 'down']),
    }),
});
