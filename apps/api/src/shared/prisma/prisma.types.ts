import { Prisma, PrismaClient } from '#prisma/client.js';

export type PrismaDb = PrismaClient | Prisma.TransactionClient;
