const express = require('express')
const db = require('../db')

const router = express.Router()

const ACHIEVEMENT_DEFS = [
  { code: 'first_step',  title: 'First Step',            description: 'Made your first progress update' },
  { code: 'quarter_way', title: 'Quarter Way There',      description: '25% of the way there' },
  { code: 'halfway',     title: 'Halfway Hero',           description: '50% complete — you\'re halfway!' },
  { code: 'consistent',  title: 'Consistent Contributor', description: 'Logged 10 progress updates' },
  { code: 'conqueror',   title: 'Challenge Conqueror',    description: 'Completed the challenge!' },
]

function unlockAchievements(challengeId) {
  const challenge = db.prepare('SELECT * FROM challenges WHERE id = ?').get(challengeId)
  const entryCount = db.prepare('SELECT COUNT(*) as cnt FROM progress_entries WHERE challenge_id = ?').get(challengeId).cnt
  const pct = challenge.current / challenge.target

  const conditions = {
    first_step:  entryCount >= 1,
    quarter_way: pct >= 0.25,
    halfway:     pct >= 0.5,
    consistent:  entryCount >= 10,
    conqueror:   challenge.completed === 1,
  }

  const newlyUnlocked = []
  for (const def of ACHIEVEMENT_DEFS) {
    if (!conditions[def.code]) continue
    try {
      const info = db.prepare(
        'INSERT INTO achievements (challenge_id, code, title, description) VALUES (?, ?, ?, ?)'
      ).run(challengeId, def.code, def.title, def.description)
      newlyUnlocked.push({ id: info.lastInsertRowid, ...def, challenge_id: challengeId })
    } catch {
      // UNIQUE constraint → already unlocked, skip
    }
  }
  return newlyUnlocked
}

router.get('/', (req, res) => {
  const rows = db.prepare('SELECT * FROM challenges ORDER BY completed ASC, created_at DESC').all()
  res.json(rows)
})

router.post('/', (req, res) => {
  const { title, category, target, unit, end_date } = req.body
  if (!title || !target || !unit) return res.status(400).json({ error: 'title, target, unit are required' })

  const info = db.prepare(
    'INSERT INTO challenges (title, category, target, unit, end_date) VALUES (?, ?, ?, ?, ?)'
  ).run(title, category ?? 'Personal', target, unit, end_date ?? null)

  res.status(201).json(db.prepare('SELECT * FROM challenges WHERE id = ?').get(info.lastInsertRowid))
})

router.get('/:id', (req, res) => {
  const row = db.prepare('SELECT * FROM challenges WHERE id = ?').get(req.params.id)
  if (!row) return res.status(404).json({ error: 'Not found' })
  res.json(row)
})

router.put('/:id', (req, res) => {
  const { title, category, target, unit, end_date } = req.body
  const existing = db.prepare('SELECT * FROM challenges WHERE id = ?').get(req.params.id)
  if (!existing) return res.status(404).json({ error: 'Not found' })

  db.prepare(
    'UPDATE challenges SET title=?, category=?, target=?, unit=?, end_date=? WHERE id=?'
  ).run(
    title ?? existing.title,
    category ?? existing.category,
    target ?? existing.target,
    unit ?? existing.unit,
    end_date !== undefined ? end_date : existing.end_date,
    req.params.id
  )
  res.json(db.prepare('SELECT * FROM challenges WHERE id = ?').get(req.params.id))
})

router.delete('/:id', (req, res) => {
  const info = db.prepare('DELETE FROM challenges WHERE id = ?').run(req.params.id)
  if (info.changes === 0) return res.status(404).json({ error: 'Not found' })
  res.json({ deleted: true })
})

router.get('/:id/progress', (req, res) => {
  const rows = db.prepare(
    'SELECT * FROM progress_entries WHERE challenge_id = ? ORDER BY created_at DESC'
  ).all(req.params.id)
  res.json(rows)
})

router.post('/:id/progress', (req, res) => {
  const { amount, note } = req.body
  if (!amount || amount <= 0) return res.status(400).json({ error: 'amount must be > 0' })

  const challenge = db.prepare('SELECT * FROM challenges WHERE id = ?').get(req.params.id)
  if (!challenge) return res.status(404).json({ error: 'Challenge not found' })

  const info = db.prepare(
    'INSERT INTO progress_entries (challenge_id, amount, note) VALUES (?, ?, ?)'
  ).run(req.params.id, amount, note ?? null)

  const newCurrent = Math.min(challenge.current + amount, challenge.target)
  const completed = newCurrent >= challenge.target ? 1 : 0
  db.prepare('UPDATE challenges SET current=?, completed=? WHERE id=?').run(newCurrent, completed, req.params.id)

  const newAchievements = unlockAchievements(req.params.id)
  const entry = db.prepare('SELECT * FROM progress_entries WHERE id = ?').get(info.lastInsertRowid)
  const updated = db.prepare('SELECT * FROM challenges WHERE id = ?').get(req.params.id)

  res.status(201).json({ entry, challenge: updated, newAchievements })
})

module.exports = router
