import { useParams } from '@solidjs/router';
import { Show } from 'solid-js';

import Chat from '~/components/chat/Chat';

export default function ChatPage() {
    const params = useParams();

    return (
        <Show when={params.chatId} fallback={<></>}>
            {(chatId) => <Chat chatId={chatId()} />}
        </Show>
    );
}
