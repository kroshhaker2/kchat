import type { FastifyPluginCallbackZod } from 'fastify-type-provider-zod';

import {
    chatIdParamsSchema,
    createMessageRequestSchema,
    messageResponseSchema,
    messagesResponseSchema,
} from './messages.schemas.js';
import { createMessagesService } from './messages.service.js';

export const messagesRoutes: FastifyPluginCallbackZod = (app, _options, done) => {
    const messagesService = createMessagesService(app.prisma);

    app.get(
        '/:chatId/messages',
        {
            schema: {
                tags: ['messages'],
                response: {
                    200: messagesResponseSchema,
                },
                params: chatIdParamsSchema,
            },
        },
        async (request, reply) => {
            await app.authenticate(request);

            const user = request.user!;

            const { chatId: chatPublicId } = request.params;

            const { messages, hasMore, version } = await messagesService.getMany(
                chatPublicId,
                user.id,
            );

            return reply.code(200).send({
                chatId: chatPublicId,
                messages: messages.map((message) => ({
                    id: message.publicId,
                    content: message.content,
                    authorId: message.author.publicId,
                    editedAt: message.editedAt?.getTime() ?? null,
                    createdAt: message.createdAt.getTime(),
                })),
                version,
                hasMore,
            });
        },
    );

    app.post(
        '/:chatId/messages',
        {
            schema: {
                tags: ['messages'],
                response: {
                    201: messageResponseSchema,
                },
                params: chatIdParamsSchema,
                body: createMessageRequestSchema,
            },
        },
        async (request, reply) => {
            await app.authenticate(request);

            const user = request.user!;

            const { chatId: chatPublicId } = request.params;

            const data = createMessageRequestSchema.parse(request.body);

            const message = await messagesService.create(chatPublicId, user.id, data.content);

            return reply.code(201).send({
                chatId: chatPublicId,
                message: {
                    id: message.publicId,
                    content: message.content,
                    authorId: message.author.publicId,
                    editedAt: message.editedAt?.getTime() ?? null,
                    createdAt: message.createdAt.getTime(),
                },
            });
        },
    );

    done();
};
