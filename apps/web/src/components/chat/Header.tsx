import { Search, EllipsisVertical } from 'lucide-solid';
import { createEffect, createSignal, onCleanup } from 'solid-js';
import { liveQuery } from 'dexie';

import Avatar from '../ui/Avatar';
import { Chat, db } from '~/lib/db';

import styles from './Header.module.css';

interface HeaderProps {
    chatId: string;
}

export default function Header(props: HeaderProps) {
    const [chat, setChat] = createSignal<Chat>();

    createEffect(() => {
        const chatId = props.chatId;

        const subscription = liveQuery(() => db.chats.get(chatId)).subscribe({
            next: setChat,
            error: console.error,
        });

        onCleanup(() => subscription.unsubscribe());
    });

    return (
        <header class={styles.header}>
            <Avatar />

            <div class={styles.info}>
                <span class={styles.title}>{chat()?.title}</span>
                <span class={styles.status}>В сети</span>
            </div>

            <div class={styles.actions}>
                <button class={styles.action} aria-label="Поиск">
                    <Search size={20} />
                </button>

                <button class={styles.action} aria-label="Меню">
                    <EllipsisVertical size={20} />
                </button>
            </div>
        </header>
    );
}
