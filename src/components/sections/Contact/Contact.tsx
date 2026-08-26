'use client'

import { useState } from 'react'
import { contact } from '@/data/contact'
import { MagneticButton } from '@/components/ui/MagneticButton/MagneticButton'
import { copyToClipboard } from '@/lib/copyToClipboard'
import styles from './Contact.module.scss'

export function Contact() {
  const [copied, setCopied] = useState(false)

  async function handleCopyEmail() {
    const ok = await copyToClipboard(contact.email)
    setCopied(ok)
    if (ok) {
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <section id="contact" className={styles.section} aria-label="Contact">
      <h2 className={styles.headline}>
        LET&apos;S BUILD
        <br />
        SOMETHING
        <br />
        USEFUL.
      </h2>
      <p className={styles.subhead}>
        Have a product, web application or digital experience in mind? Let&apos;s talk.
      </p>
      <div className={styles.actions}>
        <MagneticButton as="a" href={`mailto:${contact.email}`}>
          Email
        </MagneticButton>
        <MagneticButton as="button" onClick={handleCopyEmail}>
          Copy email
        </MagneticButton>
        <MagneticButton as="a" href={contact.linkedin}>
          LinkedIn
        </MagneticButton>
        <MagneticButton as="a" href={contact.github}>
          GitHub
        </MagneticButton>
      </div>
      <p className={styles.feedback} role="status">
        {copied ? 'Email copied to clipboard' : ''}
      </p>
      <p className={styles.phone}>{contact.phone}</p>
    </section>
  )
}
