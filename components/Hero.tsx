export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-glow" />
      <div className="hero-grid" />

      <div className="hero-body">
        <div className="hero-tag">
          <span className="hero-tag-dot" />
          U.S.-Based TikTok LIVE Creator Network
        </div>
        <h1 className="hero-title">
          LEAN<span className="text-pink">ON</span>
          <br />CREATOR
          <br /><span className="text-cyan">NETWORK</span>
        </h1>
        <p className="hero-sub">
          We help TikTok LIVE creators grow through livestream training, content strategy,
          schedule management, and monetization support.
        </p>
        <div className="hero-ctas">
          <a href="#apply" className="btn-solid">Apply to Join</a>
          <a href="#creators" className="btn-ghost">See What We Offer</a>
        </div>
      </div>

      <div className="hero-stats">
        <div className="stat-card">
          <div className="stat-n">US</div>
          <div className="stat-l">Based &amp; Operated</div>
        </div>
        <div className="stat-card">
          <div className="stat-n pk">LIVE</div>
          <div className="stat-l">Specialists</div>
        </div>
        <div className="stat-card">
          <div className="stat-n">24/7</div>
          <div className="stat-l">Community Support</div>
        </div>
      </div>
    </section>
  )
}
