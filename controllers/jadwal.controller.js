import {prisma} from "../lib/prisma.js"

export const create = async (req,res) => {
    const body = req.body

    await prisma.jadwal.create({
     data: {
        waktu_berangkat: body.waktu_berangkat,
        waktu_tiba: body.waktu_tiba,
        id_kereta: Number (body.id_kereta),
        id_stasiun: Number (body.id_stasiun)
  }
})
    return res.json ({
        message : "jadwal terdaftar"
    })

}

export const GetAlljadwal = async (req, res) => {
    const data = await prisma.jadwal.findMany({
        include: {
            kereta: true,
            asal: true
        }
    })

    res.json(data)
}

export const getjadwalByID = async (req, res) => {

    const id_jadwal = req.params.id

    const data = await prisma.jadwal.findUnique({
        where: {
            id_jadwal: Number(id_jadwal)
        }
    })
    res.json(data)
}

export const updatejadwal = async (req, res) => {
    const id_jadwal = Number (req.params.id)

    await prisma.jadwal.update({
        where:{
            id_jadwal: id_jadwal
        },
        data: req.body
    })
    
    res.json({
        message: 'Data was updated successfully'
    })
}

export const deletjadwal = async (req, res) => {
    const id_jadwal = Number (req.params.id)

    await prisma.jadwal.delete({
        where:{
            id_jadwal: id_jadwal
        },
})
res.json({
    message: 'data was delete successfully'
})

}
