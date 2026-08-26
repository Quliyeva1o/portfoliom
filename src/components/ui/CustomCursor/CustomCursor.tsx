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
