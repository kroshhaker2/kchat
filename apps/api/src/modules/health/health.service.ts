import type { PrismaClient } from '../../generated/prisma/client.js';
import type { HealthRepository, HealthService } from './health.types.js';

interface HealthServiceDependencies {
    prisma: PrismaClient;
}

export function createHealthService({ prisma }: HealthServiceDependencies): HealthService {
    return {
        getLiveness() {
            return { status: 'ok' };
        },

        async getReadiness() {
            try {
                await prisma.$queryRaw`SELECT 1`;

                return {
                    status: 'ready',
                    checks: { database: 'up' },
                };
            } catch {
                return {
                    status: 'not_ready',
                    checks: { database: 'down' },
                };
            }
        },
    };
}
