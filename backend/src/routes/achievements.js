const express = require('express')
const db = require('../db')

const router = express.Router()

router.get('/', (req, res) => {
  const rows = db.prepare(`
    SELECT a.*, c.title as challenge_title, c.category
    FROM achievements a
    JOIN challenges c ON c.id = a.challenge_id
    ORDER BY a.unlocked_at DESC
  `).all()
  res.json(rows)
})

module.exports = router
