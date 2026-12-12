import { createContext, onCleanup, onMount, useContext, type ParentProps } from 'solid-js';
import { WebSocketManager } from '~/lib/realtime/realtime.client';
import { handleEvent } from '~/lib/realtime/realtime.handler';
import { chatsService } from '~/lib/services/chats.service';

const RealtimeContext = createContext<WebSocketManager>();

export function RealtimeProvider(props: ParentProps) {
    let queue = Promise.resolve();

    const realtime = new WebSocketManager(
        import.meta.env.VITE_WS_URL,
        (event) => {
            queue = queue.then(() => handleEvent(event)).catch(console.error);
        },
        async () => {
            await chatsService.sync();

            const chats = await chatsService.getMany();

            if (chats.length) {
                realtime.send('chat.subscribe', {
                    chatIds: chats.map((chat) => chat.id),
                });
            }
        },
    );

    onMount(() => {
        realtime.connect();
    });

    onCleanup(() => {
        realtime.disconnect();
    });

    return <RealtimeContext.Provider value={realtime}>{props.children}</RealtimeContext.Provider>;
}

export function useRealtime() {
    const realtime = useContext(RealtimeContext);

    if (!realtime) {
        throw new Error('RealtimeProvider is missing');
    }

    return realtime;
}
