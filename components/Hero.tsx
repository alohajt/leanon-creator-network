'use client'

import { useLanguage } from '@/context/LanguageContext'
import t from '@/lib/i18n'

export default function Hero() {
  const { lang } = useLanguage()
  const h = t[lang].hero
  const isZh = lang === 'zh'

  return (
    <section id="home" className="hero">
      <div className="hero-glow" />
      <div className="hero-grid" />

      <div className="hero-body">
        <div className="hero-tag">
          <span className="hero-tag-dot" />
          {h.tag}
        </div>
        <h1 className={`hero-title${isZh ? ' zh-text' : ''}`}>
          LEAN<span className="text-pink">ON</span>
          <br />{isZh ? <span className="text-pink">{h.title[2]}</span> : 'CREATOR'}
          <br /><span className="text-cyan">{isZh ? h.title[3] : 'NETWORK'}</span>
        </h1>
        <p className="hero-sub">{h.sub}</p>
        <div className="hero-ctas">
          <a href="#apply" className="btn-solid">{h.cta1}</a>
          <a href="#creators" className="btn-ghost">{h.cta2}</a>
        </div>
      </div>

      <div className="hero-stats">
        <div className="stat-card">
          <div className={`stat-n${isZh ? ' zh-stat' : ''}`}>{h.stat1n}</div>
          <div className="stat-l">{h.stat1l}</div>
        </div>
        <div className="stat-card">
          <div className="stat-n pk">{h.stat2n}</div>
          <div className="stat-l">{h.stat2l}</div>
        </div>
        <div className="stat-card">
          <div className="stat-n">{h.stat3n}</div>
          <div className="stat-l">{h.stat3l}</div>
        </div>
      </div>
    </section>
  )
}
