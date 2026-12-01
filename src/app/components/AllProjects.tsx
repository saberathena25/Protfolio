import { useState } from 'react'
import { flushSync } from 'react-dom'
import { ChevronDown, ArrowUpRight } from 'lucide-react'

import { repos, type Category } from '../../data/site'
import { withViewTransition } from '../lib/viewTransition'
import { SectionHead } from './SectionHead'

const categories: Array<'All' | Category> = [
  'All',
  'AI/ML',
  'Cloud & DevOps',
  'Full-stack',
  'Frontend',
  'Systems',
]

export function AllProjects() {
  const [open, setOpen] = useState(false)
  const [filter, setFilter] = useState<Array<'All' | Category>[number]>('All')

  const list = filter === 'All' ? repos : repos.filter((repo) => repo.category === filter)

  const toggle = () => {
    withViewTransition(() => flushSync(() => setOpen((value) => !value)))
  }

  const pickFilter = (next: (typeof categories)[number]) => {
    if (next === filter) return
    withViewTransition(() => flushSync(() => setFilter(next)))
  }

  return (
    <section className="section" id="projects">
      <div className="shell">
        <SectionHead
          eyebrow="02 — Everything else"
          title="All projects, in one place"
          note={`${repos.length} public repositories, from retrieval experiments to CI/CD and small browser toys.`}
        />

        <button
          type="button"
          className="disclosure-bar"
          aria-expanded={open}
          aria-controls="all-projects"
          onClick={toggle}
        >
          <span className="disclosure-label">
            {open ? 'Hide the project list' : 'Browse every project'}
            <span className="disclosure-count">{repos.length}</span>
          </span>
          <span className="disclosure-chevron" aria-hidden="true">
            <ChevronDown size={16} />
          </span>
        </button>

        {open ? (
          <div id="all-projects">
            <div className="filters" role="group" aria-label="Filter projects by area">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  className="chip"
                  aria-pressed={filter === category}
                  onClick={() => pickFilter(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <ul className="project-list">
              {list.filter((repo) => repo.name.toLowerCase() !== 'protfolio').map((repo, index) => (
                <li key={repo.name} className="project-row">
                  <a className="project-link" href={repo.href} target="_blank" rel="noreferrer">
                    <span className="project-index">{String(index + 1).padStart(2, '0')}</span>
                    <span>
                      <span className="project-name">{repo.name}</span>
                      {repo.description ? (
                        <span className="project-desc">{repo.description}</span>
                      ) : null}
                    </span>
                    <span className="project-meta">
                      {repo.fork ? <span className="project-flag">fork</span> : null}
                      {repo.language ? <span>{repo.language}</span> : null}
                      <span>{repo.category}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <a className="btn btn--ghost" href="https://github.com/saberathena25?tab=repositories" target="_blank" rel="noreferrer">
              All repositories on GitHub
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        ) : null}
      </div>
    </section>
  )
}
