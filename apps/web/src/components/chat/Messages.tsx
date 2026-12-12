import { Accessor, createEffect, createResource, createSignal, For, onCleanup } from 'solid-js';
import { liveQuery } from 'dexie';
import { db, Message } from '~/lib/db';
import { usersService } from '~/lib/services/users.service';
import { formatTime } from '~/lib/utils/format';
import Avatar from '../ui/Avatar';

import styles from './Messages.module.css';
import { syncService } from '~/lib/services/sync.service';

interface MessageProps {
    chatId: string;
    container: Accessor<HTMLDivElement | undefined>;
}

export default function Messages(props: MessageProps) {
    const [messages, setMessages] = createSignal<Message[]>([]);

    let isAtBottom = true;

    createEffect(() => {
        const el = props.container();
        if (!el) return;

        const handleScroll = () => {
            isAtBottom = el.scrollHeight - el.scrollTop - el.clientHeight <= 10;
        };

        el.addEventListener('scroll', handleScroll);

        onCleanup(() => {
            el.removeEventListener('scroll', handleScroll);
        });
    });

    createEffect(() => {
        const el = props.container();
        const lastMessageId = messages().at(-1)?.id;

        if (!el || !lastMessageId || !isAtBottom) return;

        const frame = requestAnimationFrame(() => {
            if (isAtBottom) {
                el.scrollTop = el.scrollHeight;
            }
        });

        onCleanup(() => cancelAnimationFrame(frame));
    });

    createEffect(() => {
        const chatId = props.chatId;

        syncService.sync(chatId);

        const subscription = liveQuery(() =>
            db.messages.where('chatId').equals(chatId).sortBy('createdAt'),
        ).subscribe({
            next: setMessages,
            error: console.error,
        });

        onCleanup(() => subscription.unsubscribe());
    });

    return (
        <div class={styles.messages}>
            <For each={messages()}>{(message) => <MessageItem message={message} />}</For>
        </div>
    );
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
