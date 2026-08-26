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
