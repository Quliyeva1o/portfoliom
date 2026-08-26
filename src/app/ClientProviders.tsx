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
