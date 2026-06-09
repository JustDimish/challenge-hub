import { useState } from 'react'
import { CATEGORY_NAMES } from '../constants'
import styles from './NewChallengeModal.module.css'

export default function NewChallengeModal({ onClose, onCreate }) {
  const [form, setForm] = useState({
    title: '', category: 'Personal', target: '', unit: '', end_date: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const set = f => e => setForm(prev => ({ ...prev, [f]: e.target.value }))

  async function handleSubmit(e) {
    e.preventDefault()
    if (!form.title || !form.target || !form.unit) return setError('Title, target, and unit are required.')
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/challenges', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, target: Number(form.target) }),
      })
      if (!res.ok) throw new Error('Failed')
      onCreate(await res.json())
      onClose()
    } catch {
      setError('Something went wrong.')
      setLoading(false)
    }
  }

  return (
    <div className={styles.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <h2>New Challenge</h2>
          <button className={styles.close} onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <label>
            Title
            <input required placeholder='e.g. Read 20 Books' value={form.title} onChange={set('title')} />
          </label>
          <div className={styles.row}>
            <label>
              Target
              <input required type='number' min='1' placeholder='20' value={form.target} onChange={set('target')} />
            </label>
            <label>
              Unit
              <input required placeholder='Books' value={form.unit} onChange={set('unit')} />
            </label>
          </div>
          <label>
            Category
            <select value={form.category} onChange={set('category')}>
              {CATEGORY_NAMES.map(c => <option key={c}>{c}</option>)}
            </select>
          </label>
          <label>
            Deadline <span className={styles.opt}>(optional)</span>
            <input type='date' value={form.end_date} onChange={set('end_date')} />
          </label>

          {error && <p className={styles.error}>{error}</p>}

          <div className={styles.actions}>
            <button type='button' className={styles.cancel} onClick={onClose}>Cancel</button>
            <button type='submit' className={styles.submit} disabled={loading}>
              {loading ? 'Creating…' : 'Create Challenge'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
