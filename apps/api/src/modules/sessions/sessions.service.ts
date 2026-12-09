import type { User } from '#prisma/client.js';
import { AppError } from '#shared/errors/app-error.js';
import { SHARED_ERRORS } from '#shared/errors/error-codes.js';
import type { PrismaDb } from '#shared/prisma/prisma.types.js';
import { SESSION_ERRORS } from './sessions.errors.js';
import type { CreatedSession } from './sessions.types.js';
import { generateToken, hashToken } from './sessions.utils.js';

export function createSessionsService(prisma: PrismaDb) {
    return {
        async create(userId: string): Promise<CreatedSession> {
            const token = generateToken();

            const tokenHash = hashToken(token);

            const expiresAt = Date.now() + 3600000 * 24 * 30;

            await prisma.session.create({
                data: {
                    tokenHash,
                    userId: userId,
                    expiresAt: new Date(expiresAt),
                },
            });

            return {
                token,
                expiresAt,
            };
        },

        async delete(token: string): Promise<void> {
            const tokenHash = hashToken(token);

            await prisma.session.deleteMany({ where: { tokenHash } });
        },

        async getUserBySession(token: string): Promise<User> {
            const tokenHash = hashToken(token);
            const now = new Date();

            const session = await prisma.session.findUnique({
                where: {
                    tokenHash,
                },
                include: {
                    user: true,
                },
            });

            if (!session) {
                throw new AppError(SESSION_ERRORS.SESSION_NOT_FOUND);
            }

            if (session.expiresAt <= now) {
                await prisma.session.delete({
                    where: {
                        id: session.id,
                    },
                });

                throw new AppError(SESSION_ERRORS.SESSION_EXPIRED);
            }

            if (session.user.deletedAt) {
                throw new AppError(SHARED_ERRORS.UNAUTHORIZED);
            }

            return session.user;
        },
    };
}
