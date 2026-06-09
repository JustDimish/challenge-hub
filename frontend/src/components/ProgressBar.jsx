import styles from './ProgressBar.module.css'

export default function ProgressBar({ value, color = 'var(--color-primary)', height = 8 }) {
  return (
    <div className={styles.track} style={{ height }}>
      <div
        className={styles.fill}
        style={{ width: `${Math.min(value, 100)}%`, background: color, height }}
      />
    </div>
  )
}
