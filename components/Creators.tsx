'use client'

import { useLanguage } from '@/context/LanguageContext'
import t from '@/lib/i18n'

export default function Creators() {
  const { lang } = useLanguage()
  const c = t[lang].creators
  const isZh = lang === 'zh'

  return (
    <section id="creators" className="creators-section">
      <div className="creators-head">
        <div>
          <div className="lbl">{c.label}</div>
          <h2 className={`ttl${isZh ? ' zh-text' : ''}`}>
            {c.title[0]}<br />{c.title[1]}
          </h2>
        </div>
        <p className="creators-note">{c.note}</p>
      </div>
      <div className="grid-8">
        {c.services.map((s) => (
          <div key={s.name} className="svc">
            <div className="svc-ico">{s.icon}</div>
            <div className="svc-name">{s.name}</div>
            <div className="svc-dsc">{s.desc}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
