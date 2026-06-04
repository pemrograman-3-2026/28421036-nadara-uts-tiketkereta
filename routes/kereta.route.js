import express from "express"
import { create, deletkereta, GetAllkereta, getkeretaByID, updatekereta } from "../controllers/kereta.controller.js"

const router = express.Router()
router.post('/create',create)
router.get('/get-all', GetAllkereta)
router.get('/get/:id', getkeretaByID)
router.put('/update/:id', updatekereta)
router.delete('/delete/:id', deletkereta)


export default router