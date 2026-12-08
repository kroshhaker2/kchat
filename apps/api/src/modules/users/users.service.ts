import type { PrismaClient, User } from '#prisma/client.js';
import { AppError } from '#shared/errors/app-error.js';
import { USERS_ERRORS } from './users.errors.js';

export function createUsersService(prisma: PrismaClient) {
    return {
        async getByPublicId(userPublicId: number): Promise<User> {
            const user = await prisma.user.findFirst({
                where: {
                    publicId: userPublicId,
                },
            });

            if (!user) throw new AppError(USERS_ERRORS.USER_NOT_FOUND);

            return user;
        },
        async search(query: string): Promise<User[]> {
            const users = await prisma.user.findMany({
                where: {
                    // TODO: Сделать исключение для того кто ищет
                    username: {
                        contains: query,
                        mode: 'insensitive',
                    },
                },
                orderBy: {
                    username: 'asc',
                },
                take: 15,
            });

            return users;
        },
    };
}
