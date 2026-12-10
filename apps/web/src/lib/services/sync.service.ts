import { Sync } from '@site/shared';
import { syncApi } from '../api/sync.api';
import { db } from '../db';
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
            const sync = await syncApi.sync(chatId);

            if (sync.mode !== 'snapshot')
                throw new Error(`Expected snapshot, received ${sync.mode}`);

            replaceCache(chatId, sync);
            return;
        }

        const sync = await syncApi.sync(chatId, cachedVersion);

        switch (sync.mode) {
            case 'snapshot':
                replaceCache(chatId, sync);
                break;

            case 'delta':
                deltaCache(chatId, sync);
                break;

            case 'noop':
                break;
        }
    },
};

async function replaceCache(chatId: string, sync: Extract<Sync, { mode: 'snapshot' }>) {
    await db.transaction('rw', [db.chats, db.messages], async () => {
        await db.messages
            .where('chatId')
            .equals(chatId)
            .filter((message) => message.status === 'sent')
            .delete();

        await db.messages.bulkPut(
            sync.messages.map((message) => ({
                ...message,
                chatId,
                status: 'sent' as const,
            })),
        );

        await db.chats.update(chatId, {
            cachedVersion: sync.version,
        });
    });
}

async function deltaCache(chatId: string, sync: Extract<Sync, { mode: 'delta' }>) {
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
}
