import type { ServerEvent } from '@site/shared';
import type { WebSocket } from 'ws';
import type { Connection } from './realtime.types.js';
import { randomUUIDv7 } from 'crypto';

export class ConnectionManager {
    // connectionId -> Connection
    private readonly connections = new Map<string, Connection>();

    // userId -> connectionIds
    private readonly userConnections = new Map<string, Set<string>>();

    // chatId -> connectionIds
    private readonly chatSubscribers = new Map<string, Set<string>>();

    add(userId: string, socket: WebSocket): Connection {
        let connectionIds = this.userConnections.get(userId);

        if (!connectionIds) {
            connectionIds = new Set<string>();
        }

        const connection: Connection = {
            id: randomUUIDv7(),
            userId,
            connectedAt: Date.now(),
            socket,
            isAlive: true,
            subscribedChats: new Set<string>(),
        };

        this.connections.set(connection.id, connection);

        connectionIds.add(connection.id);
        this.userConnections.set(userId, connectionIds);

        return connection;
    }

    remove(connectionId: string): void {
        const connection = this.connections.get(connectionId);

        if (!connection) return;

        for (const chatId of connection.subscribedChats) {
            this.unsubscribe(connectionId, chatId);
        }

        const connectionIds = this.userConnections.get(connection.userId);

        if (connectionIds) {
            connectionIds.delete(connectionId);

            if (connectionIds.size === 0) {
                this.userConnections.delete(connection.userId);
            }
        }

        this.connections.delete(connectionId);
    }

    subscribe(connectionId: string, chatId: string): void {
        const connection = this.connections.get(connectionId);

        if (!connection) return;

        connection.subscribedChats.add(chatId);

        this.connections.set(connectionId, connection);

        let chatSubscribers = this.chatSubscribers.get(chatId);

        if (!chatSubscribers) chatSubscribers = new Set();

        chatSubscribers.add(connectionId);

        this.chatSubscribers.set(chatId, chatSubscribers);
    }

    unsubscribe(connectionId: string, chatId: string): void {
        const subscribers = this.chatSubscribers.get(chatId);

        if (subscribers) {
            subscribers.delete(connectionId);

            if (subscribers.size === 0) {
                this.chatSubscribers.delete(chatId);
            }
        }

        this.connections.get(connectionId)?.subscribedChats.delete(chatId);
    }

    send(connectionId: string, payload: ServerEvent): void {
        const socket = this.connections.get(connectionId)?.socket;

        if (socket && socket.readyState === socket.OPEN) {
            socket.send(JSON.stringify(payload));
        }
    }

    sendToUser(userId: string, payload: ServerEvent): void {
        const connectionIds = this.userConnections.get(userId);

        if (!connectionIds) return;

        for (const connectionId of connectionIds) {
            this.send(connectionId, payload);
        }
    }

    sendToChat(chatId: string, payload: ServerEvent): void {
        const subscribers = this.chatSubscribers.get(chatId);

        if (!subscribers) return;

        for (const connectionId of subscribers) {
            this.send(connectionId, payload);
        }
    }
}
