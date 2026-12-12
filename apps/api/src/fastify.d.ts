import type { SessionType } from '#modules/sessions/sessions.types.js';
import { ConnectionManager } from '#modules/realtime/realtime.connections.js';
import type { PrismaClient, User } from '#prisma/client.js';

import '@fastify/websocket';

declare module 'fastify' {
    interface FastifyInstance {
        prisma: PrismaClient;
        authenticate: (request: FastifyRequest) => Promise<void>;
        optionalAuthenticate: (request: FastifyRequest) => Promise<void>;
        connections: ConnectionManager;
    }

    interface FastifyRequest {
        user: User | null;
        sessionType: SessionType | null;
    }
}
