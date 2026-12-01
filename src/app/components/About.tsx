import { profile } from '../../data/site'
import { Layer } from './Layer'

export function About() {
  return (
    <section className="section" id="about">
      <div className="shell about-grid">
        <div className="reveal">
          <p className="eyebrow">00 — About</p>
          <p className="about-line">
            I turn technical ideas into <strong>working software</strong> — retrieval systems, cloud
            pipelines and AI products that people can actually open and use.
          </p>
          <p className="about-note">
            Currently in my third year of {profile.degree} at {profile.school}, graduating with the{' '}
            {profile.graduating}. I care about how a system fits together end to end: the data in, the
            model in the middle, the interface on top.
          </p>
        </div>

        <div className="about-side reveal">
          <Layer className="about-block">
            <p className="eyebrow">Studying</p>
            <p>
              {profile.degree}
              <br />
              {profile.school}
            </p>
          </Layer>
          <Layer className="about-block">
            <p className="eyebrow">Working on</p>
            <p>Scalable application development and intelligent software systems.</p>
          </Layer>
          <Layer className="about-block">
            <p className="eyebrow">Speaks</p>
            <p>{profile.languages.join(' · ')}</p>
          </Layer>
        </div>
      </div>
    </section>
  )
}
