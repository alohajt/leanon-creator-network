'use client'

import { useLanguage } from '@/context/LanguageContext'
import t from '@/lib/i18n'

export default function Footer() {
  const { lang } = useLanguage()

  return (
    <footer className="footer-bar">
      <div className="f-logo">
        LEAN<span className="logo-accent">ON</span> CREATOR NETWORK LLC
      </div>
      <div className="f-copy">{t[lang].footer.copy}</div>
    </footer>
  )
}
