import {prisma} from "../lib/prisma.js"

export const create = async (req,res) => {
    const body = req.body

    await prisma.penumpang.create({
        data : {
            nama : body.nama,
            email : body.email,
            no_telp : body.no_telp

        }
    }

    )


    return res.json ({
        message : "penumpang terdaftar"
    })

}

export const getById = async (req,res) => {
    const id_penumpang =req.body.id_penumpang
    const penumpang = await prisma.penumpang.findUnique({
        where : {
            id_penumpang: Number(id_penumpang)
        }
    })
    if (!penumpang){
        return res.status(400).json({
            message : "data tidak ditemukan"
        })
    }
     return res.json({
        message : "berhasil mengambil data",
        data : penumpang
    })
}

export const getALL =  async (req,res) => {
    const penumpang = await prisma.penumpang.findMany({
    })

     return res.json({
        message : "berhasil mengambil semua data",
        data : penumpang
    })
}

export const update = async (req,res) => {
    try {
        const { id_penumpang, nomor_kereta, harga, id_tiket, id_jadwal } = req.body

        const updatepenumpang = await prisma.penumpang.update({
            where: {
                id_penumpang: Number(id_penumpang)
            },
            data: {
                nomor_kereta: nomor_kereta,
                harga: harga,
                id_tiket: id_tiket,
                id_jadwal: id_jadwal
            }
        })

       return res.json({
            message: "data berhasil diperbarui",
            data: updatepenumpang
        })

    } catch (error) {
        
       return res.status(400).json({
            message: "data gagal diperbarui, id tidak ditemukan "
        })
    }
}

export const destroy = async (req, res) => {
    try {
        const { id_penumpang } = req.body

        await prisma.penumpang.delete({
            where: {
                id_penumpang: Number(id_penumpang)
            }
        })

        return res.json({
            message: "Data penumpang berhasil dihapus"
        })
    } catch (error) {
        return res.status(400).json({
            message: "Gagal menghapus, ID tidak ditemukan"
        })
    }
}