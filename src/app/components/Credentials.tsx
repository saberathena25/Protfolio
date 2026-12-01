import { ArrowUpRight } from 'lucide-react'

import { certifications, education, experience, profile } from '../../data/site'
import { Layer } from './Layer'
import { SectionHead } from './SectionHead'

export function Credentials() {
  return (
    <section className="section" id="credentials">
      <div className="shell">
        <SectionHead
          eyebrow="04 — Credentials"
          title="Experience, certificates and marks"
          note="The paper trail: an AI/ML internship, two certifications, and the results behind them."
        />

        <div className="cred-grid">
          <div className="cred-col">
            <Layer className="cred-panel">
              <p className="eyebrow">Experience</p>
              {experience.map((job) => (
                <div className="timeline-item" key={job.role}>
                  <span className="timeline-period">
                    {job.period} · {job.meta}
                  </span>
                  <h3 className="timeline-role">{job.role}</h3>
                  <p className="timeline-org">{job.org}</p>
                  <ul className="timeline-points">
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <a className="social" href={job.link} target="_blank" rel="noreferrer">
                    View certificate
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </div>
              ))}
            </Layer>

            <Layer className="cred-panel">
              <p className="eyebrow">Education</p>
              <div className="edu-list">
                {education.map((school) => (
                  <div className="edu-row" key={school.school}>
                    <div>
                      <p className="edu-school">{school.school}</p>
                      <p className="edu-meta">
                        {school.qualification} · {school.place}
                      </p>
                    </div>
                    <div className="edu-result">
                      {school.result}
                      <span className="edu-year">{school.year}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Layer>
          </div>

          <div className="cred-col">
            <Layer className="cred-panel">
              <p className="eyebrow">Certifications</p>
              <div className="cert-list">
                {certifications.map((cert) => (
                  <a
                    className="cert"
                    key={cert.name}
                    href={cert.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span>
                      <span className="cert-name">{cert.name}</span>
                      <span className="cert-meta">
                        {cert.issuer} · {cert.year}
                      </span>
                      <span className="cert-meta">{cert.note}</span>
                    </span>
                    <ArrowUpRight className="cert-arrow" size={16} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </Layer>

            <Layer className="about-block">
              <p className="eyebrow">Languages</p>
              <p>{profile.languages.join(' · ')}</p>
            </Layer>

            <Layer className="about-block">
              <p className="eyebrow">Based in</p>
              <p>{profile.location}</p>
            </Layer>
          </div>
        </div>
      </div>
    </section>
  )
}
