import { syncQuerySchema, syncParamsSchema, syncResponseSchema } from '@site/shared';

const API_URL = 'http://localhost:3001';

export const syncApi = {
    async sync(chatId: string, sinceVersion: number | null) {
        const params = syncParamsSchema.parse({ chatId });

        const versionParam = sinceVersion?.toString();
        syncQuerySchema.parse({ sinceVersion: versionParam });

        const url = new URL(`/v1/chats/${params.chatId}/sync`, API_URL);

        if (versionParam !== undefined) {
            url.searchParams.set('sinceVersion', versionParam);
        }

        const response = await fetch(url, { credentials: 'include' });

        if (!response.ok) {
            const body = await response.json().catch(() => null);
            const message = body?.error?.message;

            throw new Error(typeof message === 'string' ? message : 'Не удалось выполнить запрос');
        }

        return syncResponseSchema.parse(await response.json());
    },
};
