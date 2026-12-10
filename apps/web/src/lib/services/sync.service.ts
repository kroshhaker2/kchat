import { syncApi } from '../api/sync.api';
import { db, Message } from '../db';
import { chatsService } from './chats.service';

export const syncService = {
    async sync(chatId: string): Promise<void> {
        const chat = await db.chats.get(chatId);

        if (!chat) {
            return;
        }

        const { cachedVersion, knownVersion } = chat;

        if (knownVersion === null) chatsService.sync();

        if (cachedVersion === null) {

            return;
        };

        const sync = await syncApi.sync(chatId, cachedVersion);

        switch (sync.mode) {
            case 'snapshot':
                replaceCache(chatId, sync.messages, sync.version);
                break;

            case 'delta':
                await db.transaction('rw', [db.chats, db.messages], async () => {
                    await db.messages.bulkPut(
                        sync.upsert.messages.map((message) => ({
                            ...message,
                            chatId: chatId,
                            status: 'sent' as const,
                        })),
                    );

                    await db.messages.bulkDelete(sync.delete.messages);

                    await db.chats.update(chatId, {
                        cachedVersion: sync.version,
                    });
                });

                break;

            case 'noop':
                break;
        }
    },
};

async function replaceCache(
    chatId: string,
    messages: Omit<Message, 'status' | 'chatId'>[],
    version: number,
) {
    await db.transaction('rw', [db.chats, db.messages], async () => {
        await db.messages
            .where('chatId')
            .equals(chatId)
            .filter((message) => message.status === 'sent')
            .delete();

        await db.messages.bulkPut(
            messages.map((message) => ({
                ...message,
                chatId,
                status: 'sent' as const,
            })),
        );

        await db.chats.update(chatId, {
            cachedVersion: version,
        });
    });
}
