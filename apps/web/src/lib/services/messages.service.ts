import { messagesApi } from '../api/messages.api';
import { db } from '../db';

export const messagesService = {
    async getMany(chatId: string): Promise<void> {
        const { messages } = await messagesApi.getMany(chatId);

        await db.messages.bulkPut(
            messages.map((message) => ({
                ...message,
                chatId: chatId,
                status: 'sent',
            })),
        );
        // TODO: Статус синхронизации
    },
};
