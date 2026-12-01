import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

import { profile } from '../../data/site'
import { EmailLink } from './EmailLink'

const links = [
  { label: 'Work', href: '#work' },
  { label: 'Projects', href: '#projects' },
  { label: 'Stack', href: '#stack' },
  { label: 'Credentials', href: '#credentials' },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav${scrolled ? ' is-scrolled' : ''}`}>
      <div className="shell nav-inner">
        <a className="nav-mark" href="#top">
          <span className="nav-dot" aria-hidden="true" />
          {profile.name}
        </a>

        <nav className="nav-links" aria-label="Sections">
          {links.map((link) => (
            <a key={link.href} className="nav-link" href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <EmailLink email={profile.email} className="nav-cta" plain toast="Email copied">
          Email
          <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
        </EmailLink>
      </div>
    </header>
  )
}
