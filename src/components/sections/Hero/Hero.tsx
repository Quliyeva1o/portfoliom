'use client'

import dynamic from 'next/dynamic'
import { RevealText } from '@/components/ui/RevealText/RevealText'
import { contact } from '@/data/contact'
import styles from './Hero.module.scss'

const HeroScene = dynamic(() => import('@/components/three/HeroScene/HeroScene'), { ssr: false })

export function Hero() {
  return (
    <section id="home" className={styles.section} aria-label="Introduction">
      <div className={styles.grid} aria-hidden="true" />
      <HeroScene />
      <div className={styles.content}>
        <h1 className={styles.nameGroup}>
          <RevealText as="span" className={styles.name}>
            RƏNA
          </RevealText>
          <RevealText as="span" className={styles.name} delay={0.08}>
            QULİYEVA
          </RevealText>
        </h1>
        <RevealText as="p" className={styles.role} delay={0.16}>
          FRONT-END
        </RevealText>
        <RevealText as="p" className={styles.role} delay={0.22}>
          DEVELOPER
        </RevealText>
        <RevealText as="p" className={styles.tagline} delay={0.3}>
          Building modern, responsive and intelligent web experiences with React.js
          and Next.js.
        </RevealText>
      </div>
      <div className={styles.meta}>
        <span className={styles.metaItem}>{contact.location}</span>
        <div className={styles.scrollCue} aria-hidden="true">
          <span>Scroll</span>
          <span className={styles.scrollLine} />
        </div>
      </div>
    </section>
  )
}
