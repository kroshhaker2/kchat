import { createEffect, createSignal, For, onCleanup } from 'solid-js';
import './Messages.module.css';
import { liveQuery } from 'dexie';
import { db, Message } from '~/lib/db';

interface MessageProps {
    chatId: number;
}

export default function Messages(props: MessageProps) {
    const [messages, setMessages] = createSignal<Message[]>([]);

    createEffect(() => {
        const chatId = props.chatId;

        const subscription = liveQuery(() =>
            db.messages.where('chatId').equals(chatId).sortBy('createdAt'),
        ).subscribe({
            next: setMessages,
            error: console.error,
        });

        onCleanup(() => subscription.unsubscribe());
    });

    return <For each={messages()}>{(message) => <div>{message.content}</div>}</For>;
}
