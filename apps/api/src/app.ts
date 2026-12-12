import Fastify from 'fastify';

import cookie from '@fastify/cookie';
import cors from '@fastify/cors';
import swagger from '@fastify/swagger';
import fastifySwaggerUi from '@fastify/swagger-ui';
import {
    jsonSchemaTransform,
    serializerCompiler,
    validatorCompiler,
} from 'fastify-type-provider-zod';

import { env } from '#config/env.js';

import { healthRoutes } from '#modules/health/health.routes.js';
import { authRoutes } from '#modules/auth/auth.routes.js';
import { chatsRoutes } from '#modules/chats/chats.routes.js';
import { usersRoutes } from '#modules/users/users.routes.js';
import { realtimeRoutes } from '#modules/realtime/realtime.routes.js';

import { registerErrorHandler } from '#plugins/error-handler.js';
import { prismaPlugin } from '#plugins/prisma.js';
import { authenticationPlugin } from '#plugins/authentication.js';
import { realtimePlugin } from '#plugins/realtime.js';

export async function buildApp() {
    const app = Fastify({
        logger:
            env.NODE_ENV !== 'production'
                ? {
                      transport: {
                          target: 'pino-pretty',
                          options: {
                              colorize: true,
                              translateTime: 'HH:MM:ss',
                              ignore: 'pid,hostname',
                              singleLine: true,
                          },
                      },
                  }
                : true,
    });

    app.setValidatorCompiler(validatorCompiler);
    app.setSerializerCompiler(serializerCompiler);
    registerErrorHandler(app);

    await app.register(cors, {
        origin: env.CORS_ORIGINS,
        credentials: true,
        methods: ['GET', 'HEAD', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    });

    await app.register(cookie);

    await app.register(swagger, {
        openapi: {
            info: {
                title: 'Fastify Auth API',
                version: '0.1.0',
            },
            components: {
                securitySchemes: {
                    sessionCookie: {
                        type: 'apiKey',
                        in: 'cookie',
                        name: 'session',
                    },
                    sessionBearer: {
                        type: 'http',
                        scheme: 'bearer',
                    },
                },
            },
        },
        transform: jsonSchemaTransform,
    });

    if (env.SWAGGER_UI_ENABLED) await app.register(fastifySwaggerUi, { routePrefix: '/docs' });

    await app.register(prismaPlugin);
    await app.register(authenticationPlugin);
    await app.register(realtimePlugin);

    await app.register(healthRoutes, { prefix: '/v1/health' });
    await app.register(authRoutes, { prefix: '/v1/auth' });
    await app.register(chatsRoutes, { prefix: '/v1/chats' });
    await app.register(usersRoutes, { prefix: '/v1/users' });
    await app.register(realtimeRoutes, { prefix: '/v1/ws' });

    return app;
}
