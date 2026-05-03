'use client'

import { useState } from 'react'

export default function Apply() {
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
        <div className="lbl">Join the Network</div>
        <h2 className="ttl">APPLY NOW</h2>
        <div className="bar" />
        <p className="dsc">
          Ready to take your TikTok LIVE career to the next level? Fill out the form and
          we&apos;ll be in touch.
        </p>

        <form className="form-grid" onSubmit={handleSubmit}>
          <div className="fg">
            <label htmlFor="fname">First Name</label>
            <input type="text" id="fname" placeholder="Your first name" required />
          </div>
          <div className="fg">
            <label htmlFor="lname">Last Name</label>
            <input type="text" id="lname" placeholder="Your last name" required />
          </div>
          <div className="fg">
            <label htmlFor="email">Email Address</label>
            <input type="email" id="email" placeholder="you@example.com" required />
          </div>
          <div className="fg">
            <label htmlFor="tiktok">TikTok Username</label>
            <input type="text" id="tiktok" placeholder="@yourusername" required />
          </div>
          <div className="fg">
            <label htmlFor="niche">Content Niche</label>
            <select id="niche" required defaultValue="">
              <option value="" disabled>Select your niche</option>
              <option>Entertainment &amp; Comedy</option>
              <option>Music &amp; Performance</option>
              <option>Gaming</option>
              <option>Beauty &amp; Fashion</option>
              <option>Fitness &amp; Wellness</option>
              <option>Food &amp; Cooking</option>
              <option>Education &amp; Talk</option>
              <option>Other</option>
            </select>
          </div>
          <div className="fg">
            <label htmlFor="hours">Monthly LIVE Hours</label>
            <select id="hours" required defaultValue="">
              <option value="" disabled>Approx. hours / month</option>
              <option>Less than 10 hours</option>
              <option>10 – 30 hours</option>
              <option>30 – 60 hours</option>
              <option>60+ hours</option>
            </select>
          </div>
          <div className="fg full">
            <label htmlFor="why">Why do you want to join LeanOn?</label>
            <textarea
              id="why"
              placeholder="Tell us about your goals and what you're looking for..."
            />
          </div>
          <div className="fg full">
            <button
              type="submit"
              className="btn-submit"
              disabled={submitted}
              style={submitted ? { background: 'var(--cyan)', color: 'var(--black)' } : {}}
            >
              {submitted ? '✓ Application Received!' : 'Submit Application →'}
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}
