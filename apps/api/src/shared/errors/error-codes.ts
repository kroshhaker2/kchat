export const ERROR_CODES = {
    INTERNAL_SERVER_ERROR: 'INTERNAL_SERVER_ERROR',
    VALIDATION_ERROR: 'VALIDATION_ERROR',
} as const;

export type SharedErrorCode = (typeof ERROR_CODES)[keyof typeof ERROR_CODES];
