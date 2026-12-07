import { useParams } from '@solidjs/router';

import Chat from '~/components/chat/Chat';

export default function ChatPage() {
    const params = useParams();
    const chatId = () => Number(params.chatId);

    return <Chat chatId={chatId()} />;
}
