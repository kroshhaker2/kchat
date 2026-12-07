import { createSignal } from 'solid-js';
import styles from './ChatComposer.module.css';
import { messagesApi } from '~/lib/api/messages.api';

interface ChatComposerProps {
    chatId: number;
}

export default function ChatComposer(props: ChatComposerProps) {
    const [message, setMessage] = createSignal('');

    const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    const sendMessage = () => {
        const value = message().trim();
        if (!value) return;

        messagesApi.create(props.chatId, message());

        setMessage('');
    };

    return (
        <div class={styles.chatComposer}>
            <textarea
                value={message()}
                onInput={(e) => setMessage(e.currentTarget.value)}
                onKeyDown={handleKeyDown}
                placeholder="Введите сообщение..."
                rows={1}
            />

            <button onClick={sendMessage}>Отправить</button>
        </div>
    );
}
