import { createEffect, createResource, createSignal, For, onCleanup, Show } from 'solid-js';
import { usersService } from '~/lib/services/users.service';
import { UserItem } from '../ui/UserItem';
import { useParams } from '@solidjs/router';

import styles from './SearchResults.module.css';
import { chatsService } from '~/lib/services/chats.service';

interface SearchResultsProps {
    query: string;
}

export function SearchResults(props: SearchResultsProps) {
    const params = useParams();

    const [query, setQuery] = createSignal('');

    createEffect(() => {
        const value = props.query.trim();

        const timer = setTimeout(() => {
            setQuery(value);
        }, 300);

        onCleanup(() => clearTimeout(timer));
    });

    const [users] = createResource(
        () => (query().length >= 2 ? query() : false),
        (query) => usersService.search(query),
    );

    return (
        <div class={styles.results}>
            <span class={styles.label}>Пользователи</span>

            <Show when={users.loading}>
                <span>Поиск...</span>
            </Show>

            <For each={users()}>
                {(user) => (
                    <UserItem
                        user={user}
                        onClick={
                            params.chatId
                                ? async () => {
                                      await chatsService.addMember(Number(params.chatId), user.id);
                                  }
                                : undefined
                        }
                    />
                )}
            </For>
        </div>
    );
}
