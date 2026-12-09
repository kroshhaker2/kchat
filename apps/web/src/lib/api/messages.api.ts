import { messageResponseSchema, messagesResponseSchema } from '@site/shared';

const API_URL = 'http://localhost:3001';

export const messagesApi = {
    async getMany(chatId: string) {
        const response = await fetch(`${API_URL}/v1/chats/${chatId}/messages`, {
            credentials: 'include',
        });

        if (!response.ok) {
            const body = await response.json().catch(() => null);
            const message = body?.error?.message;

            throw new Error(typeof message === 'string' ? message : 'Не удалось выполнить запрос');
        }

        return messagesResponseSchema.parse(await response.json());
    },

    async create(chatId: string, content: string) {
        const response = await fetch(`${API_URL}/v1/chats/${chatId}/messages`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ content }),
            credentials: 'include',
        });

        if (!response.ok) {
            const body = await response.json().catch(() => null);
            const message = body?.error?.message;

            throw new Error(typeof message === 'string' ? message : 'Не удалось выполнить запрос');
        }

        return messageResponseSchema.parse(await response.json());
    },
};
