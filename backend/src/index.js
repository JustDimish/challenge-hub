const express = require('express')
const cors = require('cors')
const challengesRouter    = require('./routes/challenges')
const achievementsRouter  = require('./routes/achievements')
const statsRouter         = require('./routes/stats')

const app  = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json())

app.use('/api/challenges',   challengesRouter)
app.use('/api/achievements', achievementsRouter)
app.use('/api/stats',        statsRouter)
app.get('/api/health', (_req, res) => res.json({ ok: true }))

app.listen(PORT, () => console.log(`Backend → http://localhost:${PORT}`))
