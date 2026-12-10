import Dexie, { type EntityTable } from 'dexie';

export interface Chat {
    id: string;
    title: string;
    lastActivityAt: number;
    cachedVersion: number | null;
    knownVersion: number | null;
}

export interface Message {
    id: string;
    chatId: string;
    authorId: string;
    content: string;
    createdAt: number;
    editedAt: number | null;
    status: 'pending' | 'sent' | 'failed';
}

export interface User {
    id: string;
    nickname: string;
    username: string;
    avatarUrl: string | null;
}

class ChatDatabase extends Dexie {
    chats!: EntityTable<Chat, 'id'>;
    messages!: EntityTable<Message, 'id'>;
    users!: EntityTable<User, 'id'>;

    constructor() {
        super('ChatDatabase');

        this.version(3).stores({
            chats: 'id, lastActivityAt',
            messages: 'id, chatId, authorId, createdAt, [chatId+createdAt]',
            users: 'id',
        });
    }
}

export const db = new ChatDatabase();
