import type { FastifyPluginCallbackZod } from 'fastify-type-provider-zod';
import { syncParamsSchema, syncResponseSchema } from './sync.schemas.js';

export const syncRoutes: FastifyPluginCallbackZod = (app, _options, done) => {
    app.get(
        '/:chatId/sync',
        {
            schema: {
                tags: ['chats'],
                response: {
                    200: syncResponseSchema,
                },
                params: syncParamsSchema,
            },
        },
        async (request, reply) => {
            await app.authenticate(request);

            const user = request.user!;

            const { chatId } = request.params;
            const { userId } = request.body;

            const sync =

            return reply.code(200);
        },
    );

    done();
};
