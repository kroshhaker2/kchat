/*
  Warnings:

  - You are about to drop the column `edited` on the `Message` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `Message` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Message" DROP COLUMN "edited",
DROP COLUMN "updatedAt",
ADD COLUMN     "editedAt" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "version" BIGINT NOT NULL DEFAULT 0;
