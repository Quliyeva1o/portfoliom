import { workCategories } from '@/data/work'
import { SectionHeading } from '@/components/ui/SectionHeading/SectionHeading'
import { ProjectShowcase } from '@/components/ui/ProjectShowcase/ProjectShowcase'
import styles from './Projects.module.scss'

export function Projects() {
  return (
    <section id="work" className={styles.section} aria-label="Selected work">
      <SectionHeading eyebrow="04" title="Selected Work" />
      {workCategories.map((category) => (
        <ProjectShowcase category={category} key={category.id} />
      ))}
    </section>
  )
}
