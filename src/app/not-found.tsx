import Link from 'next/link'
import styles from './not-found.module.scss'

export default function NotFound() {
  return (
    <main className={styles.wrap}>
      <p className={styles.code}>404</p>
      <p>This page doesn&apos;t exist.</p>
      <Link href="/" className={styles.link}>
        Back to home
      </Link>
    </main>
  )
}
