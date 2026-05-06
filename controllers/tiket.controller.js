import {prisma} from "../lib/prisma.js"

export const create = async (req,res) => {
    const body = req.body

    await prisma.tiket.create({
        data : {
            id_penumpang:body.id_penumpang,
            id_jadwal:body.id_jadwal,
            nomor_kursi : body.nomor_kursi,
            harga : body.harga,
        }
    }

    )


    return res.json ({
        message : "tiket berhasil disimpan"
    })

}

export const getById = async (req,res) => {
    const id_tiket =req.body.id_tiket
    const tiket = await prisma.tiket.findUnique({
        where : {
            id_tiket: Number(id_tiket)
        }
    })
    if (!tiket){
        return res.status(400).json({
            message : "data tidak ditemukan"
        })
    }
     return res.json({
        message : "berhasil mengambil data",
        data : tiket
    })
}

export const getALL =  async (req,res) => {
    const tiket = await prisma.tiket.findMany({
    })

     return res.json({
        message : "berhasil mengambil semua data",
        data : tiket
    })
}

export const update = async (req,res) => {
    try {
        const { id_tiket, id_penumpang, id_jadwal, nomor_kursi, harga } = req.body

        const updatetiket = await prisma.tiket.update({
            where: {
                id_tiket: Number(id_tiket)
            },
            data: {
                id_penumpang: id_penumpang,
                id_jadwal: id_jadwal,
                nomor_kursi: nomor_kursi,
                harga: harga
            }
        })

       return res.json({
            message: "data berhasil diperbarui",
            data: updatetiket
        })

    } catch (error) {
        
       return res.status(400).json({
            message: "data gagal diperbarui, id tidak ditemukan "
        })
    }
}

export const destroy = async (req, res) => {
    try {
        const { id_tiket } = req.body

        await prisma.tiket.delete({
            where: {
                id_tiket: Number(id_tiket)
            }
        })

        return res.json({
            message: "Data tiket berhasil dihapus"
        })
    } catch (error) {
        return res.status(400).json({
            message: "Gagal menghapus, ID tidak ditemukan"
        })
    }
}