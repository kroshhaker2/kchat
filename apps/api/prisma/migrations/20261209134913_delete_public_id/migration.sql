/*
  Warnings:

  - You are about to drop the column `publicId` on the `Chat` table. All the data in the column will be lost.
  - You are about to drop the column `entityId` on the `ChatChange` table. All the data in the column will be lost.
  - You are about to drop the column `publicId` on the `Message` table. All the data in the column will be lost.
  - You are about to drop the column `publicId` on the `User` table. All the data in the column will be lost.
  - Added the required column `entityPublicId` to the `ChatChange` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "Chat_publicId_key";

-- DropIndex
DROP INDEX "Message_publicId_key";

-- DropIndex
DROP INDEX "User_publicId_key";

-- AlterTable
ALTER TABLE "Chat" DROP COLUMN "publicId";

-- AlterTable
ALTER TABLE "ChatChange" DROP COLUMN "entityId",
ADD COLUMN     "entityPublicId" UUID NOT NULL;

-- AlterTable
ALTER TABLE "Message" DROP COLUMN "publicId";

-- AlterTable
ALTER TABLE "User" DROP COLUMN "publicId";
