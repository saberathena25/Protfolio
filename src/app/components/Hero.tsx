import { ArrowDown, ArrowUpRight } from 'lucide-react'

import { profile } from '../../data/site'
import { EmailLink } from './EmailLink'
import { MagneticLink } from './MagneticLink'

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-glow" aria-hidden="true" />

      <div className="shell">
        <div className="hero-grid">
          <div>
            <p className="eyebrow">
              {profile.location} · {profile.availability}
            </p>

            <h1 className="hero-name">
              {profile.headline.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h1>

            <p className="hero-role">
              {profile.role} <span>— building software that thinks.</span>
            </p>

            <p className="hero-intro">{profile.intro}</p>

            <div className="hero-actions">
              <MagneticLink href="#work" className="btn--accent">
                See selected work
                <ArrowUpRight size={15} aria-hidden="true" />
              </MagneticLink>
              <EmailLink email={profile.email} className="btn--ghost">
                Email me
              </EmailLink>
            </div>
          </div>
        </div>

        <p className="hero-cue">
          Scroll
          <ArrowDown size={13} aria-hidden="true" />
        </p>
      </div>
    </section>
  )
}
