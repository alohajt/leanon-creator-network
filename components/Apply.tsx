'use client'

import { useState } from 'react'
import { useLanguage } from '@/context/LanguageContext'
import t from '@/lib/i18n'

export default function Apply() {
  const { lang } = useLanguage()
  const a = t[lang].apply
  const isZh = lang === 'zh'
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      ;(e.target as HTMLFormElement).reset()
    }, 3500)
  }

  return (
    <section id="apply" className="apply-section">
      <div className="apply-wrap">
        <div className="lbl">{a.label}</div>
        <h2 className={`ttl${isZh ? ' zh-text' : ''}`}>{a.title}</h2>
        <div className="bar" />
        <p className="dsc">{a.desc}</p>

        <form className="form-grid" onSubmit={handleSubmit}>
          <div className="fg">
            <label htmlFor="fname">{a.fname}</label>
            <input type="text" id="fname" placeholder={a.fnamePh} required />
          </div>
          <div className="fg">
            <label htmlFor="lname">{a.lname}</label>
            <input type="text" id="lname" placeholder={a.lnamePh} required />
          </div>
          <div className="fg">
            <label htmlFor="email">{a.email}</label>
            <input type="email" id="email" placeholder={a.emailPh} required />
          </div>
          <div className="fg">
            <label htmlFor="tiktok">{a.tiktok}</label>
            <input type="text" id="tiktok" placeholder={a.tiktokPh} required />
          </div>
          <div className="fg">
            <label htmlFor="niche">{a.niche}</label>
            <select id="niche" required defaultValue="">
              <option value="" disabled>{a.nichePh}</option>
              {a.niches.map(n => <option key={n}>{n}</option>)}
            </select>
          </div>
          <div className="fg">
            <label htmlFor="hours">{a.hours}</label>
            <select id="hours" required defaultValue="">
              <option value="" disabled>{a.hoursPh}</option>
              {a.hourOptions.map(h => <option key={h}>{h}</option>)}
            </select>
          </div>
          <div className="fg full">
            <label htmlFor="why">{a.why}</label>
            <textarea id="why" placeholder={a.whyPh} />
          </div>
          <div className="fg full">
            <button
              type="submit"
              className="btn-submit"
              disabled={submitted}
              style={submitted ? { background: 'var(--cyan)', color: 'var(--black)' } : {}}
            >
              {submitted ? a.submitted : a.submit}
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}
