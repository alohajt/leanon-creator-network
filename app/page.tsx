'use client'

import { LanguageProvider } from '@/context/LanguageContext'
import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Creators from '@/components/Creators'
import Apply from '@/components/Apply'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <LanguageProvider>
      <Nav />
      <Hero />
      <About />
      <Creators />
      <Apply />
      <Contact />
      <Footer />
    </LanguageProvider>
  )
}
