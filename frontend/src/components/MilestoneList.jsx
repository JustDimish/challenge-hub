import { getMilestones } from '../constants'
import styles from './MilestoneList.module.css'

export default function MilestoneList({ target, current, unit }) {
  const milestones = getMilestones(target, current)
  return (
    <ul className={styles.list}>
      {milestones.map((m, i) => (
        <li key={i} className={`${styles.item} ${m.reached ? styles.reached : ''}`}>
          <span className={styles.icon}>{m.reached ? '✓' : '◇'}</span>
          <span>{m.value} {unit}</span>
        </li>
      ))}
    </ul>
  )
}
