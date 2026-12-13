import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { profile } from '../data/profile'
import { usePrefersReducedMotion } from '../hooks/useReducedMotion'
import { scrollToSection } from '../lib/scroll'
import { useTheme } from '../theme'

function LocationPin() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.2" />
    </svg>
  )
}

function ArrowUpRightIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  )
}

function VerifiedBadgeIcon() {
  return (
    <svg className="verified-badge-svg" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-label="Verified" role="img">
      <path
        d="M12 2.25l2.35 1.72 2.9-.12.78 2.8 2.42 1.62-.92 2.75.92 2.75-2.42 1.62-.78 2.8-2.9-.12L12 21.75l-2.35-1.72-2.9.12-.78-2.8-2.42-1.62.92-2.75-.92-2.75 2.42-1.62.78-2.8 2.9.12L12 2.25Z"
        fill="#38bdf8"
      />
      <path
        d="m8.8 12.2 2.15 2.15 4.45-4.6"
        stroke="#07111f"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function MessageIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  )
}

function CoffeeIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
      <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
      <line x1="6" x2="6" y1="2" y2="4" />
      <line x1="10" x2="10" y1="2" y2="4" />
      <line x1="14" x2="14" y1="2" y2="4" />
    </svg>
  )
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const reducedMotion = usePrefersReducedMotion()
  const { theme } = useTheme()
  const showRealPhoto = theme === 'dark'

  useEffect(() => {
    const items = sectionRef.current?.querySelectorAll('.hero-rv')
    if (!items?.length || reducedMotion) return

    const anim = gsap.from(items, {
      opacity: 0,
      y: 22,
      duration: 0.72,
      stagger: 0.06,
      ease: 'expo.out',
      clearProps: 'transform,opacity',
    })

    return () => {
      anim.kill()
    }
  }, [reducedMotion])

  const goToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    scrollToSection(document.getElementById(id))
  }

  return (
    <section ref={sectionRef} id="hero" className="hero">
      <div className="container">
        {/* Social-media-style compact mobile profile header */}
        <div className="hero-mobile-profile">
          <div className="mprof-top">
            <div className="mprof-avatar-ring">
              <img
                src={showRealPhoto ? profile.portrait : profile.avatar}
                alt={`Portrait of ${profile.fullName}`}
                className="mprof-avatar"
              />
            </div>

            <div className="mprof-stats">
              <div className="mprof-stat">
                <strong>6+</strong>
                <span>Projects</span>
              </div>
              <div className="mprof-stat">
                <strong>7</strong>
                <span>Awards</span>
              </div>
              <div className="mprof-stat">
                <strong>CSC</strong>
                <span>Eligible</span>
              </div>
            </div>
          </div>

          <div className="mprof-id">
            <div className="mprof-name-row">
              <h1 className="mprof-name">{profile.fullName}</h1>
              <VerifiedBadgeIcon />
            </div>
            <p className="mprof-handle">
              {profile.handle} &middot; Internix IT Solutions
            </p>
            <p className="mprof-bio">
              {profile.role}. 4th-year BSIT student building practical web, mobile, and IoT systems.
            </p>
            <div className="mprof-meta">
              <span className="hero-loc">
                <LocationPin />
                <span>Camiguin, Philippines</span>
              </span>
              <span className="mprof-status">Open for OJT</span>
            </div>
          </div>

          <div className="mprof-actions">
            <a
              href="#contact"
              className="btn-primary mprof-btn"
              onClick={(e) => goToSection(e, 'contact')}
            >
              <MessageIcon />
              <span>Message</span>
            </a>

            {profile.coffeeUrl ? (
              <a
                href={profile.coffeeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary mprof-btn"
              >
                <CoffeeIcon />
                <span>Drop a Coffee</span>
              </a>
            ) : (
              <a
                href={`mailto:${profile.email}?subject=Drop%20a%20Coffee%20%E2%98%95%20-%20Kurt%20Mier`}
                className="btn-secondary mprof-btn"
              >
                <CoffeeIcon />
                <span>Drop a Coffee</span>
              </a>
            )}
          </div>
        </div>

        <div className="hero-layout">
          <div>
            <div className="hero-status hero-rv">
              <span className="status-dot" aria-hidden="true" />
              <span>{profile.availability}</span>
            </div>

            <h1 className="hero-h1 hero-rv">{profile.fullName}</h1>
            <p className="hero-role hero-rv">{profile.role}</p>

            <p className="hero-lead hero-rv">
              I&apos;m Kurt Lynand M. Mier, a BS Information Technology student and Programmer &amp; Project Lead at Internix IT Solutions — Camiguin&apos;s first DICT-incubated startup. I build practical web applications, database-driven systems, and IoT solutions that solve real-world problems for local businesses, communities, and LGUs.
            </p>

            <div className="hero-meta-row hero-rv">
              <span className="hero-loc">
                <LocationPin />
                <span>{profile.location}</span>
              </span>
            </div>

            <div className="hero-actions hero-rv">
              <a href="#work" className="btn-primary" onClick={(e) => goToSection(e, 'work')}>
                View Projects
              </a>
              {profile.resumeUrl ? (
                <a
                  href={profile.resumeUrl}
                  download
                  className="btn-secondary"
                >
                  Download CV
                  <ArrowUpRightIcon />
                </a>
              ) : (
                <a
                  href="#contact"
                  className="btn-secondary"
                  onClick={(e) => goToSection(e, 'contact')}
                >
                  Request Resume / CV
                </a>
              )}
              <a href={`mailto:${profile.email}`} className="btn-text">
                Email
              </a>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-text"
              >
                GitHub
                <ArrowUpRightIcon />
              </a>
            </div>
          </div>

          <div className="hero-portrait-wrap hero-rv">
            <div className="hero-portrait-frame">
              <span className="portrait-corner is-tl" aria-hidden="true" />
              <span className="portrait-corner is-tr" aria-hidden="true" />
              <span className="portrait-corner is-bl" aria-hidden="true" />
              <span className="portrait-corner is-br" aria-hidden="true" />
              <figure className="hero-portrait">
                <img
                  src={profile.avatar}
                  alt={`Illustrated avatar of ${profile.fullName}`}
                  className={`hero-portrait-img${!showRealPhoto ? ' is-visible' : ''}`}
                  width={286}
                  height={381}
                  fetchPriority={!showRealPhoto ? 'high' : undefined}
                  decoding="async"
                />
                <img
                  src={profile.portrait}
                  alt={`Portrait of ${profile.fullName}`}
                  className={`hero-portrait-img is-photo${showRealPhoto ? ' is-visible' : ''}`}
                  width={286}
                  height={381}
                  fetchPriority={showRealPhoto ? 'high' : undefined}
                  decoding="async"
                />
                <figcaption className="hero-portrait-chip">
                  <span className="portrait-chip-dot" aria-hidden="true" />
                  <span>{profile.brandMark} · Camiguin, PH</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
