import { z } from 'zod';

export const clientPayloadSchema = z.discriminatedUnion('type', [
    z.object({
        type: z.literal('chat.subscribe'),
        data: z.object({
            chatIds: z.array(z.uuidv7()).min(1).max(500),
        }),
    }),

    z.object({
        type: z.literal('chat.unsubscribe'),
        data: z.object({
            chatIds: z.array(z.uuidv7()).min(1).max(500),
        }),
    }),

    z.object({
        type: z.literal('chat.typing'),
        data: z.object({
            chatId: z.uuidv7(),
            isTyping: z.boolean(),
        }),
    }),
]);
