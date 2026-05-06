import {prisma} from "../lib/prisma.js"

export const create = async (req,res) => {
    const body = req.body

    await prisma.stasiun.create({
        data : {
            nama : body.nama,
            kota : body.kota,
            asal_jadwal : body.asal_jadwal,
            tujuan_jadwal : body.tujuan_jadwal

        }
    }

    )


    return res.json ({
        message : "stasiun berhasil ditambahkan"
    })

}

export const getById = async (req,res) => {
    const id_stasiun =req.body.id_stasiun
    const stasiun = await prisma.stasiun.findUnique({
        where : {
            id_stasiun: Number(id_stasiun)
        }
    })
    if (!stasiun){
        return res.status(400).json({
            message : "data tidak ditemukan"
        })
    }
     return res.json({
        message : "berhasil mengambil data",
        data : stasiun
    })
}

export const getALL =  async (req,res) => {
    const stasiun = await prisma.stasiun.findMany({
    })

     return res.json({
        message : "berhasil mengambil semua data",
        data : stasiun
    })
}

export const update = async (req,res) => {
    try {
        const { id_stasiun, nama, kota, jadwal  } = req.body

        const updatestasiun = await prisma.stasiun.update({
            where: {
                id_stasiun: Number(id_stasiun)
            },
            data: {
                id_stasiun: id_stasiun,
                nama: nama,
                kota: kota,
                asal_jadwal: asal_jadwal,
                tujuan_jadwal: tujuan_jadwal

            }, 
            include: {
                pemesanan:true
            }
        })

       return res.json({
            message: "data berhasil diperbarui",
            data: updatestasiun
        })

    } catch (error) {
        
       return res.status(400).json({
            message: "data gagal diperbarui, id tidak ditemukan "
        })
    }
}

export const destroy = async (req, res) => {
    try {
        const { id_stasiun } = req.body

        await prisma.stasiun.delete({
            where: {
                id_stasiun: Number(id_stasiun)
            }
        })

        return res.json({
            message: "Data stasiun berhasil dihapus"
        })
    } catch (error) {
        return res.status(400).json({
            message: "Gagal menghapus, ID tidak ditemukan"
        })
    }
}