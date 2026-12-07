import Dexie, { type EntityTable } from 'dexie';

export interface Chat {
    id: number;
    title: string;
    lastMessageAt: number;
}

export interface Message {
    id: number;
    chatId: number;
    authorId: number;
    content: string;
    createdAt: number;
    status: 'pending' | 'sent' | 'failed';
}

export interface User {
    id: number;
    nickname: string;
    username: string;
    avatarUrl: string;
}

class ChatDatabase extends Dexie {
    chats!: EntityTable<Chat, 'id'>;
    messages!: EntityTable<Message, 'id'>;
    users!: EntityTable<User, 'id'>;

    constructor() {
        super('ChatDatabase');

        this.version(2).stores({
            chats: 'id, lastMessageAt',
            messages: 'id, chatId, authorId, createdAt, [chatId+createdAt]',
            users: 'id',
        });
    }
}

export const db = new ChatDatabase();
