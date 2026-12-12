import ChatComposer from './ChatComposer';
import Messages from './Messages';

import styles from './Chat.module.css';
import Header from './Header';
import { createSignal } from 'solid-js';

interface ChatProps {
    chatId: string;
}

export default function Chat(props: ChatProps) {
    const [container, setContainer] = createSignal<HTMLDivElement>();

    return (
        <div class={styles.chat}>
            <Header chatId={props.chatId} />
            <div ref={setContainer} class={styles.messagesArea}>
                <Messages chatId={props.chatId} container={container} />
            </div>

            <div class={styles.composerArea}>
                <ChatComposer chatId={props.chatId} />
            </div>
        </div>
    );
}
