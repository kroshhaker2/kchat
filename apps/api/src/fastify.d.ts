import type { PrismaClient } from '../generated/prisma/client.js';
import type { AuthenticatedUser } from './session.types.js';

declare module 'fastify' {
    interface FastifyInstance {
        prisma: PrismaClient;
    }
}
