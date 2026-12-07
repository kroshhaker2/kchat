import { createEffect, createResource, createSignal, For, onCleanup } from 'solid-js';
import { liveQuery } from 'dexie';
import { db, Message } from '~/lib/db';
import { messagesService } from '~/lib/services/messages.service';
import { usersService } from '~/lib/services/users.service';
import { formatTime } from '~/lib/utils/format';
import Avatar from '../ui/Avatar';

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
            <Avatar size={2.25} />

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
