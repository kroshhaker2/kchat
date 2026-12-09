import type { FastifyPluginCallbackZod } from 'fastify-type-provider-zod';
import { livenessResponseSchema, readinessResponseSchema } from '@site/shared';

export const healthRoutes: FastifyPluginCallbackZod = (app, _options, done) => {
    for (const path of ['/', '/live']) {
        app.get(
            path,
            {
                schema: {
                    tags: ['health'],
                    response: {
                        200: livenessResponseSchema,
                    },
                },
            },
            () => ({ status: 'ok' as const }),
        );
    }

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
        async (_request, reply) => {
            try {
                await app.prisma.$queryRaw`SELECT 1`;
            } catch {
                return reply.code(503).send({
                    status: 'not_ready',
                    checks: { database: 'down' },
                });
            }

            return reply.code(200).send({
                status: 'ready',
                checks: { database: 'up' },
            });
        },
    );

    done();
};
