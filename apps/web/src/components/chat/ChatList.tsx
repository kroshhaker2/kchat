import { createEffect, createSignal, For, onCleanup } from 'solid-js';
import { liveQuery } from 'dexie';
import { A } from '@solidjs/router';

import { Chat, db } from '~/lib/db';

import styles from './ChatList.module.css';

export default function ChatList() {
    const [chats, setChats] = createSignal<Chat[]>([]);

    createEffect(() => {
        const subscription = liveQuery(() => db.chats.toArray()).subscribe({
            next: (chats) => {
                setChats(chats.sort((a, b) => (b.lastMessageAt ?? 0) - (a.lastMessageAt ?? 0)));
            },
            error: console.error,
        });

        onCleanup(() => subscription.unsubscribe());
    });

    return (
        <div class={styles.list}>
            <For each={chats()}>
                {(chat) => (
                    <A
                        href={`/chat/${chat.id}`}
                        class={styles.item}
                        activeClass={styles.active}
                        end
                    >
                        <img
                            class={styles.avatar}
                            src="https://i.pinimg.com/1200x/b7/46/f2/b746f2fd5b61e160d5dfa13d0656e2d5.jpg"
                            alt="Avatar"
                        />
                        <div class={styles.content}>
                            <span class={styles.title}>{chat.title}</span>
                            <span class={styles.last}>Привет !!</span>
                        </div>
                    </A>
                )}
            </For>
        </div>
    );
}
