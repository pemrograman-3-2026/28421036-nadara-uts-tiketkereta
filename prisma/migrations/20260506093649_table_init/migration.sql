-- CreateTable
CREATE TABLE `penumpangs` (
    `id_penumpang` INTEGER NOT NULL AUTO_INCREMENT,
    `nama` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `no_telp` VARCHAR(191) NOT NULL,
    `role` ENUM('PENUMPANG', 'KERETA') NOT NULL DEFAULT 'PENUMPANG',
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `penumpangs_nama_key`(`nama`),
    PRIMARY KEY (`id_penumpang`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `keretas` (
    `id_kereta` INTEGER NOT NULL AUTO_INCREMENT,
    `nama_kereta` VARCHAR(191) NOT NULL,
    `kelas` VARCHAR(191) NOT NULL,
    `role` ENUM('PENUMPANG', 'KERETA') NOT NULL DEFAULT 'KERETA',
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `keretas_nama_kereta_key`(`nama_kereta`),
    PRIMARY KEY (`id_kereta`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `stasiuns` (
    `id_stasiun` INTEGER NOT NULL AUTO_INCREMENT,
    `nama` VARCHAR(191) NOT NULL,
    `kota` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id_stasiun`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `jadwals` (
    `id_jadwal` INTEGER NOT NULL AUTO_INCREMENT,
    `id_kereta` INTEGER NOT NULL,
    `id_stasiun_asal` INTEGER NOT NULL,
    `id_stasiun_tujuan` INTEGER NOT NULL,
    `waktu_berangkat` DATETIME(3) NOT NULL,
    `waktu_tiba` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id_jadwal`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `tikets` (
    `id_tiket` INTEGER NOT NULL AUTO_INCREMENT,
    `id_penumpang` INTEGER NOT NULL,
    `id_jadwal` INTEGER NOT NULL,
    `nomor_kursi` VARCHAR(191) NOT NULL,
    `harga` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`id_tiket`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `jadwals` ADD CONSTRAINT `jadwals_id_kereta_fkey` FOREIGN KEY (`id_kereta`) REFERENCES `keretas`(`id_kereta`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `jadwals` ADD CONSTRAINT `jadwals_id_stasiun_asal_fkey` FOREIGN KEY (`id_stasiun_asal`) REFERENCES `stasiuns`(`id_stasiun`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `jadwals` ADD CONSTRAINT `jadwals_id_stasiun_tujuan_fkey` FOREIGN KEY (`id_stasiun_tujuan`) REFERENCES `stasiuns`(`id_stasiun`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `tikets` ADD CONSTRAINT `tikets_id_penumpang_fkey` FOREIGN KEY (`id_penumpang`) REFERENCES `penumpangs`(`id_penumpang`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `tikets` ADD CONSTRAINT `tikets_id_jadwal_fkey` FOREIGN KEY (`id_jadwal`) REFERENCES `jadwals`(`id_jadwal`) ON DELETE RESTRICT ON UPDATE CASCADE;
