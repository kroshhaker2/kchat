export type CreatedSession = {
    token: string;
    expiresAt: number;
};

export type SessionType = 'cookie' | 'bearer';
