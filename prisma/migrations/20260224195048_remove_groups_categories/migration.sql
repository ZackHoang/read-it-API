/*
  Warnings:

  - You are about to drop the `Categories` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `_CategoriesToGroup` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "_CategoriesToGroup" DROP CONSTRAINT "_CategoriesToGroup_A_fkey";

-- DropForeignKey
ALTER TABLE "_CategoriesToGroup" DROP CONSTRAINT "_CategoriesToGroup_B_fkey";

-- DropTable
DROP TABLE "Categories";

-- DropTable
DROP TABLE "_CategoriesToGroup";
