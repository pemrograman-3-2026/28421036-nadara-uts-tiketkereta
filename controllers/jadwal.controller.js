import {prisma} from "../lib/prisma.js"

export const create = async (req,res) => {
    const body = req.body

    await prisma.jadwal.create({
     data: {
     kereta: {
      connect: { id_kereta: 1 }
    },
     asal: {
      connect: { id_stasiun: 1 }
    }
  }
})

    return res.json ({
        message : "jadwal terdaftar"
    })

}

export const getById = async (req,res) => {
    const id_jadwal =req.body.id_jadwal
    const jadwal = await prisma.jadwal.findUnique({
        where : {
            id_jadwal: Number(id_jadwal)
        }
    })
    if (!jadwal){
        return res.status(400).json({
            message : "data tidak ditemukan"
        })
    }
     return res.json({
        message : "berhasil mengambil data",
        data : jadwal
    })
}

export const getALL =  async (req,res) => {
    const jadwal = await prisma.jadwal.findMany({
        include: {
            tiket:true
        }
    })

     return res.json({
        message : "berhasil mengambil semua data",
        data : jadwal
    })
}

export const update = async (req,res) => {
    try {
        const { id_jadwal, id_kereta, id_stasiun } = req.body

        const updatejadwal = await prisma.jadwal.update({
            where: {
                id_jadwal: Number(id_jadwal)
            },
            data: {
                id_kereta: id_kereta,
                id_stasiun: id_stasiun
            }, 
            include: {
                tiket:true
            }
        })

       return res.json({
            message: "data berhasil diperbarui",
            data: updatejadwal
        })

    } catch (error) {
        
       return res.status(400).json({
            message: "data gagal diperbarui, id tidak ditemukan "
        })
    }
}

export const destroy = async (req, res) => {
    try {
        const { id_jadwal } = req.body

        await prisma.jadwal.delete({
            where: {
                id_jadwal: Number(id_jadwal)
            }
        })

        return res.json({
            message: "Data jadwal berhasil dihapus"
        })
    } catch (error) {
        return res.status(400).json({
            message: "Gagal menghapus, ID tidak ditemukan"
        })
    }
}