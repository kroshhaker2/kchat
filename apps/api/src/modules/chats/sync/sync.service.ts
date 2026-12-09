import type { PrismaClient } from '#prisma/client.js';
import { createChatsService } from '../chats.service.js';
import { Entities, EntitiesIds, type Sync } from './sync.types.js';

const MAX_DELTA = 100;

export function createSyncService(prisma: PrismaClient) {
    const chatsService = createChatsService(prisma);

    return {
        async sync(chatPublicId: number, userId: string, clientVersion: number): Promise<Sync> {
            const chat = await chatsService.getByPublicId(chatPublicId, userId);

            const version = Number(chat.version);

            if (clientVersion === version)
                return {
                    mode: 'noop',
                    version,
                };

            const delta = version - clientVersion;

            if (delta > MAX_DELTA) {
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
                    take: 20, // TODO
                });

                return {
                    mode: 'snapshot',
                    messages: messages.map((message) => ({
                        id: message.publicId,
                        content: message.content,
                        authorId: message.author.publicId,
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

                    }
                } else {
                    if (change.entityType === 'MESSAGE') {
                        deleteIds.messages.push(change.chatId);
                    }
                }
            }



            return {
                mode: 'delta',
                upsert: {
                    messages: ,
                },
                delete: deleteIds,
                version,
            };
        },
    };
}
