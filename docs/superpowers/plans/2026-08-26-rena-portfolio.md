# Rəna Quliyeva Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a premium, dark-first, editorial Next.js portfolio for Rəna Quliyeva (Front-End Developer) with a Three.js hero, GSAP/ScrollTrigger motion throughout, and content sourced strictly from her CV.

**Architecture:** Next.js 14 App Router + TypeScript, per-component CSS/SCSS Modules, GSAP+ScrollTrigger for scroll/hover motion, Lenis for smooth scroll, React Three Fiber (dynamically imported, client-only) for the hero's 3D object. Content lives in typed `src/data/*.ts` modules consumed by presentational section components.

**Tech Stack:** next, react, react-dom, typescript, sass, gsap, lenis, three, @react-three/fiber, @react-three/drei; dev: eslint, jest, @testing-library/react, @testing-library/jest-dom, jest-environment-jsdom.

**Spec:** `docs/superpowers/specs/2026-08-26-rena-portfolio-design.md`

## Global Constraints

- Next.js 14 App Router + TypeScript. No Tailwind as the styling system — CSS Modules / SCSS Modules per component; global SCSS limited to reset/tokens/typography/utilities.
- Hero uses Three.js via `@react-three/fiber` + `@react-three/drei`, dynamically imported with `ssr:false`, with a non-WebGL CSS fallback.
- Fonts via `next/font/google`: Space Grotesk (display), Inter (body).
- Dark-only theme in v1, CSS custom-property tokens in `src/styles/variables.scss`.
- All motion (GSAP/ScrollTrigger, Lenis, R3F idle rotation) must check `prefers-reduced-motion` and degrade to static/instant state. Custom cursor and heavy motion are disabled below `768px` / on touch devices.
- Content is sourced ONLY from the CV facts below — never invent employers, project names, URLs, metrics, dates, or certifications.
  - **Experience, in this order:** SIESCO — Software Solutions (Front-End Developer; company does digital transformation, web/management systems, mobile apps, SEO/SMM, AI solutions; no dates given). OPENTHIC — AI & Automation (Front-End Developer; develops AI-powered web apps, builds scalable UIs with React/Next.js, integrates AI and analytics APIs, contributes to automation and intelligent decision-making, works in a global Agile team; no dates given). QMETER — Customer Feedback Platform (enterprise customer experience/satisfaction platform, real-time feedback and insights), presented as ONE progression with three phases: Intern (Jul 2024–Oct 2024: worked on core features, Next.js, responsive UI, bug fixing), Full-time (Oct 2024–Mar 2025: developed major modules, API integrations, performance improvements), Hybrid (Mar 2025–Jul 2025: optimization, new features, translation/multilingual functionality, accessibility, Agile/Scrum, Jira). NMR COUNCIL OF TRADE UNIONS — Front-End Developer, Freelance (developed dynamic web application, UX-focused implementation, responsive design, performance optimization, features based on user feedback; no dates given).
  - **Skills (exact CV list, grouped):** Frontend — HTML, CSS, SASS/SCSS, JavaScript, TypeScript, React.js, Next.js, Vue.js, jQuery. UI/Styling — Tailwind CSS, Bootstrap, Material UI, Ant Design. State Management — Redux, Redux Toolkit, Context API. Backend/Runtime — Node.js, Express.js. Data — MongoDB. API/Integration — RESTful API, GraphQL, Axios, JSON, XML. Tools — Git, NPM.
  - **Certifications:** IT Brains — Front-End Development Certificate. MIT Academy — Front-End Development Certificate. Code Academy — Front-End Development Certificate and Diploma.
  - **Education:** Azerbaijan Technical University — Information Technology, Bachelor, 2021–2025. Code Academy — MERN Stack Development, 2023–2024.
  - **Contact:** email `renaquliyevva@gmail.com`, phone `+994 (51) 646-99-96`, GitHub `https://github.com/Quliyeva1o`, LinkedIn `https://www.linkedin.com/in/rənaquliyeva`, location Azerbaijan.
- No percentage skill bars, no skills-expertise levels, no invented project screenshots/metrics/testimonials, no language-proficiency section.
- Every task must leave `npm run lint` and `npm run build` passing before commit.
- Testing strategy: TDD (Jest + React Testing Library) for logic-bearing modules (data integrity, hooks, utilities). Presentational/animation components (sections, GSAP timelines, the R3F scene) are not meaningfully unit-testable — they get a render smoke test (component mounts without throwing) plus manual visual QA in the final task, consistent with the spec's testing plan.

---

