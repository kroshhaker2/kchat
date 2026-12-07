import { RouteSectionProps } from '@solidjs/router';

import styles from './chat.module.css';
import ChatList from '~/components/chat/ChatList';

import { chatsApi } from '~/lib/api/chats.api';
import { createEffect } from 'solid-js';
import { chatsService } from '~/lib/services/chats.service';

export default function ChatLayout(props: RouteSectionProps) {
    async function createChat() {
        chatsApi.create('New chat');
    }

    createEffect(() => {
        chatsService.sync().catch(console.error);
    });

    return (
        <div class={styles.layout}>
            <div class={styles.sideBar}>
                <button class={styles.createChat} onClick={createChat}>
                    Создать чат
                </button>
                <ChatList />
            </div>
            <main>{props.children}</main>
        </div>
    );
}
