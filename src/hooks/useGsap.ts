'use client'

import { useLayoutEffect, useRef, type RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export function useGsap<T extends HTMLElement>(
  callback: (context: gsap.Context, scope: RefObject<T | null>) => void,
  deps: unknown[] = [],
): RefObject<T | null> {
  const scope = useRef<T>(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(function (this: gsap.Context) {
      callback(this, scope)
    }, scope)
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return scope
}
