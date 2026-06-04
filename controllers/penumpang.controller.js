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
export const GetAllpenumpang = async (req, res) => {
    const data = await prisma.penumpang.findMany({})

    res.json(data)
}

export const getpenumpangByID = async (req, res) => {

    const id_penumpang = req.params.id

    const data = await prisma.penumpang.findUnique({
        where: {
            id_penumpang: Number(id_penumpang)
        }
    })
    res.json(data)
}

export const updatepenumpang = async (req, res) => {
    const id_penumpang = Number (req.params.id)

    await prisma.penumpang.update({
        where:{
            id_penumpang: id_penumpang
        },
        data: req.body
    })
    res.json({
        message: 'Data was updated successfully'
    })
}

export const deletpenumpang = async (req, res) => {
    const id_penumpang = Number (req.params.id)

    await prisma.penumpang.delete({
        where:{
            id_penumpang: id_penumpang
        },
})
res.json({
    message: 'data was delete successfully'
})

}