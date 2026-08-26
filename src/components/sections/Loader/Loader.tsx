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
