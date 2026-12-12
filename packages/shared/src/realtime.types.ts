import type { z } from 'zod';
import type { clientPayloadSchema } from './realtime.schemas.js';

export interface EventPayloads {
    'message.created': {
        chatId: string;
        messageId: string;
        authorId: string;
        content: string;
        version: number;
        editedAt: number | null;
        createdAt: number;
    };

    'message.deleted': {
        chatId: string;
        messageId: string;
        version: number;
    };

    'chat.updated': {
        chatId: string;
        version: number;
    };

    'user.updated': {
        userId: string;
        username: string;
        version: number;
    };
}

export type EventType = keyof EventPayloads;

export type ServerEvent = {
    [K in EventType]: {
        type: K;
        data: EventPayloads[K];
    };
}[EventType];

export type ClientPayloads = z.infer<typeof clientPayloadSchema>;

export type ClientEventType = ClientPayloads['type'];

export type ClientEventData<K extends ClientEventType> = Extract<
    ClientPayloads,
    { type: K }
>['data'];
