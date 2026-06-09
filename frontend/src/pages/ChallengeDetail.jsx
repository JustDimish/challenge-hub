import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import ProgressBar from '../components/ProgressBar'
import MilestoneList from '../components/MilestoneList'
import AchievementBadge from '../components/AchievementBadge'
import { CATEGORIES, pct } from '../constants'
import styles from './ChallengeDetail.module.css'

export default function ChallengeDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [challenge, setChallenge] = useState(null)
  const [history, setHistory] = useState([])
  const [newAchievements, setNewAchievements] = useState([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState({ amount: '', note: '' })
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    Promise.all([
      fetch(`/api/challenges/${id}`).then(r => r.json()),
      fetch(`/api/challenges/${id}/progress`).then(r => r.json()),
    ]).then(([c, h]) => {
      setChallenge(c); setHistory(h); setLoading(false)
    }).catch(() => setLoading(false))
  }, [id])

  async function handleProgress(e) {
    e.preventDefault()
    if (!form.amount) return
    setSubmitting(true)
    const res = await fetch(`/api/challenges/${id}/progress`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount: Number(form.amount), note: form.note }),
    })
    if (res.ok) {
      const data = await res.json()
      setChallenge(data.challenge)
      setHistory(prev => [data.entry, ...prev])
      setNewAchievements(data.newAchievements)
      setForm({ amount: '', note: '' })
    }
    setSubmitting(false)
  }

  async function handleDelete() {
    if (!confirm('Delete this challenge and all its progress?')) return
    await fetch(`/api/challenges/${id}`, { method: 'DELETE' })
    navigate('/')
  }

  if (loading) return <p className={styles.empty}>Loading...</p>
  if (!challenge || challenge.error) return <p className={styles.empty}>Not found. <Link to='/'>Back</Link></p>

  const meta    = CATEGORIES[challenge.category] ?? CATEGORIES.Personal
  const percent = pct(challenge.current, challenge.target)

  return (
    <div className={styles.page}>
      <Link to='/' className={styles.back}>← Back</Link>

      {newAchievements.length > 0 && (
        <div className={styles.toast}>
          🎉 Achievement unlocked: <strong>{newAchievements.map(a => a.title).join(', ')}</strong>
        </div>
      )}

      <div className={styles.header}>
        <div>
          <div className={styles.meta}>
            <span className={styles.emoji}>{meta.emoji}</span>
            <span className={styles.category} style={{ color: meta.color }}>{challenge.category}</span>
            {challenge.completed ? <span className={styles.completedBadge}>Completed</span> : null}
          </div>
          <h1 className={styles.title}>{challenge.title}</h1>
          {challenge.end_date && (
            <p className={styles.deadline}>Deadline: {new Date(challenge.end_date).toLocaleDateString()}</p>
          )}
        </div>
        <button className={styles.deleteBtn} onClick={handleDelete}>Delete</button>
      </div>

      <div className={styles.progressSection}>
        <div className={styles.counts}>
          <span className={styles.current}>{challenge.current}</span>
          <span className={styles.slash}>/</span>
          <span className={styles.target}>{challenge.target} {challenge.unit}</span>
          <span className={styles.pct}>{percent}%</span>
        </div>
        <ProgressBar value={percent} color={meta.color} height={12} />
      </div>

      <div className={styles.panels}>
        <div className={styles.panel}>
          <h2>Milestones</h2>
          <MilestoneList target={challenge.target} current={challenge.current} unit={challenge.unit} />
        </div>

        {!challenge.completed && (
          <div className={styles.panel}>
            <h2>Add Progress</h2>
            <form className={styles.form} onSubmit={handleProgress}>
              <input
                type='number'
                min='1'
                required
                placeholder='Amount'
                value={form.amount}
                onChange={e => setForm(f => ({ ...f, amount: e.target.value }))}
              />
              <input
                placeholder='Notes (optional)'
                value={form.note}
                onChange={e => setForm(f => ({ ...f, note: e.target.value }))}
              />
              <button type='submit' disabled={submitting}>
                {submitting ? 'Saving…' : '+ Log Progress'}
              </button>
            </form>
          </div>
        )}
      </div>

      <div className={styles.section}>
        <h2>Progress History</h2>
        {history.length === 0 && <p className={styles.empty}>No progress logged yet.</p>}
        <ul className={styles.historyList}>
          {history.map(e => (
            <li key={e.id} className={styles.historyItem}>
              <span className={styles.amount}>+{e.amount} {challenge.unit}</span>
              <span className={styles.note}>{e.note || ''}</span>
              <span className={styles.date}>{new Date(e.created_at).toLocaleDateString()}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
