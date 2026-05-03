'use client'

import { useLanguage } from '@/context/LanguageContext'
import t from '@/lib/i18n'

export default function Contact() {
  const { lang } = useLanguage()
  const c = t[lang].contact
  const isZh = lang === 'zh'

  return (
    <section id="contact" className="contact-section">
      <div className="contact-wrap">
        <div className="lbl">{c.label}</div>
        <h2 className={`ttl${isZh ? ' zh-text' : ''}`}>{c.title}</h2>
        <div className="bar" />
        <p className="dsc">{c.desc}</p>

        <div className="contact-grid">
          <a href="mailto:contact@leanoncreators.com" className="ctc">
            <div className="ctc-ico">✉️</div>
            <div>
              <div className="ctc-lbl">{c.emailLabel}</div>
              <div className="ctc-val">contact@leanoncreators.com</div>
            </div>
          </a>
          <a href="https://instagram.com/leanoncreators" target="_blank" rel="noopener noreferrer" className="ctc">
            <div className="ctc-ico ig">📸</div>
            <div>
              <div className="ctc-lbl">{c.igLabel}</div>
              <div className="ctc-val">@leanoncreators</div>
            </div>
          </a>
          <a href="https://tiktok.com/@leanoncreators" target="_blank" rel="noopener noreferrer" className="ctc">
            <div className="ctc-ico tt">🎵</div>
            <div>
              <div className="ctc-lbl">{c.ttLabel}</div>
              <div className="ctc-val">@leanoncreators</div>
            </div>
          </a>
          <a href="https://discord.gg/leanon" target="_blank" rel="noopener noreferrer" className="ctc">
            <div className="ctc-ico dc">💬</div>
            <div>
              <div className="ctc-lbl">{c.dcLabel}</div>
              <div className="ctc-val">{c.dcVal}</div>
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}
