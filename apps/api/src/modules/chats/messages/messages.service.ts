import { createChatsService } from '#modules/chats/chats.service.js';
import type { Message, PrismaClient } from '#prisma/client.js';

export function createMessagesService(prisma: PrismaClient) {
    const chatsService = createChatsService(prisma);

    return {
        async getMany(
            chatId: string,
            userId: string,
        ): Promise<{
            messages: Message[];
            hasMore: boolean;
            version: number;
        }> {
            const chat = await chatsService.getById(chatId, userId);

            const messages = await prisma.message.findMany({
                where: {
                    chatId: chat.id,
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

        async create(chatId: string, userId: string, content: string): Promise<Message> {
            const chat = await chatsService.getById(chatId, userId);

            const message = await prisma.message.create({
                data: {
                    content,
                    chatId: chat.id,
                    authorId: userId,
                },
            });

            return message;
        },
    };
}
