import { chatsApi } from '../api/chats.api';
import { Chat, db } from '../db';

export const chatsService = {
    async getMany(): Promise<Chat[]> {
        return db.chats.toArray();
    },

    async sync(): Promise<void> {
        const { chats } = await chatsApi.getMany();

        await db.chats.bulkPut(chats);
    },

    async addMember(chatId: number, userId: number): Promise<void> {
        await chatsApi.addMember(chatId, userId);
    },
};
