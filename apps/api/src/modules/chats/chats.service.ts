import type { PrismaClient } from '#prisma/client.js';
import type { Chat } from './chats.types.js';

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
                select: {
                    publicId: true,
                    title: true,
                    lastMessageAt: true,
                },
            });

            return chats.map((chat) => ({
                id: chat.publicId,
                title: chat.title,
                lastMessageAt: chat.lastMessageAt?.getTime() ?? null,
            }));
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
                select: {
                    publicId: true,
                    title: true,
                    lastMessageAt: true,
                },
            });

            return {
                id: chat.publicId,
                title: chat.title,
                lastMessageAt: chat.lastMessageAt?.getTime() ?? null,
            };
        },
    };
}
