import { existsSync, unlinkSync } from "fs"
import { prisma } from "../lib/prisma.js"
import { title } from "process";


const removefilesFromStatic = async (filename) => {
    existsSync (`./uploads/${filename}`) && unlinkSync(`./uploads/${filename}`);
}

export const create = async (req, res) => {
    console.log(req.file)
    const filename = req.file.filename
    const body = req.body

    await prisma.tiket.create({
        data: {
            id_penumpang: Number(body.id_penumpang),
            id_jadwal: Number(body.id_jadwal),
            nomor_kursi: body.nomor_kursi,
            harga: body.harga,
            image: filename
        }
    })

    res.json({
        message: 'tiket successfully'
    })
}

export const GetAlltiket = async (req, res) => {
    const data = await prisma.tiket.findMany({
        include: {
            penumpang: true,
            jadwal: true
        }
    })

    res.json(data)
}

export const gettiketByID = async (req, res) => {

    const id_tiket = req.params.id

    const data = await prisma.tiket.findUnique({
        where: {
            id_tiket: Number(id_tiket)
        }
    })
    res.json(data)
}

export const updatetiket = async (req, res) => {
    const id_tiket = Number (req.params.id)

    await prisma.tiket.update({
        where:{
            id_tiket: id_tiket
        },
        data: req.body
    })
    res.json({
        message: 'Data was updated successfully'
    })
}

export const delettiket = async (req, res) => {
    const id_tiket = Number (req.params.id)

    await prisma.tiket.delete({
        where:{
            id_tiket: id_tiket
        },
})
res.json({
    message: 'data was delete successfully'
})

}