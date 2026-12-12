import type { WebSocket } from 'ws';

export interface Connection {
    id: string;
    userId: string;
    socket: WebSocket;

    subscribedChats: Set<string>;

    connectedAt: number;
    isAlive: boolean;
}
