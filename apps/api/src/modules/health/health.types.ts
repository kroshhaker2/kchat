import type { FastifyReply, FastifyRequest } from 'fastify';
import type { z } from 'zod';

import type {
    livenessResponseSchema,
    readinessResponseSchema,
} from './health.schemas.js';

export type LivenessResponse = z.infer<typeof livenessResponseSchema>;
export type ReadinessResponse = z.infer<typeof readinessResponseSchema>;

type HealthHandler<TResponse> = (
    request: FastifyRequest,
    reply: FastifyReply,
) => TResponse | Promise<TResponse>;

export interface HealthHandlers {
    liveness: HealthHandler<LivenessResponse>;
    readiness: HealthHandler<ReadinessResponse>;
}

export interface HealthRepository {
    checkDatabase(): Promise<void>;
}

export interface HealthService {
    getLiveness(): LivenessResponse;
    getReadiness(): Promise<ReadinessResponse>;
}
