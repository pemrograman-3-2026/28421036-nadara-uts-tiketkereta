import express from "express"
import { create,deletstasiun,GetAllstasiun, getstasiunByID, updatestasiun } from "../controllers/stasiun.controller.js"

const router = express.Router()
router.post('/create',create)
router.get('/get-all', GetAllstasiun)
router.get('/get/:id', getstasiunByID)
router.put('/update/:id', updatestasiun)
router.delete('/delete/:id', deletstasiun)

export default router