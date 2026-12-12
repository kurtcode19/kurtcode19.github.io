import { profile } from '../data/profile'
import { scrollToSection } from '../lib/scroll'

function ArrowUpIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 19V5M6 11l6-6 6 6" />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className="foot">
      <div className="container">
        <div className="foot-inner">
          <p style={{ margin: 0 }}>
            &copy; {profile.copyrightYear} {profile.fullName} — {profile.location}
          </p>
          <button
            type="button"
            className="foot-top"
            onClick={() => {
              const hero = document.getElementById('hero')
              if (hero) scrollToSection(hero)
              else {
                const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
                window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' })
              }
            }}
          >
            Back to top
            <ArrowUpIcon />
          </button>
        </div>
      </div>
    </footer>
  )
}
