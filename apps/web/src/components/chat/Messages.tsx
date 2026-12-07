import { createEffect, createResource, createSignal, For, onCleanup } from 'solid-js';
import { liveQuery } from 'dexie';
import { db, Message } from '~/lib/db';
import { messagesService } from '~/lib/services/messages.service';

import styles from './Messages.module.css';

import { usersService } from '~/lib/services/users.service';

interface MessageProps {
    chatId: number;
}

export default function Messages(props: MessageProps) {
    const [messages, setMessages] = createSignal<Message[]>([]);

    createEffect(() => {
        const chatId = props.chatId;

        messagesService.sync(chatId);

        const subscription = liveQuery(() =>
            db.messages.where('chatId').equals(chatId).sortBy('createdAt'),
        ).subscribe({
            next: setMessages,
            error: console.error,
        });

        onCleanup(() => subscription.unsubscribe());
    });

    return <For each={messages()}>{(message) => <MessageItem message={message} />}</For>;
}

interface MessageItemProps {
    message: Message;
}

function MessageItem(props: MessageItemProps) {
    const [author] = createResource(
        () => props.message.authorId,
        (authorId) => usersService.getById(authorId),
    );

    return (
        <div class="message">
            <div class="message-author">{author()?.nickname ?? '...'}</div>

            <div class="message-content">{props.message.content}</div>
        </div>
    );
}
