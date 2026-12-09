import type { Prisma } from '#prisma/client.js';

export type MessageWithAuthor = Prisma.MessageGetPayload<{
    include: {
        author: {
            select: {
                publicId: true;
            };
        };
    };
}>;
