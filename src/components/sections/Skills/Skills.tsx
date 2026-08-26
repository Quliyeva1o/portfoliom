import { skillCategories } from '@/data/skills'
import { SectionHeading } from '@/components/ui/SectionHeading/SectionHeading'
import { Marquee } from '@/components/ui/Marquee/Marquee'
import styles from './Skills.module.scss'

const MARQUEE_ITEMS = ['React.js', 'Next.js', 'TypeScript', 'AI APIs', 'REST', 'GraphQL', 'Redux']

export function Skills() {
  return (
    <section id="skills" className={styles.section} aria-label="Skills">
      <SectionHeading eyebrow="03" title="Skills" />
      <div className={styles.categories}>
        {skillCategories.map((category) => (
          <div className={styles.category} key={category.id}>
            <p className={styles.label}>{category.label}</p>
            <ul className={styles.items}>
              {category.items.map((item) => (
                <li className={styles.item} key={item}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className={styles.marqueeWrap}>
        <Marquee items={MARQUEE_ITEMS} />
      </div>
    </section>
  )
}
