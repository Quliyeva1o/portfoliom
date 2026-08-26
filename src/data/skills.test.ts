import { skillCategories } from './skills'

describe('skills data', () => {
  it('has exactly the seven CV categories', () => {
    expect(skillCategories.map((c) => c.label)).toEqual([
      'Frontend',
      'UI / Styling',
      'State Management',
      'Backend / Runtime',
      'Data',
      'API / Integration',
      'Tools',
    ])
  })

  it('lists React.js and Next.js under Frontend', () => {
    const frontend = skillCategories.find((c) => c.label === 'Frontend')
    expect(frontend?.items).toEqual(
      expect.arrayContaining(['React.js', 'Next.js', 'TypeScript']),
    )
  })
})
