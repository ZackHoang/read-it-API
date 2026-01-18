/*
  Warnings:

  - You are about to drop the column `status` on the `follows` table. All the data in the column will be lost.
  - You are about to alter the column `bio` on the `groups` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(200)`.
  - You are about to drop the column `privacy` on the `profiles` table. All the data in the column will be lost.
  - Added the required column `status` to the `posts` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "PostStatus" AS ENUM ('DRAFT', 'POSTED');

-- AlterTable
ALTER TABLE "follows" DROP COLUMN "status";

-- AlterTable
ALTER TABLE "groups" ALTER COLUMN "bio" SET DATA TYPE VARCHAR(200);

-- AlterTable
ALTER TABLE "posts" ADD COLUMN     "status" "PostStatus" NOT NULL,
ALTER COLUMN "votes" SET DEFAULT 0;

-- AlterTable
ALTER TABLE "profiles" DROP COLUMN "privacy";

-- DropEnum
DROP TYPE "FollowStatus";

-- DropEnum
DROP TYPE "Privacy";

-- CreateTable
CREATE TABLE "comments" (
    "id" TEXT NOT NULL,
    "authorId" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "votes" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "postId" TEXT,

    CONSTRAINT "comments_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "comments" ADD CONSTRAINT "comments_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "comments" ADD CONSTRAINT "comments_postId_fkey" FOREIGN KEY ("postId") REFERENCES "posts"("id") ON DELETE SET NULL ON UPDATE CASCADE;
