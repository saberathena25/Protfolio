import { useCallback, useEffect, useRef, useState, type PointerEvent, type RefObject } from 'react'
import { flushSync } from 'react-dom'
import { ArrowUpRight, X } from 'lucide-react'

import { featured, type FeaturedProject } from '../../data/site'
import { withViewTransition } from '../lib/viewTransition'
import { SectionHead } from './SectionHead'

interface WorkCardProps {
  project: FeaturedProject
  isActive: boolean
  onOpen: (project: FeaturedProject) => void
}

function WorkCard({ project, isActive, onOpen }: WorkCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current
    if (!el || event.pointerType === 'touch') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const rect = el.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width
    const py = (event.clientY - rect.top) / rect.height

    // Written straight to CSS custom properties: the transform and the glare
    // stay on the compositor, no React re-render per pointer move.
    el.style.setProperty('--rx', `${(0.5 - py) * 6}deg`)
    el.style.setProperty('--ry', `${(px - 0.5) * 7}deg`)
    el.style.setProperty('--mx', `${px * 100}%`)
    el.style.setProperty('--my', `${py * 100}%`)
  }

  const resetTilt = () => {
    const el = cardRef.current
    if (!el) return
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
  }

  return (
    <div
      ref={cardRef}
      className="work-card"
      onPointerMove={handleMove}
      onPointerLeave={resetTilt}
    >
      <button type="button" className="work-open" onClick={() => onOpen(project)}>
        <span
          className="work-art"
          style={{ viewTransitionName: isActive ? 'none' : `pv-${project.slug}` }}
        >
          <img src={project.cover} alt={project.coverAlt} loading="lazy" decoding="async" />
          <span className="work-index">{project.index}</span>
        </span>

        <span className="work-body">
          <span className="work-tags">
            {project.stack.slice(0, 3).map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </span>
          <span className="work-title">{project.title}</span>
          <span className="work-tagline">{project.tagline}</span>
          <span className="work-cta">
            Read the case study
            <ArrowUpRight size={14} aria-hidden="true" />
          </span>
        </span>
      </button>
    </div>
  )
}

interface ProjectDetailProps {
  project: FeaturedProject
  onClose: () => void
  closeRef: RefObject<HTMLButtonElement | null>
}

function ProjectDetail({ project, onClose, closeRef }: ProjectDetailProps) {
  return (
    <div className="detail" role="dialog" aria-modal="true" aria-labelledby="project-detail-title">
      <div className="detail-backdrop" onClick={onClose} aria-hidden="true" />

      <div className="detail-panel">
        <div className="detail-art" style={{ viewTransitionName: `pv-${project.slug}` }}>
          <img src={project.cover} alt={project.coverAlt} />
        </div>

        <div className="detail-content">
          <div className="detail-head">
            <div>
              <p className="eyebrow">
                {project.category} · {project.year}
              </p>
              <h2 className="detail-title" id="project-detail-title">
                {project.title}
              </h2>
              <p className="detail-tagline">{project.tagline}</p>
            </div>
            <button
              ref={closeRef}
              type="button"
              className="detail-close"
              onClick={onClose}
              aria-label="Close case study"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <p className="detail-summary">{project.summary}</p>

          <ul className="detail-list">
            {project.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>

          <div className="detail-foot">
            <div className="detail-stack">
              {project.stack.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            <a
              className="btn btn--accent"
              href={project.repo}
              target="_blank"
              rel="noreferrer"
            >
              View on GitHub
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export function FeaturedWork() {
  const [active, setActive] = useState<FeaturedProject | null>(null)
  const triggerRef = useRef<HTMLElement | null>(null)
  const closeRef = useRef<HTMLButtonElement | null>(null)

  const open = (project: FeaturedProject) => {
    triggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    // flushSync keeps the React commit inside the view-transition snapshot.
    withViewTransition(() => flushSync(() => setActive(project)))
  }

  const close = useCallback(() => {
    withViewTransition(() => flushSync(() => setActive(null)))
    window.setTimeout(() => triggerRef.current?.focus(), 80)
  }, [])

  useEffect(() => {
    if (!active) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }
    const previousOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeyDown)
    closeRef.current?.focus()

    return () => {
      document.documentElement.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [active, close])

  return (
    <>
      <section className="section" id="work">
        <div className="shell">
          <SectionHead
            eyebrow="01 — Selected work"
            title="Three projects, in depth"
            note="Retrieval for code, a quick-commerce analytics warehouse, and an AI product end to end."
          />

          <div className="work-grid">
            {featured.map((project) => (
              <WorkCard
                key={project.slug}
                project={project}
                isActive={active?.slug === project.slug}
                onOpen={open}
              />
            ))}
          </div>
        </div>
      </section>

      {active ? <ProjectDetail project={active} onClose={close} closeRef={closeRef} /> : null}
    </>
  )
}
