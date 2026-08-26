'use client'

import gsap from 'gsap'
import { experience } from '@/data/experience'
import { SectionHeading } from '@/components/ui/SectionHeading/SectionHeading'
import { useGsap } from '@/hooks/useGsap'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import styles from './Experience.module.scss'

export function Experience() {
  const reducedMotion = useReducedMotion()

  const scope = useGsap<HTMLElement>((ctx, ref) => {
    if (reducedMotion || !ref.current) return
    const timeline = ref.current.querySelector(`.${styles.timeline}`)
    if (!timeline) return
    gsap.fromTo(
      timeline,
      { borderColor: 'var(--border)' },
      {
        borderColor: 'var(--accent)',
        ease: 'none',
        scrollTrigger: { trigger: timeline, start: 'top 70%', end: 'bottom 80%', scrub: true },
      },
    )
  }, [reducedMotion])

  return (
    <section id="experience" className={styles.section} aria-label="Experience" ref={scope}>
      <SectionHeading eyebrow="02" title="Experience" />
      <div className={styles.timeline}>
        {experience.map((entry) => (
          <div className={styles.entry} key={entry.id}>
            <div className={styles.header}>
              <span className={styles.company}>{entry.company}</span>
              <span className={styles.tagline}>{entry.companyTagline}</span>
            </div>
            <p className={styles.role}>
              {entry.role}
              {entry.period ? ` — ${entry.period}` : ''}
            </p>
            <p className={styles.summary}>{entry.summary}</p>

            {entry.points && (
              <ul className={styles.points}>
                {entry.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}

            {entry.phases && (
              <div className={styles.phases}>
                {entry.phases.map((phase) => (
                  <div className={styles.phase} key={phase.title}>
                    <p>
                      <span className={styles.phaseTitle}>{phase.title}</span>
                      <span className={styles.phasePeriod}>{phase.period}</span>
                    </p>
                    <ul className={styles.points}>
                      {phase.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {entry.tech.length > 0 && (
              <div className={styles.tech}>
                {entry.tech.map((tech) => (
                  <span className={styles.tag} key={tech}>
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
