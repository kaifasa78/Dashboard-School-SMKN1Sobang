import { Router } from 'express'
import db from '../db.js'

const router = Router()

// GET /api/news — all news, newest first
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM news ORDER BY created_at DESC')
        res.json(rows)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

// GET /api/news/:id
router.get('/:id', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM news WHERE id = ?', [req.params.id])
        if (rows.length === 0) return res.status(404).json({ error: 'Not found' })
        res.json(rows[0])
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

// POST /api/news
router.post('/', async (req, res) => {
    try {
        const { title, content, badge, badgeColor, image } = req.body
        const [result] = await db.query(
            'INSERT INTO news (title, content, badge, badge_color, image) VALUES (?, ?, ?, ?, ?)',
            [title, content, badge || null, badgeColor || null, image || null]
        )
        const [rows] = await db.query('SELECT * FROM news WHERE id = ?', [result.insertId])
        res.status(201).json(rows[0])
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

// PUT /api/news/:id
router.put('/:id', async (req, res) => {
    try {
        const { title, content, badge, badgeColor, image } = req.body
        await db.query(
            'UPDATE news SET title = ?, content = ?, badge = ?, badge_color = ?, image = ? WHERE id = ?',
            [title, content, badge || null, badgeColor || null, image || null, req.params.id]
        )
        const [rows] = await db.query('SELECT * FROM news WHERE id = ?', [req.params.id])
        res.json(rows[0])
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

// DELETE /api/news/:id
router.delete('/:id', async (req, res) => {
    try {
        await db.query('DELETE FROM news WHERE id = ?', [req.params.id])
        res.json({ success: true })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

export default router
