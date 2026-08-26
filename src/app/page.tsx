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
