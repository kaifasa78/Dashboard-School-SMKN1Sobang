import { Router } from 'express'
import db from '../db.js'

const router = Router()

// GET /api/alumni
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM alumni ORDER BY graduation_year DESC, name ASC')
        const mapped = rows.map((r) => ({
            id: r.id,
            name: r.name,
            graduationYear: r.graduation_year,
            job: r.job,
            phone: r.phone,
        }))
        res.json(mapped)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

// POST /api/alumni
router.post('/', async (req, res) => {
    try {
        const { name, graduationYear, job, phone } = req.body
        const [result] = await db.query(
            'INSERT INTO alumni (name, graduation_year, job, phone) VALUES (?, ?, ?, ?)',
            [name, graduationYear, job, phone || null]
        )
        res.status(201).json({ id: result.insertId, name, graduationYear, job, phone })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

// DELETE /api/alumni/:id
router.delete('/:id', async (req, res) => {
    try {
        await db.query('DELETE FROM alumni WHERE id = ?', [req.params.id])
        res.json({ success: true })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

export default router
