
import express from 'express'
import cors from 'cors'
import diaryRouter from './routes/diaries.ts'

const app = express()

// Allow frontend to access backend API
app.use(cors({
  origin: 'http://localhost:5175'
}))

app.use(express.json())

app.get('/api/ping', (_req, res) => res.send('pong'))

app.use('/api/diaries', diaryRouter)

const PORT = 3000

app.listen(PORT, () => {
  console.log(`Flight diaries API running on http://localhost:${PORT}`)
})
