import { messagesApi } from '../api/messages.api';
import { db } from '../db';

export const messagesService = {
    async sync(chatId: number) {
        const { messages } = await messagesApi.getMany(chatId);

        await db.messages.bulkPut(
            messages.map((message) => ({
                ...message,
                chatId: chatId,
            })),
        );
    },
};
