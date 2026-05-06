import {prisma} from "../lib/prisma.js"

export const create = async (req,res) => {
    const body = req.body

    await prisma.kereta.create({
        data : {
            nama_kereta : body.nama_kereta,
            kelas : body.kelas
 
        }
    }

    )


    return res.json ({
        message : "kereta terdaftar"
    })

}

export const getById = async (req,res) => {
    const id_kereta =req.body.id_kereta
    const kereta = await prisma.kereta.findUnique({
        where : {
            id_kereta: Number(id_kereta)
        }
    })
    if (!kereta){
        return res.status(400).json({
            message : "data tidak ditemukan"
        })
    }
     return res.json({
        message : "berhasil mengambil data",
        data : kereta
    })
}

export const getALL =  async (req,res) => {
    const kereta = await prisma.kereta.findMany({
        include: {
            pemesanan:true
        }
    })

     return res.json({
        message : "berhasil mengambil semua data",
        data : kereta
    })
}

export const update = async (req,res) => {
    try {
        const { id_kereta, nomor_kereta, harga, id_jadwal, id_penumpang } = req.body

        const updatekereta = await prisma.kereta.update({
            where: {
                id_kereta: Number(id_kereta)
            },
            data: {
                nomor_kereta: nomor_kereta,
                harga: harga,
                id_penumpang: id_penumpang,
                id_jadwal: id_jadwal
            }, 
            include: {
                pemesanan:true
            }
        })

       return res.json({
            message: "data berhasil diperbarui",
            data: updatekereta
        })

    } catch (error) {
        
       return res.status(400).json({
            message: "data gagal diperbarui, id tidak ditemukan "
        })
    }
}

export const destroy = async (req, res) => {
    try {
        const { id_kereta } = req.body

        await prisma.kereta.delete({
            where: {
                id_kereta: Number(id_kereta)
            }
        })

        return res.json({
            message: "Data kereta berhasil dihapus"
        })
    } catch (error) {
        return res.status(400).json({
            message: "Gagal menghapus, ID tidak ditemukan"
        })
    }
}