import type { FastifyInstance } from 'fastify';

import { AppError } from '#shared/errors/app-error.js';
import { ERROR_CODES } from '#shared/errors/error-codes.js';

function isValidationError(error: unknown): error is { validation: unknown } {
    return typeof error === 'object' && error !== null && 'validation' in error;
}

export function registerErrorHandler(app: FastifyInstance) {
    app.setErrorHandler((error, request, reply) => {
        if (error instanceof AppError) {
            return reply.status(error.statusCode).send({
                error: {
                    code: error.code,
                    message: error.message,
                },
            });
        }

        if (isValidationError(error)) {
            return reply.status(400).send({
                error: {
                    code: ERROR_CODES.VALIDATION_ERROR,
                    message: 'Request validation failed',
                },
            });
        }

        request.log.error({ err: error }, 'unhandled request error');

        return reply.status(500).send({
            error: {
                code: ERROR_CODES.INTERNAL_SERVER_ERROR,
                message: 'Internal server error',
            },
        });
    });
}
