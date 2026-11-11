import fp from 'fastify-plugin';
import type { FastifyPluginAsync } from 'fastify';

import { PrismaClient } from '../generated/prisma/client.js';
import { PrismaPg } from '@prisma/adapter-pg';

import { env } from '#config/env.js';

const plugin: FastifyPluginAsync = async (fastify) => {
    const adapter = new PrismaPg({
        connectionString: env.DATABASE_URL,
    });

    const prisma = new PrismaClient({ adapter });

    await prisma.$connect();

    fastify.decorate('prisma', prisma);

    fastify.addHook('onClose', async () => {
        await prisma.$disconnect();
    });
};

export const prismaPlugin = fp(plugin, {
    name: 'prisma',
});
