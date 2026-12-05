import { createSessionsService } from '#modules/sessions/sessions.service.js';
import { getSessionToken } from '#modules/sessions/sessions.utils.js';
import { AppError } from '#shared/errors/app-error.js';
import { SHARED_ERRORS } from '#shared/errors/error-codes.js';
import type { FastifyPluginAsync, FastifyRequest } from 'fastify';
import fp from 'fastify-plugin';

const plugin: FastifyPluginAsync = async (fastify) => {
    const sessions = createSessionsService(fastify.prisma);

    fastify.decorateRequest('user', null);
    fastify.decorateRequest('sessionType', null);

    fastify.decorate('authenticate', async (request: FastifyRequest) => {
        const token = getSessionToken(request);

        if (!token) throw new AppError(SHARED_ERRORS.UNAUTHORIZED);

        const user = await sessions.getUserBySession(token.token);

        request.user = user ?? null;
        request.sessionType = token.type;
    });

    fastify.decorate('optionalAuthenticate', async (request: FastifyRequest) => {
        const token = getSessionToken(request);

        if (!token) {
            request.user = null;
            request.sessionType = null;
            return;
        }

        try {
            request.user = await sessions.getUserBySession(token.token);
            request.sessionType = token.type;
        } catch (error) {
            if (error instanceof AppError && error.statusCode === 401) {
                request.user = null;
                request.sessionType = null;
                return;
            }

            throw error;
        }
    });
};

export const authenticationPlugin = fp(plugin, { name: 'authentication' });

export { getSessionToken };
