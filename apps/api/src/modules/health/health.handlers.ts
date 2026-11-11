import type { HealthHandlers, HealthService } from './health.types.js';

interface HealthHandlerDependencies {
    service: HealthService;
}

export function createHealthHandlers({
    service,
}: HealthHandlerDependencies): HealthHandlers {
    return {
        liveness() {
            return service.getLiveness();
        },

        async readiness(_request, reply) {
            const result = await service.getReadiness();

            reply.status(result.status === 'ready' ? 200 : 503);

            return result;
        },
    };
}
