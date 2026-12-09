import type { FastifyPluginCallbackZod } from 'fastify-type-provider-zod';

import {
    authCookieResponseSchema,
    authTokenResponseSchema,
    loginRequestSchema,
    meResponseSchema,
    registerRequestSchema,
} from '@site/shared';
import { createAuthService } from './auth.service.js';
import { env } from '#config/env.js';
import { getSessionToken } from '#modules/sessions/sessions.utils.js';

export const authRoutes: FastifyPluginCallbackZod = (app, _options, done) => {
    const authService = createAuthService(app.prisma);

    app.post(
        '/login',
        {
            schema: {
                tags: ['auth'],
                response: {
                    200: authTokenResponseSchema,
                    204: authCookieResponseSchema,
                },
                body: loginRequestSchema,
            },
        },
        async (request, reply) => {
            const data = request.body;

            const session = await authService.login(data);

            if (data.sessionType === 'bearer') {
                return reply.code(200).send({
                    token: session.token,
                    expiresAt: session.expiresAt,
                });
            }

            reply.setCookie('session', session.token, {
                httpOnly: true,
                secure: env.NODE_ENV === 'production',
                sameSite: 'lax',
                path: '/',
                expires: new Date(session.expiresAt),
            });

            return reply.code(204).send(null);
        },
    );

    app.post(
        '/register',
        {
            schema: {
                tags: ['auth'],
                response: {
                    200: authTokenResponseSchema,
                    204: authCookieResponseSchema,
                },
                body: registerRequestSchema,
            },
        },
        async (request, reply) => {
            const data = request.body;

            const session = await authService.register(data);

            if (data.sessionType === 'bearer') {
                return reply.code(200).send({
                    token: session.token,
                    expiresAt: session.expiresAt,
                });
            }

            reply.setCookie('session', session.token, {
                httpOnly: true,
                secure: env.NODE_ENV === 'production',
                sameSite: 'lax',
                path: '/',
                expires: new Date(session.expiresAt),
            });

            return reply.code(204).send(null);
        },
    );

    app.post(
        '/logout',
        {
            schema: {
                tags: ['auth'],
            },
        },
        async (request, reply) => {
            const token = getSessionToken(request);

            if (token) {
                await authService.logout(token.token);
            }

            if (token?.type === 'cookie') {
                reply.clearCookie('session', {
                    httpOnly: true,
                    secure: env.NODE_ENV === 'production',
                    sameSite: 'lax',
                    path: '/',
                });
            }

            return reply.code(204).send();
        },
    );

    app.get(
        '/me',
        {
            schema: {
                tags: ['auth'],
                response: {
                    200: meResponseSchema,
                },
            },
        },
        async (request, reply) => {
            await app.authenticate(request);

            const user = request.user!;

            return reply.code(200).send({
                id: user.id,
                username: user.username,
                nickname: user.nickname,
            });
        },
    );

    done();
};
