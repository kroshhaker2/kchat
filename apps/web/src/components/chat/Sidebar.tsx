import { createSignal, Show } from 'solid-js';
import { SquarePen } from 'lucide-solid';

import { chatsApi } from '~/lib/api/chats.api';
import ChatList from './ChatList';
import SearchInput from '../ui/SearchInput';
import { SearchResults } from './SearchResults';

import styles from './Sidebar.module.css';

export default function Sidebar() {
    const [query, setQuery] = createSignal('');

    async function createChat() {
        chatsApi.create('New chat');
    }

    return (
        <aside class={styles.sidebar}>
            <div class={styles.header}>
                <div class={styles.heading}>
                    <h2 class={styles.title}>Сообщения</h2>

                    <button class={styles.createChat} onClick={createChat} aria-label="Создать чат">
                        <SquarePen size={20} />
                    </button>
                </div>

                <SearchInput value={query()} onInput={setQuery} />
            </div>
            <div class={styles.body}>
                <Show when={query().trim().length > 0} fallback={<ChatList />}>
                    <SearchResults query={query()} />
                </Show>
            </div>
        </aside>
    );
}
