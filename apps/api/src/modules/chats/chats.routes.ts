import type { FastifyPluginCallbackZod } from 'fastify-type-provider-zod';

import {
    chatResponseSchema,
    chatsResponseSchema,
    createChatRequestSchema,
} from './chats.schemas.js';
import { createChatsService } from './chats.service.js';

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
                    id: chat.publicId,
                    title: chat.title,
                    lastMessageAt: chat.lastMessageAt?.getTime() ?? null,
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

            const data = createChatRequestSchema.parse(request.body);

            const chat = await chatsService.create(user.id, data.title);

            return reply.code(200).send({
                chat: {
                    id: chat.publicId,
                    title: chat.title,
                    lastMessageAt: chat.lastMessageAt?.getTime() ?? null,
                },
            });
        },
    );

    done();
};
