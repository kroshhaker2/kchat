import { chatsApi } from '../api/chats.api';
import { db } from '../db';

export const chatsService = {
    async getMany() {
        return db.chats.toArray();
    },

    async sync() {
        const chats = await chatsApi.getMany();

        await db.chats.bulkPut(chats.chats);
    },
};
