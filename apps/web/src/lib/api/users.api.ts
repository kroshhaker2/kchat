import { userResponseSchema, usersResponseSchema } from '@site/shared';

const API_URL = 'http://localhost:3001';

export const usersApi = {
    async getById(userId: string) {
        const response = await fetch(`${API_URL}/v1/users/${userId}`);

        if (!response.ok) {
            const body = await response.json().catch(() => null);
            const message = body?.error?.message;

            throw new Error(typeof message === 'string' ? message : 'Не удалось выполнить запрос');
        }

        return userResponseSchema.parse(await response.json());
    },

    async search(query: string) {
        const params = new URLSearchParams({
            search: query,
        });

        const response = await fetch(`${API_URL}/v1/users?${params}`);

        if (!response.ok) {
            const body = await response.json().catch(() => null);
            const message = body?.error?.message;

            throw new Error(typeof message === 'string' ? message : 'Не удалось выполнить запрос');
        }

        return usersResponseSchema.parse(await response.json());
    },
};
