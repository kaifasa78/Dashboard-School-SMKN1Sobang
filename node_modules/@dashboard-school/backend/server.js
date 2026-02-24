import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

import newsRoutes from './routes/news.js'
import ppdbRoutes from './routes/ppdb.js'
import alumniRoutes from './routes/alumni.js'
import profileRoutes from './routes/profile.js'
import authRoutes from './routes/auth.js'
import statsRoutes from './routes/stats.js'
import usersRoutes from './routes/users.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

// Middleware
app.use(cors())
app.use(express.json())

// Request logger
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`)
    next()
})

// Routes
app.use('/api/news', newsRoutes)
app.use('/api/ppdb', ppdbRoutes)
app.use('/api/alumni', alumniRoutes)
app.use('/api/profile', profileRoutes)
app.use('/api/auth', authRoutes)
app.use('/api/stats', statsRoutes)
app.use('/api/users', usersRoutes)

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() })
})

// 404 fallback
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' })
})

// Error handler
app.use((err, req, res, next) => {
    console.error('❌ Server error:', err)
    res.status(500).json({ error: 'Internal server error' })
})

app.listen(PORT, () => {
    console.log(`\n🚀 Backend API running on http://localhost:${PORT}`)
    console.log(`   Health: http://localhost:${PORT}/api/health\n`)
})
