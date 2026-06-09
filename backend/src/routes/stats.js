const express = require('express')
const db = require('../db')

const router = express.Router()

router.get('/', (req, res) => {
  const total     = db.prepare('SELECT COUNT(*) as n FROM challenges').get().n
  const completed = db.prepare('SELECT COUNT(*) as n FROM challenges WHERE completed=1').get().n
  const categories = db.prepare('SELECT category, COUNT(*) as count FROM challenges GROUP BY category ORDER BY count DESC').all()
  const weekly = db.prepare(`
    SELECT strftime('%Y-W%W', created_at) as week, COUNT(*) as count
    FROM progress_entries
    WHERE created_at >= date('now', '-56 days')
    GROUP BY week
    ORDER BY week ASC
  `).all()

  res.json({
    total,
    completed,
    rate: total > 0 ? Math.round((completed / total) * 100) : 0,
    categories,
    weekly,
  })
})

module.exports = router
