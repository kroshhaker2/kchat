export const AUTH_ERRORS = {
    INVALID_CREDENTIALS: {
        code: 'INVALID_CREDENTIALS',
        statusCode: 401,
        message: 'Invalid username or password',
    },
    USERNAME_ALREADY_EXISTS: {
        code: 'INVALID_CREDENTIALS',
        statusCode: 409,
        message: 'Username is already registered',
    },
} as const;
