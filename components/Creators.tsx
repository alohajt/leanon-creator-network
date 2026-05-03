const services = [
  { icon: '🚀', name: 'LIVE Onboarding Support', desc: 'Get up and running fast with step-by-step guidance tailored for new TikTok LIVE creators.' },
  { icon: '📅', name: 'Stream Planning', desc: 'Strategic scheduling and session planning to maximize your audience reach and engagement.' },
  { icon: '🎯', name: 'Content Coaching', desc: 'Personalized coaching to help you find your niche, sharpen your delivery, and grow faster.' },
  { icon: '📊', name: 'Performance Review', desc: "Data-driven feedback on your streams to identify what's working and optimize your results." },
  { icon: '💬', name: 'Community Support', desc: 'A network of fellow creators and managers always ready to collaborate and grow together.' },
  { icon: '⚔️', name: 'Event / PK Strategy', desc: 'Expert guidance on TikTok events, PK battles, and live competitions to dominate your niche.' },
  { icon: '💸', name: 'Monetization Guidance', desc: 'Unlock your earning potential with proven strategies for gifts, brand deals, and platform bonuses.' },
  { icon: '✅', name: 'Compliance Support', desc: "Stay safe with guidance on TikTok's community guidelines and platform policies." },
]

export default function Creators() {
  return (
    <section id="creators" className="creators-section">
      <div className="creators-head">
        <div>
          <div className="lbl">For Creators</div>
          <h2 className="ttl">WHAT WE<br />OFFER YOU</h2>
        </div>
        <p className="creators-note">
          Everything you need to level up your TikTok LIVE presence — from day-one onboarding
          to advanced monetization.
        </p>
      </div>
      <div className="grid-8">
        {services.map((s) => (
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
