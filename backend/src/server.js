import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import authRoutes from './routes/authRoutes.js'
import machineRoutes from './routes/machineRoutes.js'
import defectRoutes from './routes/defectRoutes.js'
import sessionRoutes from './routes/sessionRoutes.js'
import defectLogRoutes from './routes/defectLogRoutes.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:3000'

// Middleware
app.use(cors({
  origin: CORS_ORIGIN,
  credentials: true
}))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/machines', machineRoutes)
app.use('/api/defects', defectRoutes)
app.use('/api/session', sessionRoutes)
app.use('/api/defect-logs', defectLogRoutes)

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ error: 'Something went wrong!' })
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
  console.log(`CORS origin: ${CORS_ORIGIN}`)
})
