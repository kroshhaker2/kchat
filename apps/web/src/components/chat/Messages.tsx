import { createEffect, createSignal, For, onCleanup } from 'solid-js';
import { liveQuery } from 'dexie';
import { db, Message } from '~/lib/db';
import { messagesService } from '~/lib/services/messages.service';

import styles from './Messages.module.css';

interface MessageProps {
    chatId: number;
}

export default function Messages(props: MessageProps) {
    const [messages, setMessages] = createSignal<Message[]>([]);

    createEffect(() => {
        const chatId = props.chatId;

        messagesService.sync(chatId);

        const subscription = liveQuery(() =>
            db.messages.where('chatId').equals(chatId).sortBy('createdAt'),
        ).subscribe({
            next: setMessages,
            error: console.error,
        });

        onCleanup(() => subscription.unsubscribe());
    });

    return (
        <For each={messages()}>
            {(message) => (
                <div class={styles.message}>
                    {message.authorId}:{message.content}
                </div>
            )}
        </For>
    );
}
