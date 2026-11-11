import Fastify from 'fastify';

import cookie from '@fastify/cookie';
import cors from '@fastify/cors';
import swagger from '@fastify/swagger';
import {
    jsonSchemaTransform,
    serializerCompiler,
    validatorCompiler,
} from 'fastify-type-provider-zod';

import { env } from '#config/env.js';
import { healthPlugin } from '#modules/health/health.plugin.js';

import { registerErrorHandler } from '#plugins/error-handler.js';
import { prismaPlugin } from '#plugins/prisma.js';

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
        },
        transform: jsonSchemaTransform,
    });

    await app.register(prismaPlugin);

    await app.register(healthPlugin, { prefix: '/v1/health' });

    return app;
}
