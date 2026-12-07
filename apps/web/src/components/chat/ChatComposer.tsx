import { createSignal } from 'solid-js';
import styles from './ChatComposer.module.css';

export default function ChatComposer() {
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
