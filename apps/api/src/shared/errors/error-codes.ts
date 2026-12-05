export const ERROR_CODES = {
    INTERNAL_SERVER_ERROR: 'INTERNAL_SERVER_ERROR',
    VALIDATION_ERROR: 'VALIDATION_ERROR',
} as const;

export const SHARED_ERRORS = {
    UNAUTHORIZED: {
        code: 'UNAUTHORIZED',
        statusCode: 401,
        message: 'Authentication required',
    },
    AMBIGUOUS_AUTHENTICATION: {
        code: 'AMBIGUOUS_AUTHENTICATION',
        statusCode: 400,
        message: 'Send either a Bearer token or a session cookie.',
    },
} as const;

export type SharedErrorCode = (typeof ERROR_CODES)[keyof typeof ERROR_CODES];
