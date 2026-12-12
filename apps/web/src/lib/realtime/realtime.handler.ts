import { EventPayloads, ServerEvent } from '@site/shared';
import { db } from '../db';
import { syncService } from '../services/sync.service';

export async function handleEvent(event: ServerEvent) {
    switch (event.type) {
        case 'message.created':
            await handleMessageCreated(event.data);
            break;

        // case 'chat.updated':
        //     await handleChatUpdated(event.data);
        //     break;
    }
}

async function handleMessageCreated(event: EventPayloads['message.created']) {
    const needsSync = await db.transaction('rw', db.chats, db.messages, async () => {
        const chat = await db.chats.get(event.chatId);

        if (!chat) return false;

        const { cachedVersion, knownVersion } = chat;

        if (cachedVersion !== null && event.version <= cachedVersion) {
            return false;
        }

        await db.chats.update(event.chatId, {
            knownVersion: Math.max(knownVersion ?? 0, event.version),
        });

        if (cachedVersion !== null && event.version !== cachedVersion + 1) {
            return true;
        }

        await db.messages.put({
            ...event,
            id: event.messageId,
            status: 'sent',
        });

        if (cachedVersion !== null) {
            await db.chats.update(event.chatId, {
                cachedVersion: event.version,
            });
        }

        return false;
    });

    if (needsSync) {
        await syncService.sync(event.chatId);
    }
}
