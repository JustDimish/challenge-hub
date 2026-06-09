import { Link } from 'react-router-dom'
import ProgressBar from './ProgressBar'
import { CATEGORIES, getMilestones, pct } from '../constants'
import styles from './ChallengeCard.module.css'

export default function ChallengeCard({ challenge }) {
  const { id, title, category, target, current, unit, completed } = challenge
  const meta = CATEGORIES[category] ?? CATEGORIES.Personal
  const percent = pct(current, target)
  const milestones = getMilestones(target, current)
  const next = milestones.find(m => !m.reached)

  return (
    <Link to={`/challenges/${id}`} className={`${styles.card} ${completed ? styles.done : ''}`}>
      <div className={styles.top}>
        <span className={styles.emoji}>{meta.emoji}</span>
        <span className={styles.category} style={{ color: meta.color }}>{category}</span>
        {completed && <span className={styles.badge}>Completed</span>}
      </div>
      <h3 className={styles.title}>{title}</h3>
      <div className={styles.count}>
        <span className={styles.current}>{current}</span>
        <span className={styles.slash}>/</span>
        <span className={styles.target}>{target} {unit}</span>
      </div>
      <ProgressBar value={percent} color={meta.color} />
      <div className={styles.foot}>
        <span className={styles.pct}>{percent}%</span>
        {next && <span className={styles.next}>Next: {next.value} {unit}</span>}
      </div>
    </Link>
  )
}
