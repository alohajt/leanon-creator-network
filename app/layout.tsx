import type { Metadata } from 'next'
import { Bebas_Neue, Syne, Outfit } from 'next/font/google'
import './globals.css'

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas',
})
const syne = Syne({ subsets: ['latin'], variable: '--font-syne' })
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' })

export const metadata: Metadata = {
  title: 'LeanOn Creator Network LLC — TikTok LIVE Creator Network',
  description:
    'A U.S.-based TikTok LIVE Creator Network helping creators grow through livestream training, content strategy, schedule management, and monetization support.',
  openGraph: {
    title: 'LeanOn Creator Network LLC',
    description: 'U.S.-based TikTok LIVE Creator Network',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bebasNeue.variable} ${syne.variable} ${outfit.variable}`}>
      <body>{children}</body>
    </html>
  )
}
