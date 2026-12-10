import { createEffect, createSignal, For, onCleanup } from 'solid-js';
import { liveQuery } from 'dexie';
import { A } from '@solidjs/router';

import { Chat, db } from '~/lib/db';

import styles from './ChatList.module.css';
import Avatar from '../ui/Avatar';

export default function ChatList() {
    const [chats, setChats] = createSignal<Chat[]>([]);

    createEffect(() => {
        const subscription = liveQuery(() =>
            db.chats.orderBy('lastActivityAt').reverse().toArray(),
        ).subscribe({
            next: setChats,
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
                        <Avatar />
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
