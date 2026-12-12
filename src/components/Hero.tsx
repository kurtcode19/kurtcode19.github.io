import { useState } from 'react'
import { profile } from '../data/profile'
import { scrollToSection } from '../lib/scroll'

function ArrowUpRightIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  )
}

function CopyIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

export default function Hero() {
  const [copied, setCopied] = useState(false)

  const goToWork = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    scrollToSection(document.getElementById('work'))
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section id="hero" className="hero">
      <div className="container">
        <div className="hero-grid hero-enter">
          <div>
            <div className="hero-availability">
              <span className="hero-availability-dot" aria-hidden="true" />
              <span>Open for OJT and internships — 4th-year BSIT</span>
            </div>

            <h1 className="hero-h1">
              Designing and engineering practical web, mobile, and IoT products.
            </h1>

            <p className="hero-lead">
              I&apos;m {profile.fullName}, Programmer and Project Lead at Internix IT Solutions in Camiguin, Philippines. I design and ship full-stack web apps, offline mobile tools, and hardware-connected systems for local businesses, communities, and LGUs.
            </p>

            <div className="hero-actions">
              <a href="#work" className="btn-primary" onClick={goToWork}>
                View selected work
              </a>

              {profile.resumeUrl ? (
                <a href={profile.resumeUrl} download className="btn-secondary">
                  Download CV
                </a>
              ) : (
                <a href={`mailto:${profile.email}`} className="btn-secondary">
                  Request CV
                </a>
              )}
            </div>

            <div className="hero-secondary-links">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                GitHub
                <ArrowUpRightIcon />
              </a>

              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                LinkedIn
                <ArrowUpRightIcon />
              </a>

              <button type="button" className="btn-ghost" onClick={handleCopyEmail}>
                {copied ? <CheckIcon /> : <CopyIcon />}
                <span>{copied ? 'Email copied' : 'Copy email'}</span>
              </button>

              <span className="sr-only" aria-live="polite">
                {copied ? 'Email address copied to clipboard.' : ''}
              </span>
            </div>
          </div>

          <figure className="hero-portrait-figure">
            <div className="hero-portrait-frame">
              <img
                src={profile.portrait}
                alt={`Portrait of ${profile.fullName}`}
                width={272}
                height={363}
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <figcaption className="hero-portrait-caption">
              <strong>{profile.fullName}</strong>
              <span>Camiguin, Philippines</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
