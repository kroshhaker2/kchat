import { RouteSectionProps } from '@solidjs/router';
import { createEffect } from 'solid-js';
import { chatsService } from '~/lib/services/chats.service';

import styles from './chat.module.css';
import Sidebar from '~/components/chat/Sidebar';

export default function ChatLayout(props: RouteSectionProps) {
    createEffect(() => {
        chatsService.sync().catch(console.error);
    });

    return (
        <div class={styles.layout}>
            <Sidebar />
            <main>{props.children}</main>
        </div>
    );
}
