import { z } from 'zod';

const envSchema = z.object({
    NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),

    HOST: z.string().default('0.0.0.0'),

    PORT: z.coerce.number().int().positive().default(3000),

    DATABASE_URL: z.url(),

    DATABASE_CONNECTION_TIMEOUT_MS: z.coerce.number().int().positive().default(5000),

    SWAGGER_UI_ENABLED: z.stringbool().default(false),

    CORS_ORIGINS: z.string().transform((value) =>
        value
            .split(',')
            .map((origin) => origin.trim())
            .filter(Boolean),
    ),
});

export const env = envSchema.parse(process.env);
