import { createSignal } from 'solid-js';
import { Send } from 'lucide-solid';

import { messagesApi } from '~/lib/api/messages.api';

import styles from './ChatComposer.module.css';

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
        <div class={styles.composer}>
            <textarea
                class={styles.input}
                value={message()}
                onInput={(e) => setMessage(e.currentTarget.value)}
                onKeyDown={handleKeyDown}
                placeholder="Введите сообщение..."
                rows={1}
            />

            <button
                class={styles.send}
                onClick={sendMessage}
                aria-label="Отправить сообщение"
                disabled={!message().trim()}
            >
                <Send size={20} strokeWidth={1.8} />
            </button>
        </div>
    );
}
