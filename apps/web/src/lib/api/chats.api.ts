import { chatResponseSchema, chatsResponseSchema } from '@site/shared';

const API_URL = 'http://localhost:3001';

export const chatsApi = {
    async getMany() {
        const response = await fetch(`${API_URL}/v1/chats`, {
            credentials: 'include',
        });

        if (!response.ok) {
            const body = await response.json().catch(() => null);
            const message = body?.error?.message;

            throw new Error(typeof message === 'string' ? message : 'Не удалось выполнить запрос');
        }

        return chatsResponseSchema.parse(await response.json());
    },

    async create(title: string) {
        const response = await fetch(`${API_URL}/v1/chats`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ title }),
            credentials: 'include',
        });

        if (!response.ok) {
            const body = await response.json().catch(() => null);
            const message = body?.error?.message;

            throw new Error(typeof message === 'string' ? message : 'Не удалось выполнить запрос');
        }

        return chatResponseSchema.parse(await response.json());
    },

    async addMember(chatId: number, userId: number) {
        const response = await fetch(`${API_URL}/v1/chats/${chatId}/members`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ userId }),
            credentials: 'include',
        });

        if (!response.ok) {
            const body = await response.json().catch(() => null);
            const message = body?.error?.message;

            throw new Error(typeof message === 'string' ? message : 'Не удалось выполнить запрос');
        }
    },
};