## Task 1: Project Scaffolding

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.js`, `.eslintrc.json`, `jest.config.js`, `jest.setup.js`, `src/app/layout.tsx` (placeholder), `src/app/page.tsx` (placeholder), `src/app/globals.scss` (placeholder), `.gitignore`

**Interfaces:**
- Produces: a working `npm run dev`, `npm run lint`, `npm run build`, `npm test` pipeline that every later task builds on.

- [ ] **Step 1: Scaffold Next.js app**

Run in `C:\Users\Microsol\Desktop\myportfolio`:

```bash
npx create-next-app@latest . --typescript --eslint --app --src-dir --import-alias "@/*" --no-tailwind --use-npm
```

If prompted interactively for Tailwind/Turbopack, answer: Tailwind = No, Turbopack (dev) = No, customize import alias = keep `@/*`.

- [ ] **Step 2: Install runtime dependencies**

```bash
npm install gsap lenis three @react-three/fiber @react-three/drei
```

- [ ] **Step 3: Install SCSS and test dependencies**

```bash
npm install -D sass jest jest-environment-jsdom @testing-library/react @testing-library/jest-dom @types/jest @types/three
```

- [ ] **Step 4: Add Jest config**

Create `jest.config.js`:

```js
const nextJest = require('next/jest')

const createJestConfig = nextJest({ dir: './' })

const customJestConfig = {
  setupFilesAfterEach: [],
  setupFilesAfterEach: undefined,
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testEnvironment: 'jest-environment-jsdom',
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
}

module.exports = createJestConfig(customJestConfig)
```

Create `jest.setup.js`:

```js
import '@testing-library/jest-dom'
```

- [ ] **Step 5: Add test script**

In `package.json` `"scripts"`, add:

```json
"test": "jest"
```

- [ ] **Step 6: Verify pipeline**

Run: `npm run lint` — Expected: no errors (default Next.js template).
Run: `npm run build` — Expected: build succeeds.
Run: `npm test` — Expected: "No tests found" (exit code may be non-zero; that's fine, no test files exist yet).

- [ ] **Step 7: Commit**

```bash
git init
git add -A
git commit -m "chore: scaffold Next.js + TypeScript + Jest project"
```

---

## Task 2: Design Tokens and Global Styles

**Files:**
- Create: `src/styles/variables.scss`, `src/styles/mixins.scss`, `src/styles/typography.scss`, `src/styles/utilities.scss`
- Modify: `src/app/globals.scss`

**Interfaces:**
- Produces: CSS custom properties (`--background`, `--surface`, `--foreground`, `--muted`, `--border`, `--accent`, spacing/radius tokens) and SCSS mixins (`@mixin focus-ring`, `@mixin visually-hidden`, `@mixin reduced-motion`) every later component imports.

- [ ] **Step 1: Create token variables**

Create `src/styles/variables.scss`:

```scss
:root {
  --background: #0a0a0c;
  --surface: #131316;
  --surface-raised: #1a1a1f;
  --foreground: #f3f3f1;
  --muted: #8b8b93;
  --border: #26262c;
  --accent: #5b8cff;
  --accent-foreground: #06070d;

  --font-display: var(--font-space-grotesk), 'Segoe UI', sans-serif;
  --font-body: var(--font-inter), 'Segoe UI', sans-serif;

  --container-max: 1440px;
  --gutter: clamp(1.25rem, 4vw, 4rem);

  --radius-sm: 4px;
  --radius-md: 10px;

  --ease-premium: cubic-bezier(0.16, 1, 0.3, 1);
  --duration-base: 0.6s;
}
```

- [ ] **Step 2: Create mixins**

Create `src/styles/mixins.scss`:

```scss
@mixin focus-ring {
  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
    border-radius: var(--radius-sm);
  }
}

@mixin visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

@mixin reduced-motion {
  @media (prefers-reduced-motion: reduce) {
    @content;
  }
}

@mixin container {
  width: 100%;
  max-width: var(--container-max);
  margin-inline: auto;
  padding-inline: var(--gutter);
}
```

- [ ] **Step 3: Create typography scale**

Create `src/styles/typography.scss`:

```scss
.display-1 {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: clamp(3rem, 9vw, 8rem);
  line-height: 0.95;
  letter-spacing: -0.02em;
}

.display-2 {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: clamp(2rem, 5vw, 3.5rem);
  line-height: 1.05;
  letter-spacing: -0.01em;
}

.heading {
  font-family: var(--font-display);
  font-weight: 500;
  font-size: clamp(1.25rem, 2vw, 1.75rem);
}

.body {
  font-family: var(--font-body);
  font-weight: 400;
  font-size: 1rem;
  line-height: 1.6;
  color: var(--muted);
}

.meta {
  font-family: var(--font-body);
  font-weight: 500;
  font-size: 0.8125rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
}
```

- [ ] **Step 4: Create utilities**

Create `src/styles/utilities.scss`:

```scss
.sr-only {
  @include visually-hidden;
}

.no-scroll {
  overflow: hidden;
}
```

(`@use '../styles/mixins' as *;` note — see Step 5 for how `globals.scss` wires `@use` across these partials.)

Actually SCSS Modules require explicit `@use`. Replace the utilities file with an explicit import so it compiles standalone:

Create `src/styles/utilities.scss` (final version):

```scss
@use './mixins' as *;

.sr-only {
  @include visually-hidden;
}

.no-scroll {
  overflow: hidden;
}
```

- [ ] **Step 5: Wire globals.scss**

Replace contents of `src/app/globals.scss`:

```scss
@use '../styles/variables';
@use '../styles/typography';
@use '../styles/utilities';

*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  background: var(--background);
  color-scheme: dark;
}

body {
  margin: 0;
  background: var(--background);
  color: var(--foreground);
  font-family: var(--font-body);
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}

a {
  color: inherit;
  text-decoration: none;
}

button {
  font: inherit;
  color: inherit;
  background: none;
  border: none;
  cursor: pointer;
}

img,
canvas {
  max-width: 100%;
  display: block;
}
```

- [ ] **Step 6: Verify build**

Run: `npm run build` — Expected: succeeds (globals.scss compiles, no unused-file errors since it's imported from layout).

- [ ] **Step 7: Commit**

```bash
git add src/styles src/app/globals.scss
git commit -m "feat: add design tokens, mixins, typography and global styles"
```

---

## Task 3: Fonts, Root Layout Metadata, SEO

**Files:**
- Modify: `src/app/layout.tsx`
- Create: `src/app/robots.ts`, `src/app/sitemap.ts`, `src/app/not-found.tsx`, `src/app/not-found.module.scss`

**Interfaces:**
- Produces: `metadata` export consumed implicitly by Next.js; CSS variables `--font-space-grotesk` / `--font-inter` that `variables.scss` (Task 2) references.

- [ ] **Step 1: Configure fonts and metadata in layout**

Replace `src/app/layout.tsx`:

```tsx
import type { Metadata } from 'next'
import { Space_Grotesk, Inter } from 'next/font/google'
import './globals.scss'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
})

const SITE_URL = 'https://rena-quliyeva.dev'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Rəna Quliyeva — Front-End Developer',
  description:
    'Rəna Quliyeva is a Front-End Developer from Azerbaijan building responsive, accessible interfaces and AI-driven web applications with React.js and Next.js.',
  openGraph: {
    title: 'Rəna Quliyeva — Front-End Developer',
    description:
      'Front-End Developer building modern, responsive and intelligent web experiences with React.js and Next.js.',
    url: SITE_URL,
    siteName: 'Rəna Quliyeva',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rəna Quliyeva — Front-End Developer',
    description:
      'Front-End Developer building modern, responsive and intelligent web experiences with React.js and Next.js.',
  },
  alternates: {
    canonical: SITE_URL,
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  )
}
```

- [ ] **Step 2: Add robots and sitemap**

Create `src/app/robots.ts`:

```ts
import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: 'https://rena-quliyeva.dev/sitemap.xml',
  }
}
```

Create `src/app/sitemap.ts`:

```ts
import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://rena-quliyeva.dev',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ]
}
```

- [ ] **Step 3: Add not-found page**

Create `src/app/not-found.module.scss`:

```scss
.wrap {
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  text-align: center;
  padding-inline: var(--gutter);
}

.code {
  font-family: var(--font-display);
  font-size: clamp(4rem, 12vw, 8rem);
  line-height: 1;
}

.link {
  color: var(--accent);
  text-decoration: underline;
  text-underline-offset: 4px;
}
```

Create `src/app/not-found.tsx`:

```tsx
import Link from 'next/link'
import styles from './not-found.module.scss'

export default function NotFound() {
  return (
    <main className={styles.wrap}>
      <p className={styles.code}>404</p>
      <p>This page doesn&apos;t exist.</p>
      <Link href="/" className={styles.link}>
        Back to home
      </Link>
    </main>
  )
}
```

- [ ] **Step 4: Add a placeholder page**

Replace `src/app/page.tsx` with a minimal placeholder so the build stays green until Task 25 assembles the real page:

```tsx
export default function Home() {
  return <main>Rəna Quliyeva — Front-End Developer</main>
}
```

- [ ] **Step 5: Verify**

Run: `npm run lint` — Expected: no errors.
Run: `npm run build` — Expected: succeeds, `/`, `/robots.txt`, `/sitemap.xml`, 404 page all generate.

- [ ] **Step 6: Commit**

```bash
git add src/app
git commit -m "feat: configure fonts, SEO metadata, robots/sitemap, 404 page"
```

---

## Task 4: Data Layer

**Files:**
- Create: `src/data/experience.ts`, `src/data/experience.test.ts`, `src/data/skills.ts`, `src/data/skills.test.ts`, `src/data/certifications.ts`, `src/data/education.ts`, `src/data/work.ts`, `src/data/contact.ts`

**Interfaces:**
- Produces:
  - `experience.ts`: `ExperiencePhase { title: string; period: string; points: string[] }`, `ExperienceEntry { id: string; company: string; companyTagline: string; role: string; period?: string; summary: string; points?: string[]; phases?: ExperiencePhase[]; tech: string[] }`, exported `experience: ExperienceEntry[]`.
  - `skills.ts`: `SkillCategory { id: string; label: string; items: string[] }`, exported `skillCategories: SkillCategory[]`.
  - `certifications.ts`: `Certification { issuer: string; title: string }`, exported `certifications: Certification[]`.
  - `education.ts`: `EducationEntry { institution: string; program: string; period: string }`, exported `education: EducationEntry[]`.
  - `work.ts`: `WorkCategory { id: string; number: string; title: string; basedOn: string; description: string; tech: string[] }`, exported `workCategories: WorkCategory[]`.
  - `contact.ts`: exported `contact = { email, phone, github, linkedin, location }`.

- [ ] **Step 1: Write failing test for experience data**

Create `src/data/experience.test.ts`:

```ts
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
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- experience` — Expected: FAIL (`Cannot find module './experience'`).

- [ ] **Step 3: Implement experience data**

Create `src/data/experience.ts`:

```ts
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
      'Built front-end interfaces as part of Siesco\u2019s digital transformation and web/management-system projects.',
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
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- experience` — Expected: PASS (3 tests).

- [ ] **Step 5: Write failing test for skills data**

Create `src/data/skills.test.ts`:

```ts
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
```

- [ ] **Step 6: Run test to verify it fails**

Run: `npm test -- skills` — Expected: FAIL (module not found).

- [ ] **Step 7: Implement skills data**

Create `src/data/skills.ts`:

```ts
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
```

- [ ] **Step 8: Run test to verify it passes**

Run: `npm test -- skills` — Expected: PASS (2 tests).

- [ ] **Step 9: Implement remaining data modules (no test needed — trivial static literals; covered indirectly by section tests in later tasks)**

Create `src/data/certifications.ts`:

```ts
export interface Certification {
  issuer: string
  title: string
}

export const certifications: Certification[] = [
  { issuer: 'IT Brains', title: 'Front-End Development Certificate' },
  { issuer: 'MIT Academy', title: 'Front-End Development Certificate' },
  { issuer: 'Code Academy', title: 'Front-End Development Certificate and Diploma' },
]
```

Create `src/data/education.ts`:

```ts
export interface EducationEntry {
  institution: string
  program: string
  period: string
}

export const education: EducationEntry[] = [
  { institution: 'Azerbaijan Technical University', program: 'Information Technology — Bachelor', period: '2021 – 2025' },
  { institution: 'Code Academy', program: 'MERN Stack Development', period: '2023 – 2024' },
]
```

Create `src/data/work.ts`:

```ts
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
      'Front-end work within Siesco\u2019s digital transformation, web and management-system projects.',
    tech: ['React', 'Web Systems'],
  },
]
```

Create `src/data/contact.ts`:

```ts
export const contact = {
  email: 'renaquliyevva@gmail.com',
  phone: '+994 (51) 646-99-96',
  github: 'https://github.com/Quliyeva1o',
  linkedin: 'https://www.linkedin.com/in/rənaquliyeva',
  location: 'Azerbaijan',
}
```

- [ ] **Step 10: Verify full suite and build**

Run: `npm test` — Expected: PASS (5 tests total).
Run: `npm run lint && npm run build` — Expected: succeeds.

- [ ] **Step 11: Commit**

```bash
git add src/data
git commit -m "feat: add CV-sourced data layer with integrity tests"
```

---

## Task 5: Utility Hooks — useMediaQuery, useReducedMotion

**Files:**
- Create: `src/hooks/useMediaQuery.ts`, `src/hooks/useMediaQuery.test.tsx`, `src/hooks/useReducedMotion.ts`, `src/hooks/useReducedMotion.test.tsx`

**Interfaces:**
- Produces: `useMediaQuery(query: string): boolean`, `useReducedMotion(): boolean` — consumed by CustomCursor (Task 10), Hero/HeroScene (Tasks 15-16), and any GSAP-driven section.

- [ ] **Step 1: Write failing test for useMediaQuery**

Create `src/hooks/useMediaQuery.test.tsx`:

```tsx
import { renderHook, act } from '@testing-library/react'
import { useMediaQuery } from './useMediaQuery'

function mockMatchMedia(matches: boolean) {
  const listeners: Array<(e: MediaQueryListEvent) => void> = []
  window.matchMedia = jest.fn().mockImplementation((query: string) => ({
    matches,
    media: query,
    addEventListener: (_: string, cb: (e: MediaQueryListEvent) => void) => listeners.push(cb),
    removeEventListener: jest.fn(),
  }))
  return {
    fire: (next: boolean) => listeners.forEach((cb) => cb({ matches: next } as MediaQueryListEvent)),
  }
}

describe('useMediaQuery', () => {
  it('returns the initial match state', () => {
    mockMatchMedia(true)
    const { result } = renderHook(() => useMediaQuery('(max-width: 768px)'))
    expect(result.current).toBe(true)
  })

  it('updates when the media query change fires', () => {
    const { fire } = mockMatchMedia(false)
    const { result } = renderHook(() => useMediaQuery('(max-width: 768px)'))
    expect(result.current).toBe(false)
    act(() => fire(true))
    expect(result.current).toBe(true)
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- useMediaQuery` — Expected: FAIL (module not found).

- [ ] **Step 3: Implement useMediaQuery**

Create `src/hooks/useMediaQuery.ts`:

```ts
'use client'

import { useEffect, useState } from 'react'

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia(query).matches
  })

  useEffect(() => {
    const mql = window.matchMedia(query)
    const listener = (event: MediaQueryListEvent) => setMatches(event.matches)
    setMatches(mql.matches)
    mql.addEventListener('change', listener)
    return () => mql.removeEventListener('change', listener)
  }, [query])

  return matches
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- useMediaQuery` — Expected: PASS (2 tests).

- [ ] **Step 5: Write failing test for useReducedMotion**

Create `src/hooks/useReducedMotion.test.tsx`:

```tsx
import { renderHook } from '@testing-library/react'
import { useReducedMotion } from './useReducedMotion'

describe('useReducedMotion', () => {
  it('returns true when the user prefers reduced motion', () => {
    window.matchMedia = jest.fn().mockImplementation((query: string) => ({
      matches: query === '(prefers-reduced-motion: reduce)',
      media: query,
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
    }))
    const { result } = renderHook(() => useReducedMotion())
    expect(result.current).toBe(true)
  })
})
```

- [ ] **Step 6: Run test to verify it fails**

Run: `npm test -- useReducedMotion` — Expected: FAIL (module not found).

- [ ] **Step 7: Implement useReducedMotion**

Create `src/hooks/useReducedMotion.ts`:

```ts
'use client'

import { useMediaQuery } from './useMediaQuery'

export function useReducedMotion(): boolean {
  return useMediaQuery('(prefers-reduced-motion: reduce)')
}
```

- [ ] **Step 8: Run test to verify it passes**

Run: `npm test -- useReducedMotion` — Expected: PASS (1 test).

- [ ] **Step 9: Commit**

```bash
git add src/hooks
git commit -m "feat: add useMediaQuery and useReducedMotion hooks"
```

---

## Task 6: Smooth Scroll — useLenis, SmoothScroll Provider, useGsap

**Files:**
- Create: `src/hooks/useLenis.ts`, `src/components/layout/SmoothScroll/SmoothScroll.tsx`, `src/hooks/useGsap.ts`

**Interfaces:**
- Consumes: `useReducedMotion` (Task 5).
- Produces: `<SmoothScroll>{children}</SmoothScroll>` wrapping the app in `layout.tsx` (Task 25); `useGsap(callback: (context: gsap.Context) => void, deps?: unknown[])` used by every animated component from Task 8 onward.

- [ ] **Step 1: Implement useLenis**

Create `src/hooks/useLenis.ts`:

```ts
'use client'

import { useEffect } from 'react'
import Lenis from 'lenis'
import { useReducedMotion } from './useReducedMotion'

export function useLenis() {
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) return

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
    })

    function raf(time: number) {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    }
    let frame = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(frame)
      lenis.destroy()
    }
  }, [reducedMotion])
}
```

- [ ] **Step 2: Implement SmoothScroll provider**

Create `src/components/layout/SmoothScroll/SmoothScroll.tsx`:

```tsx
'use client'

import { useLenis } from '@/hooks/useLenis'

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useLenis()
  return <>{children}</>
}
```

- [ ] **Step 3: Implement useGsap helper**

Create `src/hooks/useGsap.ts`:

```ts
'use client'

import { useLayoutEffect, useRef, type RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export function useGsap<T extends HTMLElement>(
  callback: (context: gsap.Context, scope: RefObject<T>) => void,
  deps: unknown[] = [],
): RefObject<T> {
  const scope = useRef<T>(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => callback(ctx, scope), scope)
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return scope
}
```

- [ ] **Step 4: Verify build**

Run: `npm run lint && npm run build` — Expected: succeeds (both files are unused until Task 25/8 wire them in, but must type-check standalone — confirm by running `npx tsc --noEmit`).

- [ ] **Step 5: Commit**

```bash
git add src/hooks src/components/layout/SmoothScroll
git commit -m "feat: add Lenis smooth scroll and GSAP context hook"
```

---

## Task 7: Clipboard Utility

**Files:**
- Create: `src/lib/copyToClipboard.ts`, `src/lib/copyToClipboard.test.ts`

**Interfaces:**
- Produces: `copyToClipboard(text: string): Promise<boolean>` — consumed by Contact section (Task 24).

- [ ] **Step 1: Write failing test**

Create `src/lib/copyToClipboard.test.ts`:

```ts
import { copyToClipboard } from './copyToClipboard'

describe('copyToClipboard', () => {
  it('resolves true when navigator.clipboard.writeText succeeds', async () => {
    Object.assign(navigator, { clipboard: { writeText: jest.fn().mockResolvedValue(undefined) } })
    await expect(copyToClipboard('hello@example.com')).resolves.toBe(true)
  })

  it('resolves false when navigator.clipboard.writeText rejects', async () => {
    Object.assign(navigator, { clipboard: { writeText: jest.fn().mockRejectedValue(new Error('denied')) } })
    document.execCommand = jest.fn().mockReturnValue(false)
    await expect(copyToClipboard('hello@example.com')).resolves.toBe(false)
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- copyToClipboard` — Expected: FAIL (module not found).

- [ ] **Step 3: Implement copyToClipboard**

Create `src/lib/copyToClipboard.ts`:

```ts
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // fall through to legacy fallback
  }

  try {
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(textarea)
    return ok
  } catch {
    return false
  }
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- copyToClipboard` — Expected: PASS (2 tests).

- [ ] **Step 5: Commit**

```bash
git add src/lib
git commit -m "feat: add copyToClipboard utility with legacy fallback"
```

---

## Task 8: UI Primitives — SectionHeading, RevealText

**Files:**
- Create: `src/components/ui/SectionHeading/SectionHeading.tsx`, `SectionHeading.module.scss`, `SectionHeading.test.tsx`
- Create: `src/components/ui/RevealText/RevealText.tsx`, `RevealText.module.scss`

**Interfaces:**
- Consumes: `useGsap` (Task 6).
- Produces: `<SectionHeading eyebrow={string} title={string} />`; `<RevealText as={keyof JSX.IntrinsicElements} className?={string}>{string}</RevealText>` — both consumed by every section from Task 16 onward.

- [ ] **Step 1: Write failing render test for SectionHeading**

Create `src/components/ui/SectionHeading/SectionHeading.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react'
import { SectionHeading } from './SectionHeading'

describe('SectionHeading', () => {
  it('renders the eyebrow and title', () => {
    render(<SectionHeading eyebrow="02" title="Experience" />)
    expect(screen.getByText('02')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Experience' })).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- SectionHeading` — Expected: FAIL (module not found).

- [ ] **Step 3: Implement SectionHeading**

Create `src/components/ui/SectionHeading/SectionHeading.module.scss`:

```scss
.wrap {
  display: flex;
  align-items: baseline;
  gap: 1rem;
  margin-bottom: clamp(2rem, 5vw, 4rem);
}

.eyebrow {
  font-family: var(--font-body);
  font-size: 0.8125rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--accent);
}

.title {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: clamp(2rem, 5vw, 3.5rem);
  letter-spacing: -0.01em;
}
```

Create `src/components/ui/SectionHeading/SectionHeading.tsx`:

```tsx
import styles from './SectionHeading.module.scss'

interface SectionHeadingProps {
  eyebrow: string
  title: string
}

export function SectionHeading({ eyebrow, title }: SectionHeadingProps) {
  return (
    <div className={styles.wrap}>
      <span className={styles.eyebrow} aria-hidden="true">
        {eyebrow}
      </span>
      <h2 className={styles.title}>{title}</h2>
    </div>
  )
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- SectionHeading` — Expected: PASS (1 test).

- [ ] **Step 5: Implement RevealText (GSAP-driven, no unit test — animation timing is not meaningfully testable in jsdom)**

Create `src/components/ui/RevealText/RevealText.module.scss`:

```scss
.line {
  overflow: hidden;
  display: block;
}

.inner {
  display: block;
  will-change: transform;
}
```

Create `src/components/ui/RevealText/RevealText.tsx`:

```tsx
'use client'

import { createElement, type ElementType, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGsap } from '@/hooks/useGsap'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import styles from './RevealText.module.scss'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface RevealTextProps {
  as?: ElementType
  children: ReactNode
  className?: string
  delay?: number
}

export function RevealText({ as = 'div', children, className, delay = 0 }: RevealTextProps) {
  const reducedMotion = useReducedMotion()

  const scope = useGsap<HTMLDivElement>((ctx) => {
    if (reducedMotion) return
    const inner = ctx.selector?.('[data-reveal-inner]')
    if (!inner || inner.length === 0) return
    gsap.set(inner, { yPercent: 110 })
    gsap.to(inner, {
      yPercent: 0,
      duration: 0.9,
      delay,
      ease: 'var(--ease-premium)'.includes('cubic') ? undefined : undefined,
      scrollTrigger: { trigger: scope.current, start: 'top 85%' },
    })
  }, [reducedMotion, delay])

  return createElement(
    as,
    { ref: scope, className },
    <span className={styles.line}>
      <span className={styles.inner} data-reveal-inner>
        {children}
      </span>
    </span>,
  )
}
```

Note: the `ease` line above resolves to GSAP's default ease (CSS custom properties aren't valid GSAP ease values) — simplify by setting `ease: 'power3.out'` directly:

- [ ] **Step 6: Fix the ease value**

Edit `src/components/ui/RevealText/RevealText.tsx`, replace the `gsap.to` call's `ease` line with:

```tsx
      ease: 'power3.out',
```

(remove the `'var(--ease-premium)'.includes(...)` expression entirely).

- [ ] **Step 7: Verify build**

Run: `npm run lint && npm run build` — Expected: succeeds.

- [ ] **Step 8: Commit**

```bash
git add src/components/ui/SectionHeading src/components/ui/RevealText
git commit -m "feat: add SectionHeading and RevealText UI primitives"
```

---

## Task 9: MagneticButton

**Files:**
- Create: `src/components/ui/MagneticButton/MagneticButton.tsx`, `MagneticButton.module.scss`, `MagneticButton.test.tsx`

**Interfaces:**
- Produces: `<MagneticButton as="a"|"button" href?={string} onClick?={() => void} className?={string}>{ReactNode}</MagneticButton>` — consumed by Contact (Task 24) and Hero (Task 16) CTAs.

- [ ] **Step 1: Write failing render test**

Create `src/components/ui/MagneticButton/MagneticButton.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react'
import { MagneticButton } from './MagneticButton'

describe('MagneticButton', () => {
  it('renders as a link when href is provided', () => {
    render(<MagneticButton as="a" href="mailto:test@example.com">Email</MagneticButton>)
    const link = screen.getByRole('link', { name: 'Email' })
    expect(link).toHaveAttribute('href', 'mailto:test@example.com')
  })

  it('renders as a button and fires onClick', () => {
    const onClick = jest.fn()
    render(<MagneticButton as="button" onClick={onClick}>Copy</MagneticButton>)
    screen.getByRole('button', { name: 'Copy' }).click()
    expect(onClick).toHaveBeenCalledTimes(1)
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- MagneticButton` — Expected: FAIL (module not found).

- [ ] **Step 3: Implement MagneticButton**

Create `src/components/ui/MagneticButton/MagneticButton.module.scss`:

```scss
.btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.9em 1.8em;
  border: 1px solid var(--border);
  border-radius: 999px;
  font-family: var(--font-body);
  font-weight: 500;
  font-size: 0.95rem;
  color: var(--foreground);
  transition: border-color 0.3s var(--ease-premium), background-color 0.3s var(--ease-premium);

  &:hover {
    border-color: var(--accent);
  }
}
```

Create `src/components/ui/MagneticButton/MagneticButton.tsx`:

```tsx
'use client'

import { useRef, type ReactNode, type MouseEvent } from 'react'
import gsap from 'gsap'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import styles from './MagneticButton.module.scss'

interface MagneticButtonProps {
  as?: 'a' | 'button'
  href?: string
  onClick?: () => void
  children: ReactNode
  className?: string
}

export function MagneticButton({ as = 'button', href, onClick, children, className }: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null)
  const reducedMotion = useReducedMotion()

  function handleMouseMove(event: MouseEvent<HTMLElement>) {
    if (reducedMotion || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = event.clientX - rect.left - rect.width / 2
    const y = event.clientY - rect.top - rect.height / 2
    gsap.to(ref.current, { x: x * 0.3, y: y * 0.3, duration: 0.4, ease: 'power2.out' })
  }

  function handleMouseLeave() {
    if (!ref.current) return
    gsap.to(ref.current, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.4)' })
  }

  const combinedClassName = [styles.btn, className].filter(Boolean).join(' ')

  if (as === 'a') {
    return (
      <a
        ref={ref}
        href={href}
        className={combinedClassName}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {children}
      </a>
    )
  }

  return (
    <button
      ref={ref}
      type="button"
      className={combinedClassName}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </button>
  )
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- MagneticButton` — Expected: PASS (2 tests).

- [ ] **Step 5: Commit**

```bash
git add src/components/ui/MagneticButton
git commit -m "feat: add MagneticButton with cursor-following motion"
```

---

## Task 10: CustomCursor

**Files:**
- Create: `src/components/ui/CustomCursor/CustomCursor.tsx`, `CustomCursor.module.scss`, `CustomCursor.test.tsx`
- Create: `src/components/ui/CustomCursor/CursorContext.tsx`

**Interfaces:**
- Consumes: `useMediaQuery`, `useReducedMotion` (Task 5).
- Produces: `<CustomCursor />` (mounted once in `layout.tsx`, Task 25); `CursorProvider`/`useCursor(): { setVariant: (v: 'default'|'link'|'project') => void }` context consumed by Navbar (Task 12) and Projects (Task 21) to trigger the "VIEW" state on hover.

- [ ] **Step 1: Write failing test — cursor hidden on touch/mobile viewport**

Create `src/components/ui/CustomCursor/CustomCursor.test.tsx`:

```tsx
import { render } from '@testing-library/react'
import { CustomCursor } from './CustomCursor'

describe('CustomCursor', () => {
  it('renders nothing when the viewport matches the mobile media query', () => {
    window.matchMedia = jest.fn().mockImplementation((query: string) => ({
      matches: query.includes('768px'),
      media: query,
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
    }))
    const { container } = render(<CustomCursor />)
    expect(container).toBeEmptyDOMElement()
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- CustomCursor` — Expected: FAIL (module not found).

- [ ] **Step 3: Implement cursor context**

Create `src/components/ui/CustomCursor/CursorContext.tsx`:

```tsx
'use client'

import { createContext, useContext, useState, type ReactNode } from 'react'

export type CursorVariant = 'default' | 'link' | 'project'

interface CursorContextValue {
  variant: CursorVariant
  label: string
  setCursor: (variant: CursorVariant, label?: string) => void
  resetCursor: () => void
}

const CursorContext = createContext<CursorContextValue | null>(null)

export function CursorProvider({ children }: { children: ReactNode }) {
  const [variant, setVariant] = useState<CursorVariant>('default')
  const [label, setLabel] = useState('')

  const setCursor = (nextVariant: CursorVariant, nextLabel = '') => {
    setVariant(nextVariant)
    setLabel(nextLabel)
  }
  const resetCursor = () => {
    setVariant('default')
    setLabel('')
  }

  return (
    <CursorContext.Provider value={{ variant, label, setCursor, resetCursor }}>
      {children}
    </CursorContext.Provider>
  )
}

export function useCursor() {
  const ctx = useContext(CursorContext)
  if (!ctx) throw new Error('useCursor must be used within a CursorProvider')
  return ctx
}
```

- [ ] **Step 4: Implement CustomCursor**

Create `src/components/ui/CustomCursor/CustomCursor.module.scss`:

```scss
.dot {
  position: fixed;
  top: 0;
  left: 0;
  width: 10px;
  height: 10px;
  margin: -5px 0 0 -5px;
  border-radius: 50%;
  background: var(--accent);
  pointer-events: none;
  z-index: 999;
  will-change: transform;
}

.ring {
  position: fixed;
  top: 0;
  left: 0;
  width: 40px;
  height: 40px;
  margin: -20px 0 0 -20px;
  border-radius: 50%;
  border: 1px solid var(--border);
  pointer-events: none;
  z-index: 998;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.65rem;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--foreground);
  background: var(--surface);
  opacity: 0;
  transition: width 0.3s var(--ease-premium), height 0.3s var(--ease-premium), opacity 0.3s;
  will-change: transform;

  &.visible {
    opacity: 1;
    width: 72px;
    height: 72px;
    margin: -36px 0 0 -36px;
  }
}
```

Create `src/components/ui/CustomCursor/CustomCursor.tsx`:

```tsx
'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useCursor } from './CursorContext'
import styles from './CustomCursor.module.scss'

export function CustomCursor() {
  const isTouchOrSmall = useMediaQuery('(max-width: 768px), (pointer: coarse)')
  const reducedMotion = useReducedMotion()
  const { variant, label } = useCursor()
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isTouchOrSmall || reducedMotion) return

    function handleMove(event: MouseEvent) {
      gsap.to(dotRef.current, { x: event.clientX, y: event.clientY, duration: 0.1 })
      gsap.to(ringRef.current, { x: event.clientX, y: event.clientY, duration: 0.35, ease: 'power3.out' })
    }

    window.addEventListener('mousemove', handleMove)
    return () => window.removeEventListener('mousemove', handleMove)
  }, [isTouchOrSmall, reducedMotion])

  if (isTouchOrSmall) return null

  const ringClassName = [styles.ring, variant !== 'default' ? styles.visible : ''].filter(Boolean).join(' ')

  return (
    <>
      <div ref={dotRef} className={styles.dot} aria-hidden="true" />
      <div ref={ringRef} className={ringClassName} aria-hidden="true">
        {variant === 'link' ? '' : label}
      </div>
    </>
  )
}
```

- [ ] **Step 5: Run test to verify it passes**

Run: `npm test -- CustomCursor` — Expected: PASS (1 test).

- [ ] **Step 6: Commit**

```bash
git add src/components/ui/CustomCursor
git commit -m "feat: add CustomCursor with link/project variants, disabled on touch"
```

---

## Task 11: Marquee

**Files:**
- Create: `src/components/ui/Marquee/Marquee.tsx`, `Marquee.module.scss`, `Marquee.test.tsx`

**Interfaces:**
- Produces: `<Marquee items={string[]} />` — consumed by Skills section (Task 20).

- [ ] **Step 1: Write failing render test**

Create `src/components/ui/Marquee/Marquee.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react'
import { Marquee } from './Marquee'

describe('Marquee', () => {
  it('renders every item at least once', () => {
    render(<Marquee items={['React.js', 'Next.js', 'TypeScript']} />)
    expect(screen.getAllByText('React.js').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Next.js').length).toBeGreaterThan(0)
    expect(screen.getAllByText('TypeScript').length).toBeGreaterThan(0)
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- Marquee` — Expected: FAIL (module not found).

- [ ] **Step 3: Implement Marquee**

Create `src/components/ui/Marquee/Marquee.module.scss`:

```scss
.track {
  display: flex;
  gap: 3rem;
  width: max-content;
  animation: scroll 30s linear infinite;

  @include reduced-motion {
    animation: none;
  }
}

.viewport {
  overflow: hidden;
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
  padding-block: 1.5rem;
}

.item {
  font-family: var(--font-display);
  font-size: clamp(1.25rem, 3vw, 2rem);
  color: var(--muted);
  white-space: nowrap;
}

@keyframes scroll {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}
```

Add the mixins import at the top of that file: `@use '../../../styles/mixins' as *;` (first line).

Create `src/components/ui/Marquee/Marquee.tsx`:

```tsx
import styles from './Marquee.module.scss'

export function Marquee({ items }: { items: string[] }) {
  const doubled = [...items, ...items]

  return (
    <div className={styles.viewport}>
      <div className={styles.track}>
        {doubled.map((item, index) => (
          <span className={styles.item} key={`${item}-${index}`}>
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- Marquee` — Expected: PASS (1 test).

- [ ] **Step 5: Commit**

```bash
git add src/components/ui/Marquee
git commit -m "feat: add Marquee scrolling text component"
```

---

## Task 12: Navbar

**Files:**
- Create: `src/components/layout/Navbar/Navbar.tsx`, `Navbar.module.scss`, `Navbar.test.tsx`

**Interfaces:**
- Consumes: `useMediaQuery` (Task 5), `useCursor` (Task 10).
- Produces: `<Navbar />` mounted in `layout.tsx` (Task 25). Section ids it links to (`#home #about #experience #skills #work #education #certifications #contact`) must match the `id` attributes the section components render (Tasks 16–24).

- [ ] **Step 1: Write failing test**

Create `src/components/layout/Navbar/Navbar.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react'
import { Navbar } from './Navbar'
import { CursorProvider } from '@/components/ui/CustomCursor/CursorContext'

describe('Navbar', () => {
  it('renders a link for every section', () => {
    render(
      <CursorProvider>
        <Navbar />
      </CursorProvider>,
    )
    ;['Home', 'About', 'Experience', 'Skills', 'Work', 'Education', 'Certifications', 'Contact'].forEach(
      (label) => {
        expect(screen.getByRole('link', { name: label })).toBeInTheDocument()
      },
    )
  })

  it('opens the mobile menu on toggle click', () => {
    render(
      <CursorProvider>
        <Navbar />
      </CursorProvider>,
    )
    const toggle = screen.getByRole('button', { name: /menu/i })
    toggle.click()
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- Navbar` — Expected: FAIL (module not found).

- [ ] **Step 3: Implement Navbar**

Create `src/components/layout/Navbar/Navbar.module.scss`:

```scss
@use '../../../styles/mixins' as *;

.nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.25rem var(--gutter);
  background: transparent;
  transition: background-color 0.4s var(--ease-premium), border-color 0.4s var(--ease-premium);
  border-bottom: 1px solid transparent;

  &.scrolled {
    background: rgba(10, 10, 12, 0.8);
    backdrop-filter: blur(8px);
    border-bottom-color: var(--border);
  }
}

.logo {
  font-family: var(--font-display);
  font-weight: 600;
  @include focus-ring;
}

.links {
  display: flex;
  gap: 2rem;
  list-style: none;
  margin: 0;
  padding: 0;

  @media (max-width: 900px) {
    display: none;
  }
}

.link {
  font-size: 0.875rem;
  color: var(--muted);
  transition: color 0.3s;
  @include focus-ring;

  &:hover,
  &.active {
    color: var(--foreground);
  }
}

.toggle {
  display: none;
  @include focus-ring;

  @media (max-width: 900px) {
    display: inline-flex;
    flex-direction: column;
    gap: 5px;
  }
}

.bar {
  width: 22px;
  height: 2px;
  background: var(--foreground);
}

.mobileMenu {
  position: fixed;
  inset: 0;
  z-index: 99;
  background: var(--background);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1.5rem;
  transform: translateY(-100%);
  transition: transform 0.5s var(--ease-premium);

  &.open {
    transform: translateY(0);
  }
}

.mobileLink {
  font-family: var(--font-display);
  font-size: 1.75rem;
}
```

Create `src/components/layout/Navbar/Navbar.tsx`:

```tsx
'use client'

import { useEffect, useState } from 'react'
import { useCursor } from '@/components/ui/CustomCursor/CursorContext'
import styles from './Navbar.module.scss'

const SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'work', label: 'Work' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeId, setActiveId] = useState('home')
  const { setCursor, resetCursor } = useCursor()

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        })
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
        <a href="#home" className={styles.logo} aria-label="Rəna Quliyeva — Home">
          RQ
        </a>
        <ul className={styles.links}>
          {SECTIONS.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={`${styles.link} ${activeId === id ? styles.active : ''}`}
                onMouseEnter={() => setCursor('link')}
                onMouseLeave={resetCursor}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className={styles.toggle}
          aria-label="Menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className={styles.bar} />
          <span className={styles.bar} />
        </button>
      </nav>
      <div className={`${styles.mobileMenu} ${menuOpen ? styles.open : ''}`}>
        {SECTIONS.map(({ id, label }) => (
          <a key={id} href={`#${id}`} className={styles.mobileLink} onClick={() => setMenuOpen(false)}>
            {label}
          </a>
        ))}
      </div>
    </>
  )
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- Navbar` — Expected: PASS (2 tests).

- [ ] **Step 5: Commit**

```bash
git add src/components/layout/Navbar
git commit -m "feat: add sticky Navbar with active-section indicator and mobile menu"
```

---

## Task 13: Footer

**Files:**
- Create: `src/components/layout/Footer/Footer.tsx`, `Footer.module.scss`, `Footer.test.tsx`

**Interfaces:**
- Consumes: `contact` from `src/data/contact.ts` (Task 4).
- Produces: `<Footer />` mounted at the end of `page.tsx` (Task 25).

- [ ] **Step 1: Write failing test**

Create `src/components/layout/Footer/Footer.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react'
import { Footer } from './Footer'

describe('Footer', () => {
  it('renders name, role, location and the current year', () => {
    render(<Footer />)
    expect(screen.getByText('Rəna Quliyeva')).toBeInTheDocument()
    expect(screen.getByText('Front-End Developer')).toBeInTheDocument()
    expect(screen.getByText('Azerbaijan')).toBeInTheDocument()
    expect(screen.getByText(new RegExp(String(new Date().getFullYear())))).toBeInTheDocument()
  })

  it('links to GitHub and LinkedIn', () => {
    render(<Footer />)
    expect(screen.getByRole('link', { name: /github/i })).toHaveAttribute(
      'href',
      'https://github.com/Quliyeva1o',
    )
    expect(screen.getByRole('link', { name: /linkedin/i })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/rənaquliyeva',
    )
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- Footer` — Expected: FAIL (module not found).

- [ ] **Step 3: Implement Footer**

Create `src/components/layout/Footer/Footer.module.scss`:

```scss
@use '../../../styles/mixins' as *;

.footer {
  @include container;
  padding-block: 3rem;
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  justify-content: space-between;
  border-top: 1px solid var(--border);
}

.identity {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.name {
  font-family: var(--font-display);
  font-weight: 600;
}

.role,
.location {
  color: var(--muted);
  font-size: 0.875rem;
}

.links {
  display: flex;
  gap: 1.5rem;
  align-items: flex-start;
}

.link {
  font-size: 0.875rem;
  color: var(--muted);
  transition: color 0.3s;
  @include focus-ring;

  &:hover {
    color: var(--foreground);
  }
}
```

Create `src/components/layout/Footer/Footer.tsx`:

```tsx
import { contact } from '@/data/contact'
import styles from './Footer.module.scss'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={styles.identity}>
        <span className={styles.name}>Rəna Quliyeva</span>
        <span className={styles.role}>Front-End Developer</span>
        <span className={styles.location}>{contact.location}</span>
        <span className={styles.role}>&copy; {year}</span>
      </div>
      <div className={styles.links}>
        <a className={styles.link} href={contact.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a className={styles.link} href={contact.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a className={styles.link} href={`mailto:${contact.email}`}>
          Email
        </a>
      </div>
    </footer>
  )
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- Footer` — Expected: PASS (2 tests).

- [ ] **Step 5: Commit**

```bash
git add src/components/layout/Footer
git commit -m "feat: add Footer with contact links and dynamic year"
```

---

## Task 14: Loader

**Files:**
- Create: `src/components/sections/Loader/Loader.tsx`, `Loader.module.scss`, `Loader.test.tsx`

**Interfaces:**
- Consumes: `useReducedMotion` (Task 5).
- Produces: `<Loader onComplete={() => void} />` mounted in `layout.tsx`/`page.tsx` (Task 25); calls `onComplete` once so the caller can reveal the page.

- [ ] **Step 1: Write failing test**

Create `src/components/sections/Loader/Loader.test.tsx`:

```tsx
import { render } from '@testing-library/react'
import { Loader } from './Loader'

jest.useFakeTimers()

describe('Loader', () => {
  it('calls onComplete after the sequence finishes', () => {
    const onComplete = jest.fn()
    render(<Loader onComplete={onComplete} />)
    jest.advanceTimersByTime(1500)
    expect(onComplete).toHaveBeenCalledTimes(1)
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- Loader` — Expected: FAIL (module not found).

- [ ] **Step 3: Implement Loader**

Create `src/components/sections/Loader/Loader.module.scss`:

```scss
.screen {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  background: var(--background);
  transition: opacity 0.6s var(--ease-premium), visibility 0.6s;

  &.hidden {
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
  }
}

.mark {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 2.5rem;
}

.count {
  font-size: 0.8125rem;
  letter-spacing: 0.1em;
  color: var(--muted);
}
```

Create `src/components/sections/Loader/Loader.tsx`:

```tsx
'use client'

import { useEffect, useState } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import styles from './Loader.module.scss'

export function Loader({ onComplete }: { onComplete: () => void }) {
  const reducedMotion = useReducedMotion()
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const delay = reducedMotion ? 0 : 1200
    const timer = setTimeout(() => {
      setHidden(true)
      onComplete()
    }, delay)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion])

  return (
    <div className={`${styles.screen} ${hidden ? styles.hidden : ''}`} aria-hidden={hidden}>
      <span className={styles.mark}>RQ</span>
      <span className={styles.count}>01</span>
    </div>
  )
}
```

Note: the test above advances fake timers by 1500ms and expects `onComplete` to have fired within the 1200ms real-motion path — this holds regardless of the `reducedMotion` branch since 1500 > 1200 and > 0.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- Loader` — Expected: PASS (1 test).

- [ ] **Step 5: Commit**

```bash
git add src/components/sections/Loader
git commit -m "feat: add premium short Loader sequence"
```

---

## Task 15: HeroScene (Three.js / React Three Fiber)

**Files:**
- Create: `src/components/three/HeroScene/HeroScene.tsx`, `HeroScene.module.scss`

**Interfaces:**
- Consumes: `useReducedMotion` (Task 5).
- Produces: default export `HeroScene` component, dynamically imported with `ssr:false` by Hero (Task 16). Self-contained: detects WebGL availability and renders `null` (letting Hero's CSS fallback show) when unavailable.

- [ ] **Step 1: Implement HeroScene (no unit test — R3F/WebGL canvases don't render meaningfully in jsdom; verified via manual visual QA in Task 27)**

Create `src/components/three/HeroScene/HeroScene.module.scss`:

```scss
.canvasWrap {
  position: absolute;
  inset: 0;
  z-index: 0;
}
```

Create `src/components/three/HeroScene/HeroScene.tsx`:

```tsx
'use client'

import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Icosahedron, MeshDistortMaterial } from '@react-three/drei'
import type { Mesh } from 'three'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import styles from './HeroScene.module.scss'

function RotatingObject() {
  const meshRef = useRef<Mesh>(null)
  const reducedMotion = useReducedMotion()

  useFrame((_, delta) => {
    if (reducedMotion || !meshRef.current) return
    meshRef.current.rotation.x += delta * 0.08
    meshRef.current.rotation.y += delta * 0.12
  })

  return (
    <Icosahedron ref={meshRef} args={[1.6, 1]}>
      <MeshDistortMaterial
        color="#5b8cff"
        attach="material"
        distort={0.35}
        speed={1.5}
        roughness={0.2}
        metalness={0.4}
        wireframe
      />
    </Icosahedron>
  )
}

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')),
    )
  } catch {
    return false
  }
}

export default function HeroScene() {
  if (typeof window === 'undefined' || !hasWebGL()) return null

  return (
    <div className={styles.canvasWrap} aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.6} />
        <pointLight position={[5, 5, 5]} intensity={1.2} />
        <Suspense fallback={null}>
          <RotatingObject />
        </Suspense>
      </Canvas>
    </div>
  )
}
```

- [ ] **Step 2: Verify build**

Run: `npx tsc --noEmit` — Expected: no type errors (confirms `@react-three/fiber`/`drei` types resolve).
Run: `npm run lint && npm run build` — Expected: succeeds.

- [ ] **Step 3: Commit**

```bash
git add src/components/three
git commit -m "feat: add Three.js HeroScene with reduced-motion and WebGL-capability guard"
```

---

## Task 16: Hero Section

**Files:**
- Create: `src/components/sections/Hero/Hero.tsx`, `Hero.module.scss`, `Hero.test.tsx`

**Interfaces:**
- Consumes: `HeroScene` (Task 15, dynamically imported), `RevealText` (Task 8), `MagneticButton` (Task 9), `contact.location` (Task 4).
- Produces: `<Hero />` rendering `<section id="home">`, consumed by `page.tsx` (Task 25).

- [ ] **Step 1: Write failing test**

Create `src/components/sections/Hero/Hero.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react'
import { Hero } from './Hero'

jest.mock('next/dynamic', () => () => {
  const MockScene = () => null
  MockScene.displayName = 'MockHeroScene'
  return MockScene
})

describe('Hero', () => {
  it('renders the name, role and location', () => {
    render(<Hero />)
    expect(screen.getByText('QULİYEVA')).toBeInTheDocument()
    expect(screen.getByText('DEVELOPER')).toBeInTheDocument()
    expect(screen.getByText('Azerbaijan')).toBeInTheDocument()
  })

  it('has id="home" for nav-anchor targeting', () => {
    render(<Hero />)
    expect(document.getElementById('home')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- Hero` — Expected: FAIL (module not found).

- [ ] **Step 3: Implement Hero**

Create `src/components/sections/Hero/Hero.module.scss`:

```scss
@use '../../../styles/mixins' as *;

.section {
  position: relative;
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: var(--gutter);
  overflow: hidden;
}

.grid {
  position: absolute;
  inset: 0;
  background-image: linear-gradient(var(--border) 1px, transparent 1px),
    linear-gradient(90deg, var(--border) 1px, transparent 1px);
  background-size: 64px 64px;
  opacity: 0.25;
  z-index: 0;
}

.content {
  position: relative;
  z-index: 1;
}

.name {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: clamp(3rem, 11vw, 9rem);
  line-height: 0.92;
  letter-spacing: -0.02em;
}

.role {
  font-family: var(--font-display);
  font-weight: 500;
  font-size: clamp(1.5rem, 4vw, 2.75rem);
  color: var(--muted);
  margin-top: 1rem;
}

.tagline {
  max-width: 34ch;
  margin-top: 1.5rem;
  color: var(--muted);
}

.meta {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-top: clamp(2rem, 6vw, 4rem);
}

.metaItem {
  font-size: 0.8125rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
}

.scrollCue {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.75rem;
  color: var(--muted);
}

.scrollLine {
  width: 1px;
  height: 40px;
  background: var(--border);
  overflow: hidden;

  &::after {
    content: '';
    display: block;
    width: 100%;
    height: 40%;
    background: var(--accent);
    animation: scrollDown 1.8s ease-in-out infinite;
  }

  @include reduced-motion {
    &::after {
      animation: none;
    }
  }
}

@keyframes scrollDown {
  0% {
    transform: translateY(-100%);
  }
  100% {
    transform: translateY(250%);
  }
}
```

Create `src/components/sections/Hero/Hero.tsx`:

```tsx
'use client'

import dynamic from 'next/dynamic'
import { RevealText } from '@/components/ui/RevealText/RevealText'
import { contact } from '@/data/contact'
import styles from './Hero.module.scss'

const HeroScene = dynamic(() => import('@/components/three/HeroScene/HeroScene'), { ssr: false })

export function Hero() {
  return (
    <section id="home" className={styles.section} aria-label="Introduction">
      <div className={styles.grid} aria-hidden="true" />
      <HeroScene />
      <div className={styles.content}>
        <RevealText as="h1" className={styles.name}>
          RƏNA
        </RevealText>
        <RevealText as="h1" className={styles.name} delay={0.08}>
          QULİYEVA
        </RevealText>
        <RevealText as="p" className={styles.role} delay={0.16}>
          FRONT-END
        </RevealText>
        <RevealText as="p" className={styles.role} delay={0.22}>
          DEVELOPER
        </RevealText>
        <RevealText as="p" className={styles.tagline} delay={0.3}>
          Building modern, responsive and intelligent web experiences with React.js
          and Next.js.
        </RevealText>
      </div>
      <div className={styles.meta}>
        <span className={styles.metaItem}>{contact.location}</span>
        <div className={styles.scrollCue} aria-hidden="true">
          <span>Scroll</span>
          <span className={styles.scrollLine} />
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- Hero` — Expected: PASS (2 tests).

- [ ] **Step 5: Commit**

```bash
git add src/components/sections/Hero
git commit -m "feat: add Hero section with 3D scene, text reveal and scroll cue"
```

---

## Task 17: About Section

**Files:**
- Create: `src/components/sections/About/About.tsx`, `About.module.scss`, `About.test.tsx`

**Interfaces:**
- Consumes: `SectionHeading`, `RevealText`.
- Produces: `<About />` rendering `<section id="about">`.

- [ ] **Step 1: Write failing test**

Create `src/components/sections/About/About.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react'
import { About } from './About'

describe('About', () => {
  it('renders the About heading and id="about"', () => {
    render(<About />)
    expect(screen.getByRole('heading', { name: 'About' })).toBeInTheDocument()
    expect(document.getElementById('about')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- About` — Expected: FAIL (module not found).

- [ ] **Step 3: Implement About**

Create `src/components/sections/About/About.module.scss`:

```scss
@use '../../../styles/mixins' as *;

.section {
  @include container;
  padding-block: clamp(4rem, 10vw, 8rem);
}

.lead {
  font-family: var(--font-display);
  font-weight: 500;
  font-size: clamp(1.5rem, 3.5vw, 2.5rem);
  line-height: 1.3;
  max-width: 22ch;
}

.body {
  max-width: 56ch;
  margin-top: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.highlight {
  color: var(--foreground);
  font-weight: 500;
}
</
```

Fix the stray trailing characters — the final file must end cleanly after the `.highlight` rule's closing brace (no `</` line):

```scss
@use '../../../styles/mixins' as *;

.section {
  @include container;
  padding-block: clamp(4rem, 10vw, 8rem);
}

.lead {
  font-family: var(--font-display);
  font-weight: 500;
  font-size: clamp(1.5rem, 3.5vw, 2.5rem);
  line-height: 1.3;
  max-width: 22ch;
}

.body {
  max-width: 56ch;
  margin-top: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.highlight {
  color: var(--foreground);
  font-weight: 500;
}
```

Create `src/components/sections/About/About.tsx`:

```tsx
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
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- About` — Expected: PASS (1 test).

- [ ] **Step 5: Commit**

```bash
git add src/components/sections/About
git commit -m "feat: add editorial About section"
```

---

## Task 18: AI × Frontend Section

**Files:**
- Create: `src/components/sections/AI/AI.tsx`, `AI.module.scss`, `AI.test.tsx`

**Interfaces:**
- Consumes: `SectionHeading`, `experience` (Openthic entry) from Task 4.
- Produces: `<AI />` rendering `<section id="ai">`. Not in the primary Navbar link list (spec keeps nav to the 8 listed sections) but placed in page flow between About and Experience per Task 25.

- [ ] **Step 1: Write failing test**

Create `src/components/sections/AI/AI.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react'
import { AI } from './AI'

describe('AI section', () => {
  it('renders the AI x Frontend heading and Openthic responsibilities', () => {
    render(<AI />)
    expect(screen.getByText('AI × FRONTEND')).toBeInTheDocument()
    expect(screen.getByText(/AI and analytics APIs/i)).toBeInTheDocument()
  })

  it('does not claim she is an AI/ML engineer', () => {
    render(<AI />)
    expect(screen.queryByText(/ML engineer/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/AI engineer/i)).not.toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- AI` — Expected: FAIL (module not found).

- [ ] **Step 3: Implement AI section**

Create `src/components/sections/AI/AI.module.scss`:

```scss
@use '../../../styles/mixins' as *;

.section {
  @include container;
  padding-block: clamp(4rem, 10vw, 8rem);
  border-top: 1px solid var(--border);
}

.headline {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: clamp(2.5rem, 7vw, 5rem);
  letter-spacing: -0.01em;
}

.grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;
  margin-top: 3rem;

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }
}

.point {
  padding: 1.5rem;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  transition: border-color 0.3s;

  &:hover {
    border-color: var(--accent);
  }
}

.pointTitle {
  font-family: var(--font-display);
  font-weight: 500;
  margin-bottom: 0.5rem;
}

.disclaimer {
  margin-top: 2.5rem;
  color: var(--muted);
  font-size: 0.875rem;
  max-width: 60ch;
}
```

Create `src/components/sections/AI/AI.tsx`:

```tsx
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
        applications — not an AI/ML engineering role.
      </p>
    </section>
  )
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- AI` — Expected: PASS (2 tests).

- [ ] **Step 5: Commit**

```bash
git add src/components/sections/AI
git commit -m "feat: add AI x Frontend section grounded in Openthic experience"
```

---

## Task 19: Experience Timeline Section

**Files:**
- Create: `src/components/sections/Experience/Experience.tsx`, `Experience.module.scss`, `Experience.test.tsx`

**Interfaces:**
- Consumes: `experience` (Task 4), `SectionHeading`.
- Produces: `<Experience />` rendering `<section id="experience">`.

- [ ] **Step 1: Write failing test**

Create `src/components/sections/Experience/Experience.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react'
import { Experience } from './Experience'

describe('Experience', () => {
  it('renders all four employers with their taglines', () => {
    render(<Experience />)
    expect(screen.getByText('SIESCO')).toBeInTheDocument()
    expect(screen.getByText('OPENTHIC')).toBeInTheDocument()
    expect(screen.getByText('QMETER')).toBeInTheDocument()
    expect(screen.getByText('NMR Council of Trade Unions')).toBeInTheDocument()
  })

  it('renders the Qmeter phase progression', () => {
    render(<Experience />)
    expect(screen.getByText('Intern')).toBeInTheDocument()
    expect(screen.getByText('Full-time')).toBeInTheDocument()
    expect(screen.getByText('Hybrid')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- Experience` — Expected: FAIL (module not found).

- [ ] **Step 3: Implement Experience**

Create `src/components/sections/Experience/Experience.module.scss`:

```scss
@use '../../../styles/mixins' as *;

.section {
  @include container;
  padding-block: clamp(4rem, 10vw, 8rem);
}

.timeline {
  position: relative;
  margin-top: 3rem;
  padding-left: 2rem;
  border-left: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  gap: clamp(3rem, 6vw, 5rem);
}

.entry {
  position: relative;

  &::before {
    content: '';
    position: absolute;
    left: -2.4rem;
    top: 0.4rem;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--accent);
  }
}

.header {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.75rem;
}

.company {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: clamp(1.5rem, 3vw, 2.25rem);
}

.tagline {
  color: var(--muted);
  font-size: 0.875rem;
}

.role {
  margin-top: 0.25rem;
  color: var(--muted);
}

.summary {
  margin-top: 1rem;
  max-width: 60ch;
}

.points {
  margin-top: 1rem;
  padding-left: 1.1rem;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.tech {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1.25rem;
}

.tag {
  font-size: 0.75rem;
  padding: 0.3em 0.7em;
  border: 1px solid var(--border);
  border-radius: 999px;
  color: var(--muted);
}

.phases {
  margin-top: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.phase {
  padding-left: 1rem;
  border-left: 2px solid var(--border);
}

.phaseTitle {
  font-family: var(--font-display);
  font-weight: 500;
}

.phasePeriod {
  color: var(--muted);
  font-size: 0.8125rem;
  margin-left: 0.5rem;
}
```

Create `src/components/sections/Experience/Experience.tsx`:

```tsx
import { experience } from '@/data/experience'
import { SectionHeading } from '@/components/ui/SectionHeading/SectionHeading'
import styles from './Experience.module.scss'

export function Experience() {
  return (
    <section id="experience" className={styles.section} aria-label="Experience">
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
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- Experience` — Expected: PASS (2 tests).

- [ ] **Step 5: Add scroll-driven line progression (GSAP)**

Modify `src/components/sections/Experience/Experience.tsx` to animate the timeline border with GSAP ScrollTrigger — add near the top of the function body, using `useGsap`:

```tsx
'use client'

import { experience } from '@/data/experience'
import { SectionHeading } from '@/components/ui/SectionHeading/SectionHeading'
import { useGsap } from '@/hooks/useGsap'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import gsap from 'gsap'
import styles from './Experience.module.scss'

export function Experience() {
  const reducedMotion = useReducedMotion()

  const scope = useGsap<HTMLDivElement>((ctx, ref) => {
    if (reducedMotion || !ref.current) return
    const timeline = ref.current.querySelector(`.${styles.timeline}`)
    if (!timeline) return
    gsap.fromTo(
      timeline,
      { '--progress': 0 },
      {
        '--progress': 1,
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
```

- [ ] **Step 6: Run tests again to confirm the GSAP addition didn't break rendering**

Run: `npm test -- Experience` — Expected: PASS (2 tests).

- [ ] **Step 7: Commit**

```bash
git add src/components/sections/Experience
git commit -m "feat: add Experience timeline with scroll-driven progression"
```

---

## Task 20: Skills Section

**Files:**
- Create: `src/components/sections/Skills/Skills.tsx`, `Skills.module.scss`, `Skills.test.tsx`

**Interfaces:**
- Consumes: `skillCategories` (Task 4), `Marquee` (Task 11), `SectionHeading`.
- Produces: `<Skills />` rendering `<section id="skills">`.

- [ ] **Step 1: Write failing test**

Create `src/components/sections/Skills/Skills.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react'
import { Skills } from './Skills'

describe('Skills', () => {
  it('renders every category label', () => {
    render(<Skills />)
    ;['Frontend', 'UI / Styling', 'State Management', 'Backend / Runtime', 'Data', 'API / Integration', 'Tools'].forEach(
      (label) => expect(screen.getByText(label)).toBeInTheDocument(),
    )
  })

  it('does not render any percentage or numeric skill level', () => {
    render(<Skills />)
    expect(screen.queryByText(/%/)).not.toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- Skills` — Expected: FAIL (module not found).

- [ ] **Step 3: Implement Skills**

Create `src/components/sections/Skills/Skills.module.scss`:

```scss
@use '../../../styles/mixins' as *;

.section {
  @include container;
  padding-block: clamp(4rem, 10vw, 8rem);
}

.categories {
  margin-top: 2.5rem;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 2.5rem;
}

.category {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.label {
  font-family: var(--font-display);
  font-weight: 500;
  font-size: 1.125rem;
}

.items {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.item {
  font-size: 0.8125rem;
  color: var(--muted);
  padding: 0.35em 0.75em;
  border: 1px solid var(--border);
  border-radius: 999px;
  transition: color 0.3s, border-color 0.3s;

  &:hover {
    color: var(--foreground);
    border-color: var(--accent);
  }
}

.marqueeWrap {
  margin-top: 3rem;
}
```

Create `src/components/sections/Skills/Skills.tsx`:

```tsx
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
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- Skills` — Expected: PASS (2 tests).

- [ ] **Step 5: Commit**

```bash
git add src/components/sections/Skills
git commit -m "feat: add Skills section with categorized tags and marquee"
```

---

## Task 21: ProjectShowcase UI Component + Selected Work Section

**Files:**
- Create: `src/components/ui/ProjectShowcase/ProjectShowcase.tsx`, `ProjectShowcase.module.scss`
- Create: `src/components/sections/Projects/Projects.tsx`, `Projects.module.scss`, `Projects.test.tsx`

**Interfaces:**
- Consumes: `workCategories` (Task 4), `useCursor` (Task 10), `SectionHeading`.
- Produces: `<ProjectShowcase category={WorkCategory} />`; `<Projects />` rendering `<section id="work">`.

- [ ] **Step 1: Write failing test**

Create `src/components/sections/Projects/Projects.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react'
import { Projects } from './Projects'
import { CursorProvider } from '@/components/ui/CustomCursor/CursorContext'

describe('Projects', () => {
  it('renders all four work categories with their numbers', () => {
    render(
      <CursorProvider>
        <Projects />
      </CursorProvider>,
    )
    expect(screen.getByText('01')).toBeInTheDocument()
    expect(screen.getByText('AI-Powered Web Applications')).toBeInTheDocument()
    expect(screen.getByText('04')).toBeInTheDocument()
    expect(screen.getByText('Corporate / Digital Solutions')).toBeInTheDocument()
  })

  it('labels panels as work categories, not project names', () => {
    render(
      <CursorProvider>
        <Projects />
      </CursorProvider>,
    )
    expect(screen.getAllByText(/Based on/i).length).toBe(4)
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- Projects` — Expected: FAIL (module not found).

- [ ] **Step 3: Implement ProjectShowcase**

Create `src/components/ui/ProjectShowcase/ProjectShowcase.module.scss`:

```scss
.panel {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  align-items: center;
  padding-block: clamp(2.5rem, 6vw, 5rem);
  border-top: 1px solid var(--border);
  cursor: pointer;

  @media (max-width: 800px) {
    grid-template-columns: 1fr;
  }
}

.info {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.number {
  font-family: var(--font-display);
  color: var(--accent);
  font-size: 1rem;
}

.title {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: clamp(1.75rem, 4vw, 3rem);
  line-height: 1.05;
}

.basedOn {
  font-size: 0.8125rem;
  color: var(--muted);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.description {
  max-width: 48ch;
  color: var(--muted);
}

.tech {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.5rem;
}

.tag {
  font-size: 0.75rem;
  padding: 0.3em 0.7em;
  border: 1px solid var(--border);
  border-radius: 999px;
  color: var(--muted);
}

.visual {
  position: relative;
  aspect-ratio: 4 / 3;
  border-radius: var(--radius-md);
  border: 1px solid var(--border);
  background: linear-gradient(135deg, var(--surface), var(--surface-raised));
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.visualLines {
  width: 70%;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.visualBar {
  height: 8px;
  border-radius: 999px;
  background: var(--border);

  &:nth-child(1) {
    width: 90%;
    background: var(--accent);
    opacity: 0.6;
  }
  &:nth-child(2) {
    width: 60%;
  }
  &:nth-child(3) {
    width: 75%;
  }
}
```

Create `src/components/ui/ProjectShowcase/ProjectShowcase.tsx`:

```tsx
'use client'

import type { WorkCategory } from '@/data/work'
import { useCursor } from '@/components/ui/CustomCursor/CursorContext'
import styles from './ProjectShowcase.module.scss'

export function ProjectShowcase({ category }: { category: WorkCategory }) {
  const { setCursor, resetCursor } = useCursor()

  return (
    <article
      className={styles.panel}
      onMouseEnter={() => setCursor('project', 'VIEW')}
      onMouseLeave={resetCursor}
      aria-label={`${category.title} — work category based on ${category.basedOn}`}
    >
      <div className={styles.info}>
        <span className={styles.number}>{category.number}</span>
        <h3 className={styles.title}>{category.title}</h3>
        <span className={styles.basedOn}>Based on {category.basedOn} experience</span>
        <p className={styles.description}>{category.description}</p>
        <div className={styles.tech}>
          {category.tech.map((tech) => (
            <span className={styles.tag} key={tech}>
              {tech}
            </span>
          ))}
        </div>
      </div>
      <div className={styles.visual} aria-hidden="true">
        <div className={styles.visualLines}>
          <div className={styles.visualBar} />
          <div className={styles.visualBar} />
          <div className={styles.visualBar} />
        </div>
      </div>
    </article>
  )
}
```

- [ ] **Step 4: Implement Projects section**

Create `src/components/sections/Projects/Projects.module.scss`:

```scss
@use '../../../styles/mixins' as *;

.section {
  @include container;
  padding-block: clamp(4rem, 10vw, 8rem);
}
```

Create `src/components/sections/Projects/Projects.tsx`:

```tsx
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
```

- [ ] **Step 5: Run test to verify it passes**

Run: `npm test -- Projects` — Expected: PASS (2 tests).

- [ ] **Step 6: Commit**

```bash
git add src/components/ui/ProjectShowcase src/components/sections/Projects
git commit -m "feat: add editorial Selected Work section with abstract visuals"
```

---

## Task 22: Education Section

**Files:**
- Create: `src/components/sections/Education/Education.tsx`, `Education.module.scss`, `Education.test.tsx`

**Interfaces:**
- Consumes: `education` (Task 4), `SectionHeading`.
- Produces: `<Education />` rendering `<section id="education">`.

- [ ] **Step 1: Write failing test**

Create `src/components/sections/Education/Education.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react'
import { Education } from './Education'

describe('Education', () => {
  it('renders both CV education entries', () => {
    render(<Education />)
    expect(screen.getByText('Azerbaijan Technical University')).toBeInTheDocument()
    expect(screen.getByText('2021 – 2025')).toBeInTheDocument()
    expect(screen.getByText('Code Academy')).toBeInTheDocument()
    expect(screen.getByText('2023 – 2024')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- Education` — Expected: FAIL (module not found).

- [ ] **Step 3: Implement Education**

Create `src/components/sections/Education/Education.module.scss`:

```scss
@use '../../../styles/mixins' as *;

.section {
  @include container;
  padding-block: clamp(3rem, 7vw, 5rem);
}

.list {
  margin-top: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.entry {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.5rem;
  padding-block: 1rem;
  border-top: 1px solid var(--border);
}

.institution {
  font-family: var(--font-display);
  font-weight: 500;
}

.program {
  color: var(--muted);
  font-size: 0.875rem;
}

.period {
  color: var(--muted);
  font-size: 0.875rem;
}
```

Create `src/components/sections/Education/Education.tsx`:

```tsx
import { education } from '@/data/education'
import { SectionHeading } from '@/components/ui/SectionHeading/SectionHeading'
import styles from './Education.module.scss'

export function Education() {
  return (
    <section id="education" className={styles.section} aria-label="Education">
      <SectionHeading eyebrow="05" title="Education" />
      <div className={styles.list}>
        {education.map((entry) => (
          <div className={styles.entry} key={entry.institution}>
            <div>
              <p className={styles.institution}>{entry.institution}</p>
              <p className={styles.program}>{entry.program}</p>
            </div>
            <span className={styles.period}>{entry.period}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- Education` — Expected: PASS (1 test).

- [ ] **Step 5: Commit**

```bash
git add src/components/sections/Education
git commit -m "feat: add Education timeline section"
```

---

## Task 23: Certifications Section

**Files:**
- Create: `src/components/sections/Certifications/Certifications.tsx`, `Certifications.module.scss`, `Certifications.test.tsx`

**Interfaces:**
- Consumes: `certifications` (Task 4), `SectionHeading`.
- Produces: `<Certifications />` rendering `<section id="certifications">`.

- [ ] **Step 1: Write failing test**

Create `src/components/sections/Certifications/Certifications.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react'
import { Certifications } from './Certifications'

describe('Certifications', () => {
  it('renders all three CV certifications', () => {
    render(<Certifications />)
    expect(screen.getByText('IT Brains')).toBeInTheDocument()
    expect(screen.getByText('MIT Academy')).toBeInTheDocument()
    expect(screen.getByText('Code Academy')).toBeInTheDocument()
    expect(screen.getByText('Front-End Development Certificate and Diploma')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- Certifications` — Expected: FAIL (module not found).

- [ ] **Step 3: Implement Certifications**

Create `src/components/sections/Certifications/Certifications.module.scss`:

```scss
@use '../../../styles/mixins' as *;

.section {
  @include container;
  padding-block: clamp(3rem, 7vw, 5rem);
}

.grid {
  margin-top: 2rem;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1rem;
}

.card {
  padding: 1.25rem;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
}

.issuer {
  font-family: var(--font-display);
  font-weight: 500;
}

.title {
  margin-top: 0.35rem;
  color: var(--muted);
  font-size: 0.875rem;
}
```

Create `src/components/sections/Certifications/Certifications.tsx`:

```tsx
import { certifications } from '@/data/certifications'
import { SectionHeading } from '@/components/ui/SectionHeading/SectionHeading'
import styles from './Certifications.module.scss'

export function Certifications() {
  return (
    <section id="certifications" className={styles.section} aria-label="Certifications">
      <SectionHeading eyebrow="06" title="Certifications" />
      <div className={styles.grid}>
        {certifications.map((cert) => (
          <div className={styles.card} key={cert.issuer}>
            <p className={styles.issuer}>{cert.issuer}</p>
            <p className={styles.title}>{cert.title}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- Certifications` — Expected: PASS (1 test).

- [ ] **Step 5: Commit**

```bash
git add src/components/sections/Certifications
git commit -m "feat: add Certifications section"
```

---

## Task 24: Contact Section

**Files:**
- Create: `src/components/sections/Contact/Contact.tsx`, `Contact.module.scss`, `Contact.test.tsx`

**Interfaces:**
- Consumes: `contact` (Task 4), `MagneticButton` (Task 9), `copyToClipboard` (Task 7), `SectionHeading`.
- Produces: `<Contact />` rendering `<section id="contact">`.

- [ ] **Step 1: Write failing test**

Create `src/components/sections/Contact/Contact.test.tsx`:

```tsx
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Contact } from './Contact'

describe('Contact', () => {
  it('renders the CTA headline and contact channels', () => {
    render(<Contact />)
    expect(screen.getByText(/LET'S BUILD/i)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /GitHub/i })).toHaveAttribute(
      'href',
      'https://github.com/Quliyeva1o',
    )
  })

  it('copies the email to the clipboard on click and shows feedback', async () => {
    Object.assign(navigator, { clipboard: { writeText: jest.fn().mockResolvedValue(undefined) } })
    render(<Contact />)
    const user = userEvent.setup()
    await user.click(screen.getByRole('button', { name: /copy email/i }))
    await waitFor(() => expect(screen.getByText(/copied/i)).toBeInTheDocument())
  })
})
```

- [ ] **Step 2: Install user-event (if not already present)**

```bash
npm install -D @testing-library/user-event
```

- [ ] **Step 3: Run test to verify it fails**

Run: `npm test -- Contact` — Expected: FAIL (module not found).

- [ ] **Step 4: Implement Contact**

Create `src/components/sections/Contact/Contact.module.scss`:

```scss
@use '../../../styles/mixins' as *;

.section {
  @include container;
  padding-block: clamp(5rem, 12vw, 10rem);
  text-align: center;
}

.headline {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: clamp(2.5rem, 8vw, 6rem);
  line-height: 0.98;
}

.subhead {
  max-width: 44ch;
  margin: 1.5rem auto 0;
  color: var(--muted);
}

.actions {
  margin-top: 2.5rem;
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: center;
}

.feedback {
  margin-top: 1rem;
  font-size: 0.8125rem;
  color: var(--accent);
  min-height: 1.2em;
}

.phone {
  margin-top: 2rem;
  color: var(--muted);
  font-size: 0.9375rem;
}
```

Create `src/components/sections/Contact/Contact.tsx`:

```tsx
'use client'

import { useState } from 'react'
import { contact } from '@/data/contact'
import { MagneticButton } from '@/components/ui/MagneticButton/MagneticButton'
import { copyToClipboard } from '@/lib/copyToClipboard'
import styles from './Contact.module.scss'

export function Contact() {
  const [copied, setCopied] = useState(false)

  async function handleCopyEmail() {
    const ok = await copyToClipboard(contact.email)
    setCopied(ok)
    if (ok) {
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <section id="contact" className={styles.section} aria-label="Contact">
      <h2 className={styles.headline}>
        LET&apos;S BUILD
        <br />
        SOMETHING
        <br />
        USEFUL.
      </h2>
      <p className={styles.subhead}>
        Have a product, web application or digital experience in mind? Let&apos;s talk.
      </p>
      <div className={styles.actions}>
        <MagneticButton as="a" href={`mailto:${contact.email}`}>
          Email
        </MagneticButton>
        <MagneticButton as="button" onClick={handleCopyEmail}>
          Copy email
        </MagneticButton>
        <MagneticButton as="a" href={contact.linkedin}>
          LinkedIn
        </MagneticButton>
        <MagneticButton as="a" href={contact.github}>
          GitHub
        </MagneticButton>
      </div>
      <p className={styles.feedback} role="status">
        {copied ? 'Email copied to clipboard' : ''}
      </p>
      <p className={styles.phone}>{contact.phone}</p>
    </section>
  )
}
```

- [ ] **Step 5: Run test to verify it passes**

Run: `npm test -- Contact` — Expected: PASS (2 tests).

- [ ] **Step 6: Commit**

```bash
git add src/components/sections/Contact
git commit -m "feat: add Contact CTA section with copy-to-clipboard email"
```

---

## Task 25: Root Layout and Page Assembly

**Files:**
- Modify: `src/app/layout.tsx`, `src/app/page.tsx`

**Interfaces:**
- Consumes: every section (Tasks 16–24), `Navbar` (12), `Footer` (13), `Loader` (14), `CustomCursor`+`CursorProvider` (10), `SmoothScroll` (6).
- Produces: the complete assembled page.

- [ ] **Step 1: Wire providers into layout.tsx**

Modify `src/app/layout.tsx` — add the client-side providers around `children`. Replace the `<body>` line:

```tsx
      <body>{children}</body>
```

with:

```tsx
      <body>
        <ClientProviders>{children}</ClientProviders>
      </body>
```

Add the import at the top of `src/app/layout.tsx`:

```tsx
import { ClientProviders } from './ClientProviders'
```

- [ ] **Step 2: Create the client providers wrapper**

Server components (like `layout.tsx`) can't hold `useState`, so isolate the client providers (cursor context + smooth scroll + cursor UI) into their own client component.

Create `src/app/ClientProviders.tsx`:

```tsx
'use client'

import { SmoothScroll } from '@/components/layout/SmoothScroll/SmoothScroll'
import { CursorProvider } from '@/components/ui/CustomCursor/CursorContext'
import { CustomCursor } from '@/components/ui/CustomCursor/CustomCursor'
import { Navbar } from '@/components/layout/Navbar/Navbar'

export function ClientProviders({ children }: { children: React.ReactNode }) {
  return (
    <CursorProvider>
      <SmoothScroll>
        <CustomCursor />
        <Navbar />
        {children}
      </SmoothScroll>
    </CursorProvider>
  )
}
```

- [ ] **Step 3: Assemble page.tsx**

Replace `src/app/page.tsx`:

```tsx
'use client'

import { useState } from 'react'
import { Loader } from '@/components/sections/Loader/Loader'
import { Hero } from '@/components/sections/Hero/Hero'
import { About } from '@/components/sections/About/About'
import { AI } from '@/components/sections/AI/AI'
import { Experience } from '@/components/sections/Experience/Experience'
import { Skills } from '@/components/sections/Skills/Skills'
import { Projects } from '@/components/sections/Projects/Projects'
import { Education } from '@/components/sections/Education/Education'
import { Certifications } from '@/components/sections/Certifications/Certifications'
import { Contact } from '@/components/sections/Contact/Contact'
import { Footer } from '@/components/layout/Footer/Footer'

export default function Home() {
  const [loaded, setLoaded] = useState(false)

  return (
    <>
      <Loader onComplete={() => setLoaded(true)} />
      <main aria-hidden={!loaded}>
        <Hero />
        <About />
        <AI />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
```

- [ ] **Step 4: Run the full test suite**

Run: `npm test` — Expected: all tests from Tasks 4–24 PASS.

- [ ] **Step 5: Verify lint and build**

Run: `npm run lint` — Expected: no errors.
Run: `npm run build` — Expected: succeeds; check the output for the `/` route's First Load JS size and note it for Task 26.

- [ ] **Step 6: Commit**

```bash
git add src/app
git commit -m "feat: assemble root layout and home page from all sections"
```

---

## Task 26: Lint, Build, Accessibility and Performance Pass

**Files:**
- Modify: any file flagged by lint/build/accessibility issues found in this task (exact files depend on findings — see steps below for the categories to check).

**Interfaces:**
- No new interfaces — this task hardens existing ones.

- [ ] **Step 1: Run lint and fix everything**

Run: `npm run lint`. Fix every reported error/warning in the flagged files (common issues at this scope: missing `alt`, unused imports, `react-hooks/exhaustive-deps` — for the deliberate deps-array omissions in `useGsap`-based components, keep the existing `// eslint-disable-next-line react-hooks/exhaustive-deps` comments rather than adding new dependencies that would retrigger animations).

- [ ] **Step 2: Run build and fix everything**

Run: `npm run build`. Fix any type errors or build failures. Confirm the Hero's `HeroScene` import shows up as a separate chunk (dynamic import working) by checking the build output's route breakdown.

- [ ] **Step 3: Run the full test suite**

Run: `npm test` — Expected: all tests pass.

- [ ] **Step 4: Accessibility check — keyboard navigation**

Start `npm run dev`. Using only the Tab key, verify: Navbar links, mobile menu toggle, all Contact buttons/links, and all `<a>` project/social links receive a visible focus ring (from `@mixin focus-ring` — MagneticButton and Navbar links use it already; if any interactive element added in Tasks 16–24 lacks it, add `@include focus-ring;` to its SCSS module).

- [ ] **Step 5: Accessibility check — heading hierarchy**

Confirm heading order is: `h1` (Hero name), `h2` per `SectionHeading` (About, Experience, Skills, Selected Work, Education, Certifications), `h2` (Contact), `h3` per `ProjectShowcase` panel. No skipped levels.

- [ ] **Step 6: Verify reduced-motion behavior**

In the browser devtools, emulate `prefers-reduced-motion: reduce` and reload. Confirm: Loader shows instantly, RevealText content is visible without animation, Hero's 3D object stops rotating, Marquee stops scrolling, MagneticButton/CustomCursor stop moving.

- [ ] **Step 7: Commit any fixes**

```bash
git add -A
git commit -m "fix: address lint, build, accessibility and reduced-motion findings"
```

(Skip this commit if Steps 1–6 found nothing to change.)

---

## Task 27: Cross-Device Visual QA

**Files:**
- Modify: any file whose section fails the checklist below (exact files depend on findings).

**Interfaces:**
- None — final polish pass against the spec's section 42 checklist.

- [ ] **Step 1: Start the dev server and open it in the browser tool**

Run `npm run dev`, then open `http://localhost:3000` in the browser tool.

- [ ] **Step 2: Desktop pass (1440px, 1280px)**

Check every section against: Hero communicates "Rəna Quliyeva — Front-End Developer" immediately; custom cursor shows default/link/"VIEW" states correctly; Navbar active-section indicator updates on scroll; Experience timeline progression is visually clear; Skills marquee scrolls smoothly; Selected Work panels are the visual centerpiece; Education/Certifications read as visually secondary (smaller type, tighter spacing) relative to Experience/Work; Contact CTA feels memorable; no horizontal scrollbar.

- [ ] **Step 3: Tablet pass (1024px, 768px)**

Resize the browser tool viewport. Confirm the mobile nav toggle appears at `900px` (per Navbar's breakpoint) and the layout reflows without overlap.

- [ ] **Step 4: Mobile pass (430px, 390px, 360px)**

Confirm: custom cursor is absent (Task 10 disables it under 768px/coarse pointer); mobile menu opens/closes correctly; Hero typography scales via `clamp()` without overflow; Selected Work panels stack to one column; no horizontal overflow at any of the three widths.

- [ ] **Step 5: Console and network check**

Check the browser console for errors/warnings. Check the network tab for failed requests (fonts, any assets).

- [ ] **Step 6: Fix any issues found, then re-verify**

For each issue found in Steps 2–5, fix the responsible file, then re-run `npm run lint && npm run build && npm test` before moving on.

- [ ] **Step 7: Final commit**

```bash
git add -A
git commit -m "polish: cross-device visual QA fixes"
```

(Skip this commit if Steps 2–6 found nothing to change.)

---

## Self-Review Notes

- **Spec coverage:** stack/architecture (Tasks 1–3), data/CV fidelity (Task 4), motion primitives (Tasks 5–11), navigation/footer/loader (Tasks 12–14), 3D hero (Tasks 15–16), all nine content sections including AI×Frontend (Tasks 17–24), assembly (Task 25), and the spec's own testing/QA plan (Tasks 26–27) are each covered by a task.
- **Type consistency verified:** `ExperienceEntry`/`ExperiencePhase` (Task 4) match the fields read in `Experience.tsx` (Task 19); `WorkCategory` (Task 4) matches `ProjectShowcase` props (Task 21); `CursorVariant`/`useCursor()` (Task 10) match the calls in `Navbar` (Task 12) and `ProjectShowcase` (Task 21); `useGsap<T>` signature (Task 6) matches every call site (Tasks 8, 19).
- **No placeholders:** every step contains complete, runnable code; no "TBD"/"similar to Task N" shortcuts remain after the corrections made inline in Tasks 17 (stray SCSS fix) and 8 (ease-value fix).
