'use client'

import { useLanguage } from '@/context/LanguageContext'
import t from '@/lib/i18n'

const pillIcons = ['📍', '🎥', '📈', '💰', '🤝']

export default function About() {
  const { lang } = useLanguage()
  const a = t[lang].about
  const isZh = lang === 'zh'

  return (
    <section id="about" className="about-section">
      <div className="about-wrap">
        <div>
          <div className="lbl">{a.label}</div>
          <h2 className={`ttl${isZh ? ' zh-text' : ''}`}>
            {a.title[0]}<br />{a.title[1]}
          </h2>
          <div className="bar" />
          <p className="dsc">{a.desc}</p>
        </div>
        <div className="pills">
          {a.pills.map((text, i) => (
            <div key={i} className="pill">
              <span className="pill-ico">{pillIcons[i]}</span>
              {text}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
