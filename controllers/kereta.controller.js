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

export const GetAllkereta = async (req, res) => {
    const data = await prisma.kereta.findMany({})

    res.json(data)
}

export const getkeretaByID = async (req, res) => {

    const id_kereta = req.params.id

    const data = await prisma.kereta.findUnique({
        where: {
            id_kereta: Number(id_kereta)
        }
    })
    res.json(data)
}

export const updatekereta = async (req, res) => {
    const id_kereta = Number (req.params.id)

    await prisma.kereta.update({
        where:{
            id_kereta: id_kereta
        },
        data: req.body
    })
    
    res.json({
        message: 'Data was updated successfully'
    })
}

export const deletkereta = async (req, res) => {
    const id_kereta = Number (req.params.id)

    await prisma.kereta.delete({
        where:{
            id_kereta: id_kereta
        },
})
res.json({
    message: 'data was delete successfully'
})

}