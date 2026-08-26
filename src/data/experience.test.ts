import { experience } from './experience'

describe('experience data', () => {
  it('lists exactly the four CV employers in CV order', () => {
    expect(experience.map((e) => e.company)).toEqual([
      'SIESCO',
      'OPENTHIC',
      'QMETER',
      'NMR Council of Trade Unions',
    ])
  })

  it('gives Qmeter a three-phase progression matching the CV dates', () => {
    const qmeter = experience.find((e) => e.company === 'QMETER')
    expect(qmeter?.phases?.map((p) => p.title)).toEqual([
      'Intern',
      'Full-time',
      'Hybrid',
    ])
    expect(qmeter?.phases?.[0].period).toBe('Jul 2024 – Oct 2024')
    expect(qmeter?.phases?.[2].period).toBe('Mar 2025 – Jul 2025')
  })

  it('never invents a period for entries the CV gives no dates for', () => {
    const siesco = experience.find((e) => e.company === 'SIESCO')
    const openthic = experience.find((e) => e.company === 'OPENTHIC')
    const nmr = experience.find((e) => e.company === 'NMR Council of Trade Unions')
    expect(siesco?.period).toBeUndefined()
    expect(openthic?.period).toBeUndefined()
    expect(nmr?.period).toBeUndefined()
  })
})
