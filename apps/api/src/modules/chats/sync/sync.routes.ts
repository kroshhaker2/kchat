import type { FastifyPluginCallbackZod } from 'fastify-type-provider-zod';
import { syncParamsSchema, syncQuerySchema, syncResponseSchema } from './sync.schemas.js';
import { createSyncService } from './sync.service.js';

export const syncRoutes: FastifyPluginCallbackZod = (app, _options, done) => {
    const syncService = createSyncService(app.prisma);

    app.get(
        '/:chatId/sync',
        {
            schema: {
                tags: ['chats'],
                response: {
                    200: syncResponseSchema,
                },
                params: syncParamsSchema,
                querystring: syncQuerySchema,
            },
        },
        async (request, reply) => {
            await app.authenticate(request);

            const user = request.user!;

            const { chatId } = request.params;
            const { sinceVersion } = request.query;

            const sync = await syncService.sync(chatId, user.id, sinceVersion);

            return reply.code(200).send(sync);
        },
    );

    done();
};
