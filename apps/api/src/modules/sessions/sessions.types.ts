export type CreatedSession = {
    token: string;
    expiresAt: Date;
};

export type SessionType = 'cookie' | 'bearer';
