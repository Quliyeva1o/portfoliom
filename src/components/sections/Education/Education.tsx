import { education } from '@/data/education'
import { SectionHeading } from '@/components/ui/SectionHeading/SectionHeading'
import styles from './Education.module.scss'

export function Education() {
  return (
    <section id="education" className={styles.section} aria-label="Education">
      <SectionHeading eyebrow="05" title="Education" />
      <div className={styles.list}>
        {education.map((entry) => (
          <div className={styles.entry} key={entry.institution}>
            <div>
              <p className={styles.institution}>{entry.institution}</p>
              <p className={styles.program}>{entry.program}</p>
            </div>
            <span className={styles.period}>{entry.period}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
