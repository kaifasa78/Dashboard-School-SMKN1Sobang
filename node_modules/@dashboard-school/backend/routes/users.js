import { Router } from 'express'
import md5 from 'md5'
import pool from '../db.js'

const router = Router()

const ROLE_LABELS = { admin: 'Admin', guru: 'Guru', siswa: 'Siswa' }

// GET /api/users — list all users (exclude password)
router.get('/', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT id, username, name, role, created_at FROM users ORDER BY created_at DESC')
        res.json(rows)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

// GET /api/users/:id
router.get('/:id', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT id, username, name, role, created_at FROM users WHERE id = ?', [req.params.id])
        if (!rows.length) return res.status(404).json({ error: 'User not found' })
        res.json(rows[0])
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

// POST /api/users — create new user
router.post('/', async (req, res) => {
    try {
        const { username, password, name, role } = req.body
        if (!username || !password) {
            return res.status(400).json({ error: 'Username dan password wajib diisi' })
        }

        // Check for duplicate username
        const [existing] = await pool.query('SELECT id FROM users WHERE username = ?', [username])
        if (existing.length > 0) {
            return res.status(409).json({ error: 'Username sudah digunakan' })
        }

        const passwordHash = md5(password)
        const validRole = ['admin', 'guru', 'siswa'].includes(role) ? role : 'guru'

        const [result] = await pool.query(
            'INSERT INTO users (username, password, name, role) VALUES (?, ?, ?, ?)',
            [username, passwordHash, name || username, validRole]
        )

        res.status(201).json({
            id: result.insertId,
            username,
            name: name || username,
            role: validRole,
        })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

// PUT /api/users/:id — update user (optionally change password)
router.put('/:id', async (req, res) => {
    try {
        const { username, password, name, role } = req.body

        // Check if username is taken by another user
        if (username) {
            const [existing] = await pool.query('SELECT id FROM users WHERE username = ? AND id != ?', [username, req.params.id])
            if (existing.length > 0) {
                return res.status(409).json({ error: 'Username sudah digunakan' })
            }
        }

        const validRole = ['admin', 'guru', 'siswa'].includes(role) ? role : undefined

        if (password) {
            // Update with new password
            await pool.query(
                'UPDATE users SET username = COALESCE(?, username), password = ?, name = COALESCE(?, name), role = COALESCE(?, role) WHERE id = ?',
                [username, md5(password), name, validRole, req.params.id]
            )
        } else {
            // Update without changing password
            await pool.query(
                'UPDATE users SET username = COALESCE(?, username), name = COALESCE(?, name), role = COALESCE(?, role) WHERE id = ?',
                [username, name, validRole, req.params.id]
            )
        }

        const [rows] = await pool.query('SELECT id, username, name, role, created_at FROM users WHERE id = ?', [req.params.id])
        res.json(rows[0])
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

// DELETE /api/users/:id — delete user (prevent deleting last admin)
router.delete('/:id', async (req, res) => {
    try {
        // Check if this is the last admin
        const [user] = await pool.query('SELECT role FROM users WHERE id = ?', [req.params.id])
        if (user.length && user[0].role === 'admin') {
            const [adminCount] = await pool.query("SELECT COUNT(*) as count FROM users WHERE role = 'admin'")
            if (adminCount[0].count <= 1) {
                return res.status(400).json({ error: 'Tidak dapat menghapus admin terakhir' })
            }
        }

        await pool.query('DELETE FROM users WHERE id = ?', [req.params.id])
        res.json({ success: true })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

export default router
