import type { FastifyPluginCallbackZod } from 'fastify-type-provider-zod';

import {
    addMemberParamsSchema,
    addMemberRequestSchema,
    chatResponseSchema,
    chatsResponseSchema,
    createChatRequestSchema,
    nullResponseSchema,
} from '@site/shared';
import { createChatsService } from './chats.service.js';

import { messagesRoutes } from './messages/messages.routes.js';
import { syncRoutes } from './sync/sync.routes.js';

export const chatsRoutes: FastifyPluginCallbackZod = (app, _options, done) => {
    const chatsService = createChatsService(app.prisma);

    app.get(
        '/',
        {
            schema: {
                tags: ['chats'],
                response: {
                    200: chatsResponseSchema,
                },
            },
        },
        async (request, reply) => {
            await app.authenticate(request);

            const user = request.user!;

            const chats = await chatsService.getMany(user.id);

            return reply.code(200).send({
                chats: chats.map((chat) => ({
                    id: chat.id,
                    title: chat.title,
                    version: Number(chat.version),
                    lastActivityAt: chat.lastActivityAt.getTime(),
                })),
            });
        },
    );

    app.post(
        '/',
        {
            schema: {
                tags: ['chats'],
                response: {
                    200: chatResponseSchema,
                },
                body: createChatRequestSchema,
            },
        },
        async (request, reply) => {
            await app.authenticate(request);

            const user = request.user!;

            const data = request.body;

            const chat = await chatsService.create(user.id, data.title);

            return reply.code(200).send({
                chat: {
                    id: chat.id,
                    title: chat.title,
                    version: Number(chat.version),
                    lastActivityAt: chat.lastActivityAt.getTime(),
                },
            });
        },
    );

    app.post(
        '/:chatId/members',
        {
            schema: {
                tags: ['chats'],
                response: {
                    204: nullResponseSchema,
                },
                params: addMemberParamsSchema,
                body: addMemberRequestSchema,
            },
        },
        async (request, reply) => {
            await app.authenticate(request);

            const user = request.user!;

            const { chatId } = request.params;
            const { userId } = request.body;

            await chatsService.addMember(chatId, userId, user.id);

            return reply.code(204);
        },
    );

    app.register(messagesRoutes);
    app.register(syncRoutes);

    done();
};
