import { contact } from '@/data/contact'
import styles from './Footer.module.scss'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={styles.identity}>
        <span className={styles.name}>Rəna Quliyeva</span>
        <span className={styles.role}>Front-End Developer</span>
        <span className={styles.location}>{contact.location}</span>
        <span className={styles.role}>&copy; {year}</span>
      </div>
      <div className={styles.links}>
        <a className={styles.link} href={contact.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a className={styles.link} href={contact.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a className={styles.link} href={`mailto:${contact.email}`}>
          Email
        </a>
      </div>
    </footer>
  )
}
