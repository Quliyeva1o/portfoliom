import { SectionHeading } from '@/components/ui/SectionHeading/SectionHeading'
import { RevealText } from '@/components/ui/RevealText/RevealText'
import styles from './About.module.scss'

export function About() {
  return (
    <section id="about" className={styles.section} aria-label="About">
      <SectionHeading eyebrow="01" title="About" />
      <RevealText as="p" className={styles.lead}>
        A Front-End Developer focused on React.js, Next.js and AI-driven web
        applications.
      </RevealText>
      <div className={styles.body}>
        <p>
          Rəna builds <span className={styles.highlight}>responsive, user-friendly interfaces</span>{' '}
          and integrates them with real APIs — moving between corporate and freelance
          projects across React and Next.js codebases.
        </p>
        <p>
          Her work spans <span className={styles.highlight}>UX/UI and performance optimization</span>,
          accessibility, and AI-powered web applications, developed within Agile/Scrum
          teams using tools like Jira.
        </p>
        <p>
          She approaches problems with{' '}
          <span className={styles.highlight}>adaptability, planning and responsibility</span> —
          traits that show up as much in how she scopes a feature as in how she ships it.
        </p>
      </div>
    </section>
  )
}
