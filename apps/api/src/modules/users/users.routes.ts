import type { FastifyPluginCallbackZod } from 'fastify-type-provider-zod';
import {
    searchUserQuerySchema,
    userIdParamsSchema,
    userResponseSchema,
    usersResponseSchema,
} from './users.schemas.js';
import { createUsersService } from './users.service.js';

export const usersRoutes: FastifyPluginCallbackZod = (app, _options, done) => {
    const usersService = createUsersService(app.prisma);

    app.get(
        '/:userId',
        {
            schema: {
                tags: ['users'],
                response: {
                    200: userResponseSchema,
                },
                params: userIdParamsSchema,
            },
        },
        async (request, reply) => {
            const { userId: userPublicId } = request.params;

            const user = await usersService.getByPublicId(userPublicId);

            return reply.code(200).send({
                user: {
                    id: user.publicId,
                    username: user.username,
                    nickname: user.nickname,
                    avatarUrl: null,
                },
            });
        },
    );

    app.get(
        '/',
        {
            schema: {
                tags: ['users'],
                response: {
                    200: usersResponseSchema,
                },
                querystring: searchUserQuerySchema,
            },
        },
        async (request, reply) => {
            const { search } = request.query;

            const users = await usersService.search(search);

            return reply.code(200).send({
                users: users.map((user) => ({
                    id: user.publicId,
                    username: user.username,
                    nickname: user.nickname,
                    avatarUrl: null,
                })),
            });
        },
    );

    done();
};
