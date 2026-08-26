import type { Metadata } from 'next'
import { Space_Grotesk, Inter } from 'next/font/google'
import { ClientProviders } from './ClientProviders'
import './globals.scss'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
})

const SITE_URL = 'https://rena-quliyeva.dev'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Rəna Quliyeva — Front-End Developer',
  description:
    'Rəna Quliyeva is a Front-End Developer from Azerbaijan building responsive, accessible interfaces and AI-driven web applications with React.js and Next.js.',
  openGraph: {
    title: 'Rəna Quliyeva — Front-End Developer',
    description:
      'Front-End Developer building modern, responsive and intelligent web experiences with React.js and Next.js.',
    url: SITE_URL,
    siteName: 'Rəna Quliyeva',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rəna Quliyeva — Front-End Developer',
    description:
      'Front-End Developer building modern, responsive and intelligent web experiences with React.js and Next.js.',
  },
  alternates: {
    canonical: SITE_URL,
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body>
        <ClientProviders>{children}</ClientProviders>
      </body>
    </html>
  )
}
