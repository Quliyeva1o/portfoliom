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
