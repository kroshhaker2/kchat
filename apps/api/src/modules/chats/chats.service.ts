import { USERS_ERRORS } from '#modules/users/users.errors.js';
import type { Chat, PrismaClient } from '#prisma/client.js';
import { AppError } from '#shared/errors/app-error.js';
import { CHAT_ERRORS } from './chats.errors.js';

export function createChatsService(prisma: PrismaClient) {
    return {
        async getMany(userId: string): Promise<Chat[]> {
            const chats = await prisma.chat.findMany({
                where: {
                    OR: [
                        { ownerId: userId },
                        {
                            members: {
                                some: { id: userId },
                            },
                        },
                    ],
                },
            });

            return chats;
        },

        async getByPublicId(publicId: number, userId: string): Promise<Chat> {
            const chat = await prisma.chat.findFirst({
                where: {
                    publicId,
                    members: {
                        some: { id: userId },
                    },
                },
            });

            if (!chat) throw new AppError(CHAT_ERRORS.CHAT_NOT_FOUND);

            return chat;
        },

        async create(userId: string, title: string): Promise<Chat> {
            const chat = await prisma.chat.create({
                data: {
                    title,
                    owner: {
                        connect: { id: userId },
                    },
                    members: {
                        connect: { id: userId },
                    },
                },
            });

            return chat;
        },

        async addMember(
            chatPublicId: number,
            userPublicId: number,
            currentUserId: string,
        ): Promise<void> {
            const chat = await prisma.chat.findFirst({
                where: {
                    publicId: chatPublicId,
                    ownerId: currentUserId,
                },
                select: {
                    id: true,
                },
            });

            if (!chat) {
                throw new AppError(CHAT_ERRORS.CHAT_NOT_FOUND);
            }

            const user = await prisma.user.findUnique({
                where: {
                    publicId: userPublicId,
                },
                select: {
                    id: true,
                },
            });

            if (!user) {
                throw new AppError(USERS_ERRORS.USER_NOT_FOUND);
            }

            await prisma.chat.update({
                where: {
                    id: chat.id,
                },
                data: {
                    members: {
                        connect: {
                            id: user.id,
                        },
                    },
                },
            });
        },
    };
}
