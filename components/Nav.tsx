'use client'

import { useLanguage } from '@/context/LanguageContext'
import t from '@/lib/i18n'

export default function Nav() {
  const { lang, toggle } = useLanguage()
  const n = t[lang].nav

  return (
    <nav>
      <a href="#home" className="logo">
        LEAN<span className="logo-accent">ON</span>
      </a>
      <div className="nav-right">
        <ul className="nav-links">
          <li><a href="#about">{n.about}</a></li>
          <li><a href="#creators">{n.creators}</a></li>
          <li><a href="#contact">{n.contact}</a></li>
          <li><a href="#apply" className="nav-apply">{n.apply}</a></li>
        </ul>
        <button className="lang-toggle" onClick={toggle} aria-label="Toggle language">
          {lang === 'en' ? '中文' : 'EN'}
        </button>
      </div>
    </nav>
  )
}
