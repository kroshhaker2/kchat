import { createEffect, createResource, createSignal, For, onCleanup } from 'solid-js';
import { liveQuery } from 'dexie';
import { db, Message } from '~/lib/db';
import { messagesService } from '~/lib/services/messages.service';

import styles from './Messages.module.css';

import { usersService } from '~/lib/services/users.service';
import { formatTime } from '~/lib/utils/format';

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

    return <For each={messages()}>{(message) => <MessageItem message={message} />}</For>;
}

interface MessageItemProps {
    message: Message;
}

function MessageItem(props: MessageItemProps) {
    const [author] = createResource(
        () => props.message.authorId,
        (authorId) => usersService.getById(authorId),
    );

    return (
        <div class={styles.message}>
            <img
                class={styles.avatar}
                src="https://i.pinimg.com/1200x/b7/46/f2/b746f2fd5b61e160d5dfa13d0656e2d5.jpg"
                alt="Avatar"
            />

            <div class={styles.bubble}>
                <span class={styles.author}>{author()?.nickname ?? '...'}</span>

                <div class={styles.content}>
                    {props.message.content}
                    <time class={styles.time}>{formatTime(props.message.createdAt)}</time>
                </div>
            </div>
        </div>
    );
}
