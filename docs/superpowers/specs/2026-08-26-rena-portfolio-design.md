# Rəna Quliyeva Portfolio — Design Spec

Date: 2026-08-26

## Purpose

A premium, editorial, dark-first personal portfolio for Rəna Quliyeva, positioning
her as a Front-End Developer specializing in React.js, Next.js, TypeScript and
AI-driven web applications. Built from scratch (empty workspace). Content is
strictly sourced from her CV — no invented employers, projects, metrics, or
credentials.

## Stack

- Next.js 14 (App Router) + TypeScript + React
- Styling: CSS Modules / SCSS Modules per component (no Tailwind as primary system)
- Motion: GSAP + ScrollTrigger
- Smooth scroll: Lenis, via a reusable `SmoothScroll` provider wired to ScrollTrigger
- 3D hero: Three.js via `@react-three/fiber` + `@react-three/drei`, dynamically
  imported (client-only, `ssr:false`) and kept lightweight (low-poly abstract
  object representing frontend × AI intersection, subtle rotation/parallax,
  respects `prefers-reduced-motion`, disabled/simplified on low-end/mobile)
- Fonts: `next/font/google` — Space Grotesk (display/headings), Inter (body/UI)
- Theme: dark-only for v1 (CSS variables token-based so light mode can be added later)
- Accent: restrained cyan-blue (~#5B8CFF family) against near-black/charcoal
- Lint: ESLint (Next.js default config)

## Architecture

```
src/
  app/
    layout.tsx          — fonts, metadata, SmoothScroll + CustomCursor providers
    page.tsx             — assembles sections in order
    globals.scss         — reset, tokens, typography, a11y utilities only
    not-found.tsx
    robots.ts / sitemap.ts

  components/
    layout/Navbar, Footer, SmoothScroll
    sections/Loader, Hero, About, AI, Experience, Skills, Projects, Education,
      Certifications, Contact
    ui/MagneticButton, RevealText, CustomCursor, SectionHeading, ProjectShowcase,
      Marquee
    three/HeroScene (R3F canvas, dynamically imported)

  data/
    experience.ts, skills.ts, certifications.ts, education.ts, work.ts
    — typed content modules sourced only from the CV; sections are presentational
      and read from these.

  hooks/
    useGsap.ts, useMediaQuery.ts, useLenis.ts, useReducedMotion.ts

  styles/
    variables.scss, mixins.scss, typography.scss, utilities.scss
```

Each section component owns its own `*.module.scss`. Global SCSS is limited to
reset/tokens/typography/utilities per the spec's CSS Module requirement.

## Content mapping (CV → sections)

- **Hero**: RƏNA QULİYEVA / FRONT-END DEVELOPER, location, scroll cue, 3D object
- **About**: editorial rewrite of CV summary — React/Next.js/AI focus, responsive
  UI, API integration, UX/UI + performance optimization, Agile/Scrum, corporate +
  freelance experience
- **AI × Frontend**: dedicated section built from Openthic responsibilities only
  (AI-powered web apps, AI/analytics API integration, scalable UI, automation,
  intelligent decision-making) — explicitly framed as Front-End Developer with AI
  application experience, not an ML engineer
- **Experience**: editorial vertical timeline — Siesco, Openthic, Qmeter (Intern →
  Full-time → Hybrid progression as one continuous entry), NMR Council of Trade
  Unions (freelance) — company/role/date/description/tech per entry, exactly as
  given in the CV
- **Skills**: grouped by category (Frontend, UI/Styling, State Management,
  Backend/Runtime, Data, API/Integration, Tools) from the CV list only, presented
  via marquee/animated lists/hover groups — no percentage bars, no invented
  proficiency levels
- **Selected Work**: four case-study-style panels labeled as work categories
  (AI-Powered Web Applications / Customer Experience Platform / Dynamic Web
  Application / Corporate Digital Solutions), each tied to its real CV employer,
  with abstract CSS/SVG-based interface-inspired visuals (no fake screenshots, no
  invented project names/URLs/metrics)
- **Education**: Azerbaijan Technical University (IT, Bachelor, 2021–2025), Code
  Academy (MERN Stack, 2023–2024) — editorial timeline, visually secondary
- **Certifications**: IT Brains, MIT Academy, Code Academy — minimal, visually
  secondary to Experience/Projects
- **Contact**: "LET'S BUILD SOMETHING USEFUL." CTA with email (copy-to-clipboard +
  mailto), phone, GitHub, LinkedIn — magnetic buttons
- **Footer**: name/role/location + social links + dynamic year

Soft skills (Problem Solving, Teamwork, Adaptability, Responsibility, Creativity,
Agile/Scrum, Planning) are woven into About/Experience copy, not listed as cards.
No language-proficiency content (not present in CV).

## Motion inventory (from prompt, all in scope)

Hero text reveal, R3F hero object entrance + idle motion, section scroll-reveals,
experience timeline progression (line draw + text reveal on scroll), project
panel scroll reveal with pinned/horizontal-scroll behavior, skills marquee,
hover interactions (project hover "VIEW", nav links, buttons), magnetic buttons
(contact + CTAs), custom cursor states (default/link/project), nav
scroll-transition + active-section indicator + mobile menu animation, loader
entrance sequence, subtle parallax, smooth scroll (Lenis + ScrollTrigger). All
gated behind `prefers-reduced-motion`; custom cursor and heavy motion disabled
on touch/mobile.

## Error handling / edge cases

- 3D canvas: wrap in error boundary + capability check; fall back to a static
  gradient/SVG hero background if WebGL unavailable or context lost.
- Reduced motion / touch: covered above.
- Copy-email: clipboard API with a visible fallback (select text) if permission
  denied.

## Testing plan

1. `npm run lint` — fix all errors
2. `npm run build` — fix all errors
3. `npm run dev` — visual QA via browser tool at 1440/1280/1024/768/430/390/360px:
   navigation, all section animations, external links, console errors, image
   loading, no horizontal overflow, keyboard focus states, reduced-motion
   behavior, custom cursor disabled on mobile emulation.

## Out of scope for v1

Light mode toggle, invented project screenshots/metrics, language-proficiency
section, master's-level education content — all per explicit CV-fidelity rules.
