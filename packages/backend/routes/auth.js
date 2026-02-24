import { Router } from 'express'
import md5 from 'md5'
import db from '../db.js'

const router = Router()

// POST /api/auth/login
router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body
        if (!username || !password) {
            return res.status(400).json({ error: 'Username dan password wajib diisi' })
        }

        const passwordHash = md5(password)
        const [rows] = await db.query(
            'SELECT id, username, name, role FROM users WHERE username = ? AND password = ?',
            [username, passwordHash]
        )

        if (rows.length === 0) {
            return res.status(401).json({ error: 'Username atau password salah' })
        }

        const user = rows[0]
        // For MVP we use a simple token (MD5 of username + timestamp)
        const token = md5(user.username + Date.now())

        res.json({
            success: true,
            user: { id: user.id, username: user.username, name: user.name, role: user.role },
            token,
        })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

// GET /api/auth/check — simple auth check (for MVP, just verifies token exists)
router.get('/check', (req, res) => {
    const token = req.headers.authorization?.replace('Bearer ', '')
    if (!token) {
        return res.status(401).json({ loggedIn: false })
    }
    // For MVP, any non-empty token is considered valid
    // In production, you'd verify JWT or session
    res.json({ loggedIn: true })
})

export default router
