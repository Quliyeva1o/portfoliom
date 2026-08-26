export interface ExperiencePhase {
  title: string
  period: string
  points: string[]
}

export interface ExperienceEntry {
  id: string
  company: string
  companyTagline: string
  role: string
  period?: string
  summary: string
  points?: string[]
  phases?: ExperiencePhase[]
  tech: string[]
  type: 'corporate' | 'freelance'
}

export const experience: ExperienceEntry[] = [
  {
    id: 'siesco',
    company: 'SIESCO',
    companyTagline: 'Software Solutions',
    role: 'Front-End Developer',
    summary:
      'Siesco delivers digital transformation, web and management systems, mobile applications, SEO/SMM and AI solutions for corporate clients.',
    points: [
      'Built front-end interfaces as part of Siesco’s digital transformation and web/management-system projects.',
    ],
    tech: [],
    type: 'corporate',
  },
  {
    id: 'openthic',
    company: 'OPENTHIC',
    companyTagline: 'AI & Automation',
    role: 'Front-End Developer',
    summary:
      'Openthic builds AI-powered web applications for a global Agile team, pairing scalable interfaces with AI and analytics APIs.',
    points: [
      'Developed AI-powered web applications end to end.',
      'Built scalable UIs with React and Next.js.',
      'Integrated AI and analytics APIs into product interfaces.',
      'Contributed to automation and intelligent decision-making features.',
      'Worked within a global Agile team.',
    ],
    tech: ['React', 'Next.js', 'AI APIs', 'Analytics APIs'],
    type: 'corporate',
  },
  {
    id: 'qmeter',
    company: 'QMETER',
    companyTagline: 'Customer Feedback Platform',
    role: 'Front-End Developer',
    summary:
      'Qmeter is an enterprise customer experience and satisfaction management platform providing real-time feedback and insights.',
    phases: [
      {
        title: 'Intern',
        period: 'Jul 2024 – Oct 2024',
        points: ['Worked on core features', 'Next.js', 'Responsive UI', 'Bug fixing'],
      },
      {
        title: 'Full-time',
        period: 'Oct 2024 – Mar 2025',
        points: ['Developed major modules', 'API integrations', 'Performance improvements'],
      },
      {
        title: 'Hybrid',
        period: 'Mar 2025 – Jul 2025',
        points: [
          'Optimization',
          'New features',
          'Translation / multilingual functionality',
          'Accessibility',
          'Agile/Scrum',
          'Jira',
        ],
      },
    ],
    tech: ['Next.js', 'REST API', 'Responsive UI'],
    type: 'corporate',
  },
  {
    id: 'nmr',
    company: 'NMR Council of Trade Unions',
    companyTagline: 'Freelance',
    role: 'Front-End Developer — Freelance',
    summary: 'Freelance engagement building a dynamic, UX-focused web application.',
    points: [
      'Developed a dynamic web application.',
      'UX-focused implementation.',
      'Responsive design.',
      'Performance optimization.',
      'Implemented features based on user feedback.',
    ],
    tech: [],
    type: 'freelance',
  },
]
