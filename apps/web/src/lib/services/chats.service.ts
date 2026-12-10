import { chatsApi } from '../api/chats.api';
import { Chat, db } from '../db';

export const chatsService = {
    async getMany(): Promise<Chat[]> {
        return db.chats.toArray();
    },

    async sync(): Promise<void> {
        const response = await chatsApi.getMany();

        await db.transaction('rw', db.chats, async () => {
            const existing = await db.chats.bulkGet(response.chats.map((chat) => chat.id));

            const chats: Chat[] = [];

            for (let i = 0; i < response.chats.length; i++) {
                const { version, ...chat } = response.chats[i];
                const local = existing[i];

                if (local?.knownVersion && local.knownVersion > version) {
                    continue;
                }

                chats.push({
                    ...chat,
                    knownVersion: version,
                    cachedVersion: local?.cachedVersion ?? null,
                });
            }

            await db.chats.bulkPut(chats);
        });
    },

    async addMember(chatId: number, userId: number): Promise<void> {
        await chatsApi.addMember(chatId, userId);
    },
};
