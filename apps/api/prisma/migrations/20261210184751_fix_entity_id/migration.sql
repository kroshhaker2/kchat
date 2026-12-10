/*
  Warnings:

  - You are about to drop the column `entityPublicId` on the `ChatChange` table. All the data in the column will be lost.
  - Added the required column `entityId` to the `ChatChange` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "ChatChange" DROP COLUMN "entityPublicId",
ADD COLUMN     "entityId" UUID NOT NULL;
