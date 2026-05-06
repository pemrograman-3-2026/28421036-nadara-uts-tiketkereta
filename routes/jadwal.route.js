import express from "express"
import { create, getById } from "../controllers/jadwal.controller.js"

const router = express.Router()
router.post('/create',create)
router.post('/getById',getById)



export default router