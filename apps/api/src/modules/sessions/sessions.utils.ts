import type { FastifyRequest } from 'fastify';
import crypto from 'node:crypto';
import type { SessionType } from './sessions.types.js';
import { AppError } from '#shared/errors/app-error.js';
import { SHARED_ERRORS } from '#shared/errors/error-codes.js';

export function generateToken(size: number = 32): string {
    return crypto.randomBytes(size).toString('base64url');
}

export function hashToken(token: string): string {
    return crypto.createHash('sha256').update(token).digest('hex');
}

export function getSessionToken(
    request: FastifyRequest,
): { token: string; type: SessionType } | null {
    const authorization = request.headers.authorization;
    const cookieToken = request.cookies.session;

    if (authorization !== undefined && cookieToken !== undefined) {
        throw new AppError(SHARED_ERRORS.AMBIGUOUS_AUTHENTICATION);
    }

    let token: string | undefined;
    let type: SessionType;

    if (authorization === undefined) {
        token = cookieToken;
        type = 'cookie';
    } else {
        token = authorization.match(/^Bearer +(\S+)$/i)?.[1];
        type = 'bearer';
    }

    if (!token) {
        return null;
    }

    return { token, type };
}
