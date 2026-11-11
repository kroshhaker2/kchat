import type { FastifyPluginAsync } from 'fastify';

import { createHealthHandlers } from './health.handlers.js';
import { healthRoutes } from './health.routes.js';
import { createHealthService } from './health.service.js';

export const healthPlugin: FastifyPluginAsync = async (app) => {
    const service = createHealthService({ prisma: app.prisma });
    const handlers = createHealthHandlers({ service });

    await app.register(healthRoutes, { handlers });
};
