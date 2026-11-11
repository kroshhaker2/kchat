import type { FastifyPluginCallbackZod } from 'fastify-type-provider-zod';

import { livenessResponseSchema, readinessResponseSchema } from './health.schemas.js';
import type { HealthHandlers } from './health.types.js';

interface HealthRoutesOptions {
    handlers: HealthHandlers;
}

export const healthRoutes: FastifyPluginCallbackZod<HealthRoutesOptions> = (
    app,
    { handlers },
    done,
) => {
    app.get(
        '/',
        {
            schema: {
                tags: ['health'],
                response: {
                    200: livenessResponseSchema,
                },
            },
        },
        handlers.liveness,
    );

    app.get(
        '/live',
        {
            schema: {
                tags: ['health'],
                response: {
                    200: livenessResponseSchema,
                },
            },
        },
        handlers.liveness,
    );

    app.get(
        '/ready',
        {
            schema: {
                tags: ['health'],
                response: {
                    200: readinessResponseSchema,
                    503: readinessResponseSchema,
                },
            },
        },
        handlers.readiness,
    );

    done();
};
