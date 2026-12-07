import { useParams } from '@solidjs/router';

import styles from '../chat.module.css';
import Messages from '~/components/chat/Messages';
import ChatComposer from '~/components/chat/ChatComposer';

export default function ChatPage() {
    const params = useParams();
    const chatId = () => Number(params.chatId);

    return (
        <div class={styles.chat}>
            <div class={styles.headerArea}>{chatId().toString()}</div>
            <div class={styles.messagesArea}>
                <Messages chatId={chatId()} />
            </div>

            <div class={styles.composerArea}>
                <ChatComposer chatId={chatId()} />
            </div>
        </div>
    );
}
