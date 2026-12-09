-- CreateEnum
CREATE TYPE "ChatOperation" AS ENUM ('UPSERT', 'DELETE');

-- CreateEnum
CREATE TYPE "ChatEntityType" AS ENUM ('MESSAGE', 'CHAT', 'MEMBER', 'REACTION');

-- AlterTable
ALTER TABLE "Chat" ADD COLUMN     "version" BIGINT NOT NULL DEFAULT 0;

-- CreateTable
CREATE TABLE "ChatChange" (
    "chatId" UUID NOT NULL,
    "version" BIGINT NOT NULL,
    "entityType" "ChatEntityType" NOT NULL,
    "entityId" UUID NOT NULL,
    "operation" "ChatOperation" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ChatChange_pkey" PRIMARY KEY ("chatId","version")
);

-- CreateIndex
CREATE INDEX "ChatChange_createdAt_idx" ON "ChatChange"("createdAt");

-- AddForeignKey
ALTER TABLE "ChatChange" ADD CONSTRAINT "ChatChange_chatId_fkey" FOREIGN KEY ("chatId") REFERENCES "Chat"("id") ON DELETE CASCADE ON UPDATE CASCADE;
