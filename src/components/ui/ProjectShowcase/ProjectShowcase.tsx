'use client'

import type { WorkCategory } from '@/data/work'
import { useCursor } from '@/components/ui/CustomCursor/CursorContext'
import styles from './ProjectShowcase.module.scss'

export function ProjectShowcase({ category }: { category: WorkCategory }) {
  const { setCursor, resetCursor } = useCursor()

  return (
    <article
      className={styles.panel}
      onMouseEnter={() => setCursor('project', 'VIEW')}
      onMouseLeave={resetCursor}
      aria-label={`${category.title} — work category based on ${category.basedOn}`}
    >
      <div className={styles.info}>
        <span className={styles.number}>{category.number}</span>
        <h3 className={styles.title}>{category.title}</h3>
        <span className={styles.basedOn}>Based on {category.basedOn} experience</span>
        <p className={styles.description}>{category.description}</p>
        <div className={styles.tech}>
          {category.tech.map((tech) => (
            <span className={styles.tag} key={tech}>
              {tech}
            </span>
          ))}
        </div>
      </div>
      <div className={styles.visual} aria-hidden="true">
        <div className={styles.visualLines}>
          <div className={styles.visualBar} />
          <div className={styles.visualBar} />
          <div className={styles.visualBar} />
        </div>
      </div>
    </article>
  )
}
