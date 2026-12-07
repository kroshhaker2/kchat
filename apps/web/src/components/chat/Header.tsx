import { Search, EllipsisVertical } from 'lucide-solid';
import { createEffect, createSignal, onCleanup } from 'solid-js';

import { Chat, db } from '~/lib/db';

import styles from './Header.module.css';
import { liveQuery } from 'dexie';

interface HeaderProps {
    chatId: number;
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
            <img
                class={styles.avatar}
                src="https://i.pinimg.com/1200x/b7/46/f2/b746f2fd5b61e160d5dfa13d0656e2d5.jpg"
                alt="Avatar"
            />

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
