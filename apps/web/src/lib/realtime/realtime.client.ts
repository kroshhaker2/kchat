import { ClientEventData, ClientEventType, ServerEvent } from '@site/shared';

export class WebSocketManager {
    private socket: WebSocket | null = null;
    private reconnectTimer?: ReturnType<typeof setTimeout>;
    private attempts = 0;
    private stopped = true;

    constructor(
        private readonly url: string,
        private readonly onEvent: (event: ServerEvent) => void,
        private readonly onConnected: () => void,
    ) {}

    connect() {
        this.stopped = false;

        if (this.socket || this.reconnectTimer !== undefined) return;

        const socket = new WebSocket(this.url);

        this.socket = socket;

        socket.onopen = () => {
            if (this.socket !== socket) return;

            this.attempts = 0;
            this.onConnected();

            console.log('WS connected');
        };

        socket.onmessage = ({ data }) => {
            if (this.socket !== socket) return;

            try {
                const event: ServerEvent = JSON.parse(data);

                this.onEvent(event);
            } catch (error) {
                console.error('WS event error', error);
            }
        };

        socket.onclose = () => {
            if (this.socket !== socket) return;

            this.socket = null;

            if (!this.stopped) {
                this.reconnect();
            }
        };

        socket.onerror = (error) => {
            console.error('WS error', error);
        };
    }

    disconnect() {
        this.stopped = true;

        clearTimeout(this.reconnectTimer);
        this.reconnectTimer = undefined;

        const socket = this.socket;
        this.socket = null;

        socket?.close(1000);
    }

    send<K extends ClientEventType>(type: K, data: ClientEventData<K>): boolean {
        if (this.socket?.readyState !== WebSocket.OPEN) {
            return false;
        }

        this.socket.send(JSON.stringify({ type, data }));

        return true;
    }

    private reconnect() {
        const delay = Math.min(1000 * 2 ** this.attempts++, 30_000);

        this.reconnectTimer = setTimeout(() => {
            this.reconnectTimer = undefined;

            if (!this.stopped) {
                this.connect();
            }
        }, delay);
    }
}
