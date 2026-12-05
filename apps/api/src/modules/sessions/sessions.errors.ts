export const SESSION_ERRORS = {
    SESSION_EXPIRED: {
        code: 'SESSION_EXPIRED',
        statusCode: 401,
        message: 'Session has expired',
    },
    SESSION_NOT_FOUND: {
        code: 'SESSION_NOT_FOUND',
        statusCode: 401,
        message: 'Session not found',
    },
} as const;
