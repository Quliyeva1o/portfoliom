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

  const scope = useGsap<HTMLDivElement>((ctx, scopeRef) => {
    if (reducedMotion || !scopeRef.current) return
    const inner = ctx.selector?.('[data-reveal-inner]')
    if (!inner || inner.length === 0) return
    gsap.set(inner, { yPercent: 110 })
    gsap.to(inner, {
      yPercent: 0,
      duration: 0.9,
      delay,
      ease: 'power3.out',
      scrollTrigger: { trigger: scopeRef.current, start: 'top 85%' },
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
