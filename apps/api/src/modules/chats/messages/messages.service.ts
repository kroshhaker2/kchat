import { createChatsService } from '#modules/chats/chats.service.js';
import type { ConnectionManager } from '#modules/realtime/realtime.connections.js';
import type { Message, PrismaClient } from '#prisma/client.js';

export function createMessagesService(prisma: PrismaClient, connections: ConnectionManager) {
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

            const message = await prisma.$transaction(async (tx) => {
                const { version } = await tx.chat.update({
                    where: { id: chat.id },
                    data: {
                        version: { increment: 1 },
                        lastActivityAt: new Date(Date.now()),
                    },
                    select: {
                        version: true,
                    },
                });

                const message = await tx.message.create({
                    data: {
                        content,
                        chatId: chat.id,
                        authorId: userId,
                    },
                });

                await tx.chatChange.create({
                    data: {
                        chatId: chat.id,
                        entityType: 'MESSAGE',
                        entityId: message.id,
                        operation: 'UPSERT',
                        version,
                    },
                });

                return message;
            });

            connections.sendToChat(chatId, {
                type: 'message.created',
                data: {
                    chatId,
                    messageId: message.id,
                    content: message.content,
                    authorId: message.authorId,
                    version: Number(chat.version) + 1,
                    editedAt: message.editedAt?.getTime() ?? null,
                    createdAt: message.createdAt.getTime(),
                },
            });

            return message;
        },
    };
}
