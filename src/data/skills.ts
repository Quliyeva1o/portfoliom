export interface SkillCategory {
  id: string
  label: string
  items: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    items: ['HTML', 'CSS', 'SASS / SCSS', 'JavaScript', 'TypeScript', 'React.js', 'Next.js', 'Vue.js', 'jQuery'],
  },
  {
    id: 'ui-styling',
    label: 'UI / Styling',
    items: ['Tailwind CSS', 'Bootstrap', 'Material UI', 'Ant Design'],
  },
  {
    id: 'state-management',
    label: 'State Management',
    items: ['Redux', 'Redux Toolkit', 'Context API'],
  },
  {
    id: 'backend-runtime',
    label: 'Backend / Runtime',
    items: ['Node.js', 'Express.js'],
  },
  {
    id: 'data',
    label: 'Data',
    items: ['MongoDB'],
  },
  {
    id: 'api-integration',
    label: 'API / Integration',
    items: ['RESTful API', 'GraphQL', 'Axios', 'JSON', 'XML'],
  },
  {
    id: 'tools',
    label: 'Tools',
    items: ['Git', 'NPM'],
  },
]
