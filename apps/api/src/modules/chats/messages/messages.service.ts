import { createChatsService } from '#modules/chats/chats.service.js';
import type { PrismaClient } from '#prisma/client.js';

import type { MessageWithAuthor } from './messages.types.js';

export function createMessagesService(prisma: PrismaClient) {
    const chatsService = createChatsService(prisma);

    return {
        async getMany(
            chatPublicId: number,
            userId: string,
        ): Promise<{
            messages: MessageWithAuthor[];
            hasMore: boolean;
            version: number;
        }> {
            const chat = await chatsService.getByPublicId(chatPublicId, userId);

            const messages = await prisma.message.findMany({
                where: {
                    chatId: chat.id,
                },
                include: {
                    author: {
                        select: {
                            publicId: true,
                        },
                    },
                },
                orderBy: {
                    createdAt: 'desc',
                },
            });

            return {
                messages,
                hasMore: false, // TODO
                version: Number(chat.version), // Не должно в нормальных условиях быть больше Number.MAX_SAFE_INTEGER
            };
        },

        async create(
            chatPublicId: number,
            userId: string,
            content: string,
        ): Promise<MessageWithAuthor> {
            const chat = await chatsService.getByPublicId(chatPublicId, userId);

            const message = await prisma.message.create({
                data: {
                    content,
                    chatId: chat.id,
                    authorId: userId,
                },
                include: {
                    author: {
                        select: {
                            publicId: true,
                        },
                    },
                },
            });

            return message;
        },
    };
}
