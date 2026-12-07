import { chatsApi } from '~/lib/api/chats.api';
import ChatList from './ChatList';

import styles from './Sidebar.module.css';

export default function Sidebar() {
    async function createChat() {
        chatsApi.create('New chat');
    }

    return (
        <div class={styles.sidebar}>
            <button class={styles.createChat} onClick={createChat}>
                Создать чат
            </button>
            <ChatList />
        </div>
    );
}
