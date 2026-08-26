import styles from './SectionHeading.module.scss'

interface SectionHeadingProps {
  eyebrow: string
  title: string
}

export function SectionHeading({ eyebrow, title }: SectionHeadingProps) {
  return (
    <div className={styles.wrap}>
      <span className={styles.eyebrow} aria-hidden="true">
        {eyebrow}
      </span>
      <h2 className={styles.title}>{title}</h2>
    </div>
  )
}
