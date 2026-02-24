import { Router } from 'express'
import db from '../db.js'

const router = Router()

// GET /api/ppdb — all applicants
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM ppdb ORDER BY created_at DESC')
        // Map snake_case to camelCase for frontend
        const mapped = rows.map(mapRow)
        res.json(mapped)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

// GET /api/ppdb/search?regNumber=PPDB-2026-00001
router.get('/search', async (req, res) => {
    try {
        const { regNumber } = req.query
        const [rows] = await db.query('SELECT * FROM ppdb WHERE reg_number = ?', [regNumber])
        if (rows.length === 0) return res.status(404).json({ error: 'Not found' })
        res.json(mapRow(rows[0]))
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

// GET /api/ppdb/:id
router.get('/:id', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM ppdb WHERE id = ?', [req.params.id])
        if (rows.length === 0) return res.status(404).json({ error: 'Not found' })
        res.json(mapRow(rows[0]))
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

// POST /api/ppdb — register new applicant
router.post('/', async (req, res) => {
    try {
        const { name, nik, birthPlace, birthDate, gender, address, schoolOrigin, nisn, avgScore } = req.body

        // Generate registration number
        const [countResult] = await db.query('SELECT COUNT(*) as count FROM ppdb')
        const count = countResult[0].count + 1
        const regNumber = `PPDB-2026-${String(count).padStart(5, '0')}`

        const [result] = await db.query(
            'INSERT INTO ppdb (reg_number, name, nik, birth_place, birth_date, gender, address, school_origin, nisn, avg_score, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)',
            [regNumber, name, nik, birthPlace, birthDate, gender, address, schoolOrigin, nisn, avgScore || null]
        )

        const [rows] = await db.query('SELECT * FROM ppdb WHERE id = ?', [result.insertId])
        res.status(201).json(mapRow(rows[0]))
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

// PUT /api/ppdb/:id/status — update applicant status with optional response
router.put('/:id/status', async (req, res) => {
    try {
        const { status, response } = req.body
        await db.query('UPDATE ppdb SET status = ?, response = ? WHERE id = ?', [status, response || null, req.params.id])
        const [rows] = await db.query('SELECT * FROM ppdb WHERE id = ?', [req.params.id])
        res.json(mapRow(rows[0]))
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

// DELETE /api/ppdb/:id
router.delete('/:id', async (req, res) => {
    try {
        await db.query('DELETE FROM ppdb WHERE id = ?', [req.params.id])
        res.json({ success: true })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

// Map DB row (snake_case) to frontend (camelCase)
function mapRow(row) {
    return {
        id: row.id,
        regNumber: row.reg_number,
        name: row.name,
        nik: row.nik,
        birthPlace: row.birth_place,
        birthDate: row.birth_date,
        gender: row.gender,
        address: row.address,
        schoolOrigin: row.school_origin,
        nisn: row.nisn,
        avgScore: row.avg_score,
        status: row.status,
        response: row.response,
        date: row.created_at,
    }
}

export default router
