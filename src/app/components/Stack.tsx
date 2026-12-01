import { skillGroups } from '../../data/site'
import { Layer } from './Layer'
import { SectionHead } from './SectionHead'

export function Stack() {
  return (
    <section className="section" id="stack">
      <div className="shell">
        <SectionHead
          eyebrow="03 — Stack"
          title="What I build with"
          note="Languages, frameworks and cloud tooling I use for coursework, internships and side projects."
        />

        <div className="stack-grid">
          {skillGroups.map((group) => (
            <div className="reveal" key={group.label}>
              <Layer className="stack-group">
                <p>{group.label}</p>
                <div className="stack-items">
                  {group.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </Layer>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
