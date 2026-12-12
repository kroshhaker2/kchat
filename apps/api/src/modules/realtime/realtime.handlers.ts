import type { ClientPayloads } from '@site/shared';
import type { WebSocket } from 'ws';
import type { ConnectionManager } from './realtime.connections.js';

export async function handlePayload(
    connections: ConnectionManager,
    socket: WebSocket,
    connectionId: string,
    payload: ClientPayloads,
) {
    switch (payload.type) {
        case 'chat.subscribe': {
            const { chatIds } = payload.data;

            for (const chatId of chatIds) {
                connections.subscribe(connectionId, chatId);
            }

            break;
        }
    }
}
