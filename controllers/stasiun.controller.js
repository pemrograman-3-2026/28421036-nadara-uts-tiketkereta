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

export const GetAllstasiun = async (req, res) => {
    const data = await prisma.stasiun.findMany({})

    res.json(data)
}

export const getstasiunByID = async (req, res) => {

    const id_stasiun = req.params.id

    const data = await prisma.stasiun.findUnique({
        where: {
            id_stasiun: Number(id_stasiun)
        }
    })
    res.json(data)
}

export const updatestasiun = async (req, res) => {
    const id_stasiun = Number (req.params.id)

    await prisma.stasiun.update({
        where:{
            id_stasiun: id_stasiun
        },
        data: req.body
    })
    res.json({
        message: 'Data was updated successfully'
    })
}

export const deletstasiun = async (req, res) => {
    const id_stasiun = Number (req.params.id)

    await prisma.stasiun.delete({
        where:{
            id_stasiun: id_stasiun
        },
})
res.json({
    message: 'data was delete successfully'
})

}