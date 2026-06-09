import { useState, useEffect } from 'react'
import ChallengeCard from '../components/ChallengeCard'
import NewChallengeModal from '../components/NewChallengeModal'
import styles from './Dashboard.module.css'

export default function Dashboard() {
  const [challenges, setChallenges] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [filter, setFilter] = useState('active')

  useEffect(() => {
    fetch('/api/challenges')
      .then(r => r.json())
      .then(data => { setChallenges(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  const active    = challenges.filter(c => !c.completed)
  const completed = challenges.filter(c => c.completed)
  const shown     = filter === 'active' ? active : completed

  function handleCreate(newChallenge) {
    setChallenges(prev => [newChallenge, ...prev])
  }

  return (
    <div className={styles.page}>
      <div className={styles.statsBar}>
        <div className={styles.stat}>
          <span className={styles.statNum}>{active.length}</span>
          <span className={styles.statLabel}>Active</span>
        </div>
        <div className={styles.divider} />
        <div className={styles.stat}>
          <span className={styles.statNum}>{completed.length}</span>
          <span className={styles.statLabel}>Completed</span>
        </div>
        <div className={styles.divider} />
        <div className={styles.stat}>
          <span className={styles.statNum}>{challenges.length}</span>
          <span className={styles.statLabel}>Total</span>
        </div>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.tabs}>
          <button
            className={`${styles.tab} ${filter === 'active' ? styles.tabActive : ''}`}
            onClick={() => setFilter('active')}
          >Active ({active.length})</button>
          <button
            className={`${styles.tab} ${filter === 'completed' ? styles.tabActive : ''}`}
            onClick={() => setFilter('completed')}
          >Completed ({completed.length})</button>
        </div>
      </div>

      {loading && <p className={styles.empty}>Loading...</p>}
      {!loading && shown.length === 0 && (
        <p className={styles.empty}>
          {filter === 'active' ? 'No active challenges. Hit + to create one!' : 'No completed challenges yet.'}
        </p>
      )}

      <div className={styles.grid}>
        {shown.map(c => <ChallengeCard key={c.id} challenge={c} />)}
      </div>

      <button className={styles.fab} onClick={() => setShowModal(true)} title='New challenge'>+</button>

      {showModal && (
        <NewChallengeModal onClose={() => setShowModal(false)} onCreate={handleCreate} />
      )}
    </div>
  )
}
