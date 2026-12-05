import type { SessionType } from '#modules/sessions/sessions.types.js';
import type { PrismaClient, User } from '#prisma/client.js';

declare module 'fastify' {
    interface FastifyInstance {
        prisma: PrismaClient;
        authenticate: (request: FastifyRequest) => Promise<void>;
        optionalAuthenticate: (request: FastifyRequest) => Promise<void>;
    }

    interface FastifyRequest {
        user: User | null;
        sessionType: SessionType | null;
    }
}
