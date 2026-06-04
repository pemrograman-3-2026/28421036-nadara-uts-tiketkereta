import express from "express"
import { create, deletjadwal, GetAlljadwal, getjadwalByID, updatejadwal } from "../controllers/jadwal.controller.js"

const router = express.Router()
router.post('/create', create)
router.get('/get-all', GetAlljadwal)
router.get('/get/:id', getjadwalByID)
router.put('/update/:id', updatejadwal)
router.delete('/delete/:id', deletjadwal)


export default router