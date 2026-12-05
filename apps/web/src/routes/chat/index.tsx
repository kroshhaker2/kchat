import ChatComposer from '~/components/chat/ChatComposer';
import Messages from '~/components/chat/Messages';

export default function Chat() {
    return (
        <main>
            <div class="chat">
                <Messages chatId="123" />

                <ChatComposer />
            </div>
        </main>
    );
}
