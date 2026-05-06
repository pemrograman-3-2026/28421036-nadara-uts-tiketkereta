/*
  Warnings:

  - You are about to drop the column `id_stasiun_asal` on the `jadwals` table. All the data in the column will be lost.
  - You are about to drop the column `id_stasiun_tujuan` on the `jadwals` table. All the data in the column will be lost.
  - Added the required column `id_stasiun` to the `jadwals` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `jadwals` DROP FOREIGN KEY `jadwals_id_stasiun_asal_fkey`;

-- DropForeignKey
ALTER TABLE `jadwals` DROP FOREIGN KEY `jadwals_id_stasiun_tujuan_fkey`;

-- DropIndex
DROP INDEX `jadwals_id_stasiun_asal_fkey` ON `jadwals`;

-- DropIndex
DROP INDEX `jadwals_id_stasiun_tujuan_fkey` ON `jadwals`;

-- AlterTable
ALTER TABLE `jadwals` DROP COLUMN `id_stasiun_asal`,
    DROP COLUMN `id_stasiun_tujuan`,
    ADD COLUMN `id_stasiun` INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE `jadwals` ADD CONSTRAINT `jadwals_id_stasiun_fkey` FOREIGN KEY (`id_stasiun`) REFERENCES `stasiuns`(`id_stasiun`) ON DELETE RESTRICT ON UPDATE CASCADE;
