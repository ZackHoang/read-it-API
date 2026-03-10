/*
  Warnings:

  - You are about to drop the `ban_list` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "ban_list" DROP CONSTRAINT "ban_list_userId_groupId_fkey";

-- DropTable
DROP TABLE "ban_list";
