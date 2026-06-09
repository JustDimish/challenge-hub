import { useState, useEffect } from 'react'
import { CATEGORIES } from '../constants'
import styles from './Stats.module.css'

function getLastEightWeeks() {
  const weeks = []
  const now = new Date()
  for (let i = 7; i >= 0; i--) {
    const d = new Date(now)
    d.setDate(d.getDate() - i * 7)
    const year = d.getFullYear()
    const week = String(getWeekNumber(d)).padStart(2, '0')
    weeks.push(`${year}-W${week}`)
  }
  return weeks
}

function getWeekNumber(d) {
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()))
  date.setUTCDate(date.getUTCDate() + 4 - (date.getUTCDay() || 7))
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1))
  return Math.ceil((((date - yearStart) / 86400000) + 1) / 7)
}

export default function Stats() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/stats')
      .then(r => r.json())
      .then(d => { setData(d); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  if (loading) return <p className={styles.empty}>Loading...</p>
  if (!data) return <p className={styles.empty}>Failed to load stats.</p>

  const weeks = getLastEightWeeks()
  const weekMap = Object.fromEntries((data.weekly ?? []).map(w => [w.week, w.count]))
  const maxWeekCount = Math.max(...weeks.map(w => weekMap[w] ?? 0), 1)

  return (
    <div className={styles.page}>
      <h1>Statistics</h1>

      <div className={styles.cards}>
        <div className={styles.card}>
          <span className={styles.cardNum}>{data.total}</span>
          <span className={styles.cardLabel}>Challenges Created</span>
        </div>
        <div className={styles.card}>
          <span className={styles.cardNum}>{data.completed}</span>
          <span className={styles.cardLabel}>Completed</span>
        </div>
        <div className={styles.card}>
          <span className={styles.cardNum}>{data.rate}%</span>
          <span className={styles.cardLabel}>Completion Rate</span>
        </div>
      </div>

      <section className={styles.section}>
        <h2>Category Breakdown</h2>
        {data.categories.length === 0 && <p className={styles.empty}>No challenges yet.</p>}
        <div className={styles.catList}>
          {data.categories.map(c => {
            const meta = CATEGORIES[c.category] ?? CATEGORIES.Personal
            return (
              <div key={c.category} className={styles.catRow}>
                <span className={styles.catEmoji}>{meta.emoji}</span>
                <span className={styles.catName}>{c.category}</span>
                <div className={styles.catBar}>
                  <div
                    className={styles.catFill}
                    style={{
                      width: `${Math.min((c.count / (data.total || 1)) * 100, 100)}%`,
                      background: meta.color,
                    }}
                  />
                </div>
                <span className={styles.catCount}>{c.count}</span>
              </div>
            )
          })}
        </div>
      </section>

      <section className={styles.section}>
        <h2>Progress Activity (last 8 weeks)</h2>
        <div className={styles.chart}>
          {weeks.map(w => {
            const count = weekMap[w] ?? 0
            const h = maxWeekCount > 0 ? Math.round((count / maxWeekCount) * 100) : 0
            const label = `W${w.split('-W')[1]}`
            return (
              <div key={w} className={styles.bar}>
                <span className={styles.barCount}>{count > 0 ? count : ''}</span>
                <div className={styles.barFill} style={{ height: `${Math.max(h, count > 0 ? 4 : 0)}%` }} />
                <span className={styles.barLabel}>{label}</span>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
