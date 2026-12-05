import { createSessionsService } from '#modules/sessions/sessions.service.js';
import type { PrismaClient } from '#prisma/client.js';
import { AppError } from '#shared/errors/app-error.js';
import { AUTH_ERRORS } from './auth.errors.js';
import type { AuthResult } from './auth.types.js';
import { hashPassword, verifyPassword } from './auth.utils.js';

export function createAuthService(prisma: PrismaClient) {
    const sessionService = createSessionsService(prisma);

    return {
        async login(data: { username: string; password: string }): Promise<AuthResult> {
            const user = await prisma.user.findFirst({
                where: {
                    username: data.username,
                },
            });

            if (!user) {
                throw new AppError(AUTH_ERRORS.INVALID_CREDENTIALS);
            }

            const valid = await verifyPassword(data.password, user.passwordHash);

            if (!valid) {
                throw new AppError(AUTH_ERRORS.INVALID_CREDENTIALS);
            }

            return sessionService.create(user.id);
        },

        async register(data: {
            username: string;
            nickname: string;
            password: string;
        }): Promise<AuthResult> {
            const passwordHash = await hashPassword(data.password);

            const user = await prisma.user.findFirst({
                where: { username: data.username },
            });

            if (user) {
                throw new AppError(AUTH_ERRORS.USERNAME_ALREADY_EXISTS);
            }

            const result = await prisma.$transaction(async (tx) => {
                const txSessionService = createSessionsService(tx);

                const user = await tx.user.create({
                    data: {
                        username: data.username,
                        nickname: data.nickname,
                        passwordHash,
                    },
                });

                const session = await txSessionService.create(user.id);

                return {
                    user,
                    session,
                };
            });

            return result.session;
        },

        async logout(token: string): Promise<void> {
            return sessionService.delete(token);
        }
    };
}
