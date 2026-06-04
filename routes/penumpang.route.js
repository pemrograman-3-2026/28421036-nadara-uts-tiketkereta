import express from "express"
import { create,deletpenumpang,GetAllpenumpang, getpenumpangByID, updatepenumpang } from "../controllers/penumpang.controller.js"

const router = express.Router()
router.post('/create',create)
router.get('/get-all', GetAllpenumpang)
router.get('/get/:id', getpenumpangByID)
router.put('/update/:id', updatepenumpang)
router.delete('/delete/:id', deletpenumpang)

export default router