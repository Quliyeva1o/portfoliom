export interface WorkCategory {
  id: string
  number: string
  title: string
  basedOn: string
  description: string
  tech: string[]
}

export const workCategories: WorkCategory[] = [
  {
    id: 'ai-web-apps',
    number: '01',
    title: 'AI-Powered Web Applications',
    basedOn: 'Openthic',
    description:
      'Scalable React/Next.js interfaces integrated with AI and analytics APIs to support automation and intelligent decision-making.',
    tech: ['React', 'Next.js', 'AI APIs', 'Analytics APIs'],
  },
  {
    id: 'customer-experience-platform',
    number: '02',
    title: 'Customer Experience Platform',
    basedOn: 'Qmeter',
    description:
      'Core features, module development, API integrations, performance and accessibility work on an enterprise feedback platform, across intern, full-time and hybrid phases.',
    tech: ['Next.js', 'REST API', 'Accessibility', 'Agile/Scrum'],
  },
  {
    id: 'dynamic-web-application',
    number: '03',
    title: 'Dynamic Web Application',
    basedOn: 'NMR Council of Trade Unions',
    description:
      'A freelance, UX-focused dynamic web application with responsive design, performance optimization and iteration on user feedback.',
    tech: ['React', 'Responsive Design', 'Performance Optimization'],
  },
  {
    id: 'corporate-digital-solutions',
    number: '04',
    title: 'Corporate / Digital Solutions',
    basedOn: 'Siesco',
    description:
      'Front-end work within Siesco’s digital transformation, web and management-system projects.',
    tech: ['React', 'Web Systems'],
  },
]
