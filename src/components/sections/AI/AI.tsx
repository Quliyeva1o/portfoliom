import styles from './AI.module.scss'

const POINTS = [
  {
    title: 'AI-powered web applications',
    body: 'Built front-end applications at Openthic designed around AI-driven functionality.',
  },
  {
    title: 'AI and analytics API integration',
    body: 'Connected React/Next.js interfaces to AI and analytics APIs to surface model output as usable UI.',
  },
  {
    title: 'Scalable interfaces',
    body: 'Built UIs with React and Next.js that scale alongside automation and intelligent decision-making features.',
  },
  {
    title: 'Global Agile collaboration',
    body: 'Worked within a global Agile team shipping AI-driven product features.',
  },
]

export function AI() {
  return (
    <section id="ai" className={styles.section} aria-label="AI and frontend development">
      <p className={styles.headline}>AI × FRONTEND</p>
      <div className={styles.grid}>
        {POINTS.map((point) => (
          <div className={styles.point} key={point.title}>
            <p className={styles.pointTitle}>{point.title}</p>
            <p>{point.body}</p>
          </div>
        ))}
      </div>
      <p className={styles.disclaimer}>
        Front-End Developer with hands-on experience building AI-powered web
        applications — not a machine learning research role.
      </p>
    </section>
  )
}
