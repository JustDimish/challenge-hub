import { useState, useEffect } from 'react'
import AchievementBadge from '../components/AchievementBadge'
import styles from './Achievements.module.css'

const ALL_ACHIEVEMENTS = [
  { code: 'first_step',  title: 'First Step',            description: 'Made your first progress update' },
  { code: 'quarter_way', title: 'Quarter Way There',      description: '25% of the way there' },
  { code: 'halfway',     title: 'Halfway Hero',           description: '50% complete — you\'re halfway!' },
  { code: 'consistent',  title: 'Consistent Contributor', description: 'Logged 10 progress updates' },
  { code: 'conqueror',   title: 'Challenge Conqueror',    description: 'Completed a challenge!' },
]

export default function Achievements() {
  const [achievements, setAchievements] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/achievements')
      .then(r => r.json())
      .then(data => { setAchievements(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  const unlockedCodes = new Set(achievements.map(a => a.code))

  return (
    <div className={styles.page}>
      <h1>Achievements</h1>
      <p className={styles.sub}>{achievements.length} unlocked</p>

      {loading && <p className={styles.empty}>Loading...</p>}

      {achievements.length > 0 && (
        <section className={styles.section}>
          <h2>Unlocked</h2>
          <div className={styles.list}>
            {achievements.map(a => <AchievementBadge key={a.id} achievement={a} />)}
          </div>
        </section>
      )}

      <section className={styles.section}>
        <h2>All Achievements</h2>
        <div className={styles.list}>
          {ALL_ACHIEVEMENTS.filter(a => !unlockedCodes.has(a.code)).map(a => (
            <div key={a.code} className={styles.locked}>
              <AchievementBadge achievement={a} />
            </div>
          ))}
          {ALL_ACHIEVEMENTS.every(a => unlockedCodes.has(a.code)) && (
            <p className={styles.empty}>You've unlocked everything! 🎉</p>
          )}
        </div>
      </section>
    </div>
  )
}
