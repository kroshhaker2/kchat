const API_URL = 'http://localhost:3001';

export const auth = {
    async login(username: string, password: string) {
        const response = await fetch(`${API_URL}/api/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, password }),
        });

        if (!response.ok) {
            throw new Error('Login failed');
        }

        return response.json();
    },

    async register(username: string, nickname: string, password: string) {
        const response = await fetch(`${API_URL}/api/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, nickname, password }),
        });

        if (!response.ok) {
            throw new Error('Register failed');
        }

        return response.json();
    },

    async logout() {
        await fetch(`${API_URL}/api/auth/me`, {
            method: 'POST',
        });
    },

    async me() {
        const response = await fetch(`${API_URL}/api/auth/me`);

        if (!response.ok) {
            return null;
        }

        return response.json();
    },
};
