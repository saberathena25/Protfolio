import { ArrowUpRight } from 'lucide-react'

import { profile } from '../../data/site'
import { EmailLink } from './EmailLink'
import { Layer } from './Layer'

export function Contact() {
  return (
    <section className="section" id="contact">
      <div className="shell">
        <div className="reveal">
          <Layer className="contact" intensity={4}>
            <p className="eyebrow">05 — Contact</p>
            <h2>Have a role, a project or a question?</h2>

            <EmailLink
              email={profile.email}
              className="contact-email"
              plain
              toast="Email copied — paste it into your mail app"
            >
              {profile.email}
              <ArrowUpRight size={22} aria-hidden="true" />
            </EmailLink>

            <div className="contact-foot">
              <p className="contact-note">{profile.availability}. I reply to every message.</p>
              <div className="socials">
                {profile.socials.map((social) =>
                  social.href.startsWith('mailto:') ? (
                    <EmailLink
                      key={social.label}
                      email={profile.email}
                      className="social"
                      plain
                      toast="Email copied"
                    >
                      {social.label}
                    </EmailLink>
                  ) : (
                    <a
                      key={social.label}
                      className="social"
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {social.label}
                    </a>
                  ),
                )}
              </div>
            </div>
          </Layer>
        </div>
      </div>
    </section>
  )
}
