import { Router } from 'express'
import pool from '../db.js'

const router = Router()

// GET /api/stats — list all stats ordered by sort_order
router.get('/', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM stats ORDER BY sort_order ASC')
        res.json(rows)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

// GET /api/stats/:id — get single stat
router.get('/:id', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM stats WHERE id = ?', [req.params.id])
        if (!rows.length) return res.status(404).json({ error: 'Stat not found' })
        res.json(rows[0])
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

// POST /api/stats — create new stat
router.post('/', async (req, res) => {
    try {
        const { icon, value, label, sort_order } = req.body
        const [result] = await pool.query(
            'INSERT INTO stats (icon, value, label, sort_order) VALUES (?, ?, ?, ?)',
            [icon, value, label, sort_order || 0]
        )
        res.status(201).json({ id: result.insertId, icon, value, label, sort_order: sort_order || 0 })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

// PUT /api/stats/:id — update a stat
router.put('/:id', async (req, res) => {
    try {
        const { icon, value, label, sort_order } = req.body
        await pool.query(
            'UPDATE stats SET icon = ?, value = ?, label = ?, sort_order = ? WHERE id = ?',
            [icon, value, label, sort_order || 0, req.params.id]
        )
        res.json({ success: true })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

// DELETE /api/stats/:id — delete a stat
router.delete('/:id', async (req, res) => {
    try {
        await pool.query('DELETE FROM stats WHERE id = ?', [req.params.id])
        res.json({ success: true })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

export default router
