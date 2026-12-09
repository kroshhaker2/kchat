import { meResponseSchema } from '@site/shared';

const API_URL = 'http://localhost:3001';

const sessionType = 'cookie';

export const auth = {
    async login(username: string, password: string) {
        const response = await fetch(`${API_URL}/v1/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, password, sessionType }),
            credentials: 'include',
        });

        if (!response.ok) {
            const body = await response.json().catch(() => null);
            const message = body?.error?.message;

            throw new Error(typeof message === 'string' ? message : 'Не удалось выполнить запрос');
        }
    },

    async register(username: string, nickname: string, password: string) {
        const response = await fetch(`${API_URL}/v1/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, nickname, password, sessionType }),
            credentials: 'include',
        });

        if (!response.ok) {
            const body = await response.json().catch(() => null);
            const message = body?.error?.message;

            throw new Error(typeof message === 'string' ? message : 'Не удалось выполнить запрос');
        }
    },

    async logout() {
        await fetch(`${API_URL}/api/auth/logout`, {
            method: 'POST',
            credentials: 'include',
        });
    },

    async me() {
        const response = await fetch(`${API_URL}/v1/auth/me`, {
            credentials: 'include',
        });

        if (!response.ok) {
            return null;
        }

        return meResponseSchema.parse(await response.json());
    },
};
