import type { Sync } from '@site/shared';
import type { PrismaClient } from '#prisma/client.js';
import { createChatsService } from '../chats.service.js';
import { EntitiesIds } from './sync.types.js';

const MAX_DELTA = 100;

export function createSyncService(prisma: PrismaClient) {
    const chatsService = createChatsService(prisma);

    return {
        async sync(chatId: string, userId: string, clientVersion?: number): Promise<Sync> {
            const chat = await chatsService.getById(chatId, userId);

            const version = Number(chat.version);

            if (clientVersion === version)
                return {
                    mode: 'noop',
                    version,
                };

            if (clientVersion === undefined || version - clientVersion > MAX_DELTA) {
                const messages = await prisma.message.findMany({
                    where: {
                        chatId: chat.id,
                    },
                    orderBy: {
                        createdAt: 'desc',
                    },
                    take: 20, // TODO
                });

                return {
                    mode: 'snapshot',
                    messages: messages.map((message) => ({
                        id: message.id,
                        content: message.content,
                        authorId: message.authorId,
                        editedAt: message.editedAt?.getTime() ?? null,
                        createdAt: message.createdAt.getTime(),
                    })),
                    hasMore: false, // TODO
                    version,
                };
            }

            const changes = await prisma.chatChange.findMany({
                where: {
                    chatId: chat.id,
                    version: {
                        gt: BigInt(clientVersion),
                        lte: chat.version,
                    },
                },
                orderBy: {
                    version: 'asc',
                },
                take: MAX_DELTA + 1,
            });

            const upsertIds = EntitiesIds.create();
            const deleteIds = EntitiesIds.create();

            for (const change of changes.values()) {
                if (change.operation === 'UPSERT') {
                    if (change.entityType === 'MESSAGE') {
                        upsertIds.messages.push(change.entityId);
                    }
                } else {
                    if (change.entityType === 'MESSAGE') {
                        deleteIds.messages.push(change.entityId);
                    }
                }
            }

            console.log(chat.id);
            console.log(upsertIds.messages);

            const messages = await prisma.message.findMany({
                where: {
                    chatId: chat.id,
                    id: {
                        in: upsertIds.messages,
                    },
                },
            });

            return {
                mode: 'delta',
                upsert: {
                    messages: messages.map((message) => ({
                        ...message,
                        editedAt: message.editedAt?.getTime() ?? null,
                        createdAt: message.createdAt.getTime(),
                    })),
                },
                delete: deleteIds,
                version,
            };
        },
    };
}
