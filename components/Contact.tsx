export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-wrap">
        <div className="lbl">Get In Touch</div>
        <h2 className="ttl">CONTACT US</h2>
        <div className="bar" />
        <p className="dsc">Have questions before applying? Reach out through any of our channels.</p>

        <div className="contact-grid">
          <a href="mailto:contact@leanoncreators.com" className="ctc">
            <div className="ctc-ico">✉️</div>
            <div>
              <div className="ctc-lbl">Email</div>
              <div className="ctc-val">contact@leanoncreators.com</div>
            </div>
          </a>
          <a href="https://instagram.com/leanoncreators" target="_blank" rel="noopener noreferrer" className="ctc">
            <div className="ctc-ico ig">📸</div>
            <div>
              <div className="ctc-lbl">Instagram</div>
              <div className="ctc-val">@leanoncreators</div>
            </div>
          </a>
          <a href="https://tiktok.com/@leanoncreators" target="_blank" rel="noopener noreferrer" className="ctc">
            <div className="ctc-ico tt">🎵</div>
            <div>
              <div className="ctc-lbl">TikTok</div>
              <div className="ctc-val">@leanoncreators</div>
            </div>
          </a>
          <a href="https://discord.gg/leanon" target="_blank" rel="noopener noreferrer" className="ctc">
            <div className="ctc-ico dc">💬</div>
            <div>
              <div className="ctc-lbl">Discord</div>
              <div className="ctc-val">Join Our Server</div>
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}
