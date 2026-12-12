import type { EventPayloads, EventType } from '@site/shared';

export function createPayload<K extends EventType>(type: K, data: EventPayloads[K]) {
    return {
        type,
        data,
    };
}
