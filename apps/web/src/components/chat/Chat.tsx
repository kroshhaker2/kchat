import ChatComposer from './ChatComposer';
import Messages from './Messages';

import styles from './Chat.module.css';
import Header from './Header';

interface ChatProps {
    chatId: string;
}

export default function Chat(props: ChatProps) {
    return (
        <div class={styles.chat}>
            <Header chatId={props.chatId} />
            <div class={styles.messagesArea}>
                <Messages chatId={props.chatId} />
            </div>

            <div class={styles.composerArea}>
                <ChatComposer chatId={props.chatId} />
            </div>
        </div>
    );
}
