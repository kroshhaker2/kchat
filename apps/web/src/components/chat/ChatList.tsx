import { createEffect, createSignal, For, onCleanup } from 'solid-js';
import './ChatList.module.css';
import { liveQuery } from 'dexie';
import { Chat, db } from '~/lib/db';
import { A } from '@solidjs/router';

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
        <For each={chats()}>
            {(chat) => (
                <div>
                    <A href={`/chat/${chat.id}`}>{chat.title}</A>
                </div>
            )}
        </For>
    );
}
