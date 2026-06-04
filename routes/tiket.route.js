import multer from "multer"
import express from "express"
import { create, delettiket, GetAlltiket,  gettiketByID, updatetiket } from "../controllers/tiket.controller.js"
import path from "path"

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './uploads')
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname)
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    cb(null, file.fieldname + '-' + uniqueSuffix + ext)
  }
})

const upload = multer({ storage: storage })

const router = express.Router()
router.post('/create',upload.single('image'),create)
router.get('/get-all', GetAlltiket)
router.get('/get/:id', gettiketByID)
router.put('/update/:id', updatetiket)
router.delete('/delete/:id', delettiket)




export default router