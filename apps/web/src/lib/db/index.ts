import Dexie, { type EntityTable } from 'dexie';

export interface Chat {
    id: string;
    title: string;
    lastMessageAt: number;
}

export interface Message {
    id: string;
    chatId: string;
    authorId: string;
    content: string;
    createdAt: number;
    status: 'pending' | 'sent' | 'failed';
}

class ChatDatabase extends Dexie {
    chats!: EntityTable<Chat, 'id'>;
    messages!: EntityTable<Message, 'id'>;

    constructor() {
        super('ChatDatabase');

        this.version(1).stores({
            chats: 'id, lastMessageAt',
            messages: 'id, chatId, authorId, createdAt, [chatId+createdAt]',
        });
    }
}

export const db = new ChatDatabase();
