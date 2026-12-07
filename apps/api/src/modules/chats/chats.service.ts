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
    };
}
