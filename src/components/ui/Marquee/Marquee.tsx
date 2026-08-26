import styles from './Marquee.module.scss'

export function Marquee({ items }: { items: string[] }) {
  const doubled = [...items, ...items]

  return (
    <div className={styles.viewport}>
      <div className={styles.track}>
        {doubled.map((item, index) => (
          <span className={styles.item} key={`${item}-${index}`}>
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
