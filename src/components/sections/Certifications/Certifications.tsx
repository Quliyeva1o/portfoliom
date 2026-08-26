import { certifications } from '@/data/certifications'
import { SectionHeading } from '@/components/ui/SectionHeading/SectionHeading'
import styles from './Certifications.module.scss'

export function Certifications() {
  return (
    <section id="certifications" className={styles.section} aria-label="Certifications">
      <SectionHeading eyebrow="06" title="Certifications" />
      <div className={styles.grid}>
        {certifications.map((cert) => (
          <div className={styles.card} key={cert.issuer}>
            <p className={styles.issuer}>{cert.issuer}</p>
            <p className={styles.title}>{cert.title}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
