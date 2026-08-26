'use client'

import { useEffect, useRef, useState } from 'react'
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
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // Intentional mount-flag pattern: SSR/first hydration always renders null,
    // then this flips to the real client value — avoids a hydration mismatch
    // on touch devices where the server can't know the viewport.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted || isTouchOrSmall || reducedMotion) return

    function handleMove(event: MouseEvent) {
      gsap.to(dotRef.current, { x: event.clientX, y: event.clientY, duration: 0.1 })
      gsap.to(ringRef.current, { x: event.clientX, y: event.clientY, duration: 0.35, ease: 'power3.out' })
    }

    window.addEventListener('mousemove', handleMove)
    return () => window.removeEventListener('mousemove', handleMove)
  }, [mounted, isTouchOrSmall, reducedMotion])

  // Render nothing until mounted so the SSR/first-hydration pass never has to
  // guess the real device's viewport — avoids a hydration mismatch on touch devices.
  if (!mounted || isTouchOrSmall) return null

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
