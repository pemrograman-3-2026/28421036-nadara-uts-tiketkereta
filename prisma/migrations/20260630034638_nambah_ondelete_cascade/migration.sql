-- DropForeignKey
ALTER TABLE `jadwals` DROP FOREIGN KEY `jadwals_id_kereta_fkey`;

-- DropForeignKey
ALTER TABLE `jadwals` DROP FOREIGN KEY `jadwals_id_stasiun_fkey`;

-- DropForeignKey
ALTER TABLE `tikets` DROP FOREIGN KEY `tikets_id_jadwal_fkey`;

-- DropForeignKey
ALTER TABLE `tikets` DROP FOREIGN KEY `tikets_id_penumpang_fkey`;

-- DropIndex
DROP INDEX `jadwals_id_kereta_fkey` ON `jadwals`;

-- DropIndex
DROP INDEX `jadwals_id_stasiun_fkey` ON `jadwals`;

-- DropIndex
DROP INDEX `tikets_id_jadwal_fkey` ON `tikets`;

-- DropIndex
DROP INDEX `tikets_id_penumpang_fkey` ON `tikets`;

-- AddForeignKey
ALTER TABLE `jadwals` ADD CONSTRAINT `jadwals_id_kereta_fkey` FOREIGN KEY (`id_kereta`) REFERENCES `keretas`(`id_kereta`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `jadwals` ADD CONSTRAINT `jadwals_id_stasiun_fkey` FOREIGN KEY (`id_stasiun`) REFERENCES `stasiuns`(`id_stasiun`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `tikets` ADD CONSTRAINT `tikets_id_penumpang_fkey` FOREIGN KEY (`id_penumpang`) REFERENCES `penumpangs`(`id_penumpang`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `tikets` ADD CONSTRAINT `tikets_id_jadwal_fkey` FOREIGN KEY (`id_jadwal`) REFERENCES `jadwals`(`id_jadwal`) ON DELETE CASCADE ON UPDATE CASCADE;
