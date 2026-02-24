import { Router } from 'express'
import db from '../db.js'

const router = Router()

// GET /api/profile
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM profile WHERE id = 1')
        if (rows.length === 0) return res.json({})
        const row = rows[0]
        res.json({
            schoolName: row.school_name,
            visi: row.visi,
            misi: typeof row.misi === 'string' ? JSON.parse(row.misi) : row.misi,
            history: row.history,
            principalName: row.principal_name,
            principalTitle: row.principal_title,
            principalMessage: row.principal_message,
        })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

// PUT /api/profile
router.put('/', async (req, res) => {
    try {
        const { schoolName, visi, misi, history, principalName, principalTitle, principalMessage } = req.body
        await db.query(
            `INSERT INTO profile (id, school_name, visi, misi, history, principal_name, principal_title, principal_message)
             VALUES (1, ?, ?, ?, ?, ?, ?, ?)
             ON DUPLICATE KEY UPDATE
             school_name = VALUES(school_name), visi = VALUES(visi), misi = VALUES(misi),
             history = VALUES(history), principal_name = VALUES(principal_name),
             principal_title = VALUES(principal_title), principal_message = VALUES(principal_message)`,
            [schoolName, visi, JSON.stringify(misi), history, principalName, principalTitle, principalMessage]
        )
        res.json({ success: true })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

export default router
