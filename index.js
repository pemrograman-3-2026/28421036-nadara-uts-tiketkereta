import express from 'express'
import PenumpangRoute from './routes/penumpang.route.js'
import keretaRoute from './routes/kereta.route.js'
import stasiunRoute from './routes/stasiun.route.js'
import tiketnRoute from './routes/tiket.route.js'
import jadwalRoute from './routes/jadwal.route.js'
import userRoute from './routes/user.router.js'
import path from 'path'
import cors from 'cors'


const app = express()
app.use(express.json())
app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true
}))

const imagePath = express.static(path.join(process.cwd(), 'uploads'))
app.use('/image', imagePath)

app.get('/', (req, res) => {
    res.send("Helloworld!")
})

app.use('/penumpang', PenumpangRoute)
app.use('/kereta', keretaRoute)
app.use('/stasiun', stasiunRoute)
app.use('/tiket', tiketnRoute)
app.use('/jadwal', jadwalRoute)
app.use('/user', userRoute)



app.listen(3100, () => {
    console.log('server started')
})