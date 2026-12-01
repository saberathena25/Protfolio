import { profile } from '../../data/site'

export function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer-inner">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span>React · Tailwind CSS · View Transitions API · CSS scroll timelines</span>
        <a href={profile.github} target="_blank" rel="noreferrer">
          github.com/{profile.githubHandle}
        </a>
      </div>
    </footer>
  )
}
