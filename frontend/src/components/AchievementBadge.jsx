import { ACHIEVEMENT_META } from '../constants'
import styles from './AchievementBadge.module.css'

export default function AchievementBadge({ achievement }) {
  const meta = ACHIEVEMENT_META[achievement.code] ?? { emoji: '🎖️' }
  return (
    <div className={styles.badge}>
      <span className={styles.emoji}>{meta.emoji}</span>
      <div className={styles.info}>
        <span className={styles.title}>{achievement.title}</span>
        <span className={styles.desc}>{achievement.description}</span>
        {achievement.challenge_title && (
          <span className={styles.from}>— {achievement.challenge_title}</span>
        )}
      </div>
    </div>
  )
}
