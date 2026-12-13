import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { subscribeActiveSection } from '../lib/scroll'
import { useTheme } from '../theme'

export interface NavSection {
  id: string
  label: string
}

interface NavProps {
  sections: NavSection[]
  allSectionIds: string[]
  currentPage: 'home' | 'achievements'
  onNavigateHomeSection: (id: string) => void
  onNavigateAchievements: () => void
}

function MobileNavIcon({ id }: { id: string }) {
  switch (id) {
    case 'hero':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
          <path d="M9 22V12h6v10" />
        </svg>
      )
    case 'about':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21a8 8 0 0 1 16 0" />
        </svg>
      )
    case 'work':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m12 2 9 5-9 5-9-5 9-5Z" />
          <path d="m3 12 9 5 9-5" />
          <path d="m3 17 9 5 9-5" />
        </svg>
      )
    case 'achievements':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
          <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
          <path d="M4 22h16" />
          <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
          <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
          <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
        </svg>
      )
    case 'contact':
    default:
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      )
  }
}

export default function Nav({
  sections,
  allSectionIds,
  currentPage,
  onNavigateHomeSection,
  onNavigateAchievements,
}: NavProps) {
  const [activeId, setActiveId] = useState(allSectionIds[0] ?? 'hero')
  const { theme, toggleTheme } = useTheme()
  const navLinksRef = useRef<HTMLElement>(null)
  const mobileNavRef = useRef<HTMLElement>(null)
  const [desktopPill, setDesktopPill] = useState<{ left: number; width: number; visible: boolean }>({
    left: 0,
    width: 0,
    visible: false,
  })
  const [mobilePill, setMobilePill] = useState<{ left: number; width: number; visible: boolean }>({
    left: 0,
    width: 0,
    visible: false,
  })

  useEffect(() => {
    return subscribeActiveSection((index) => {
      setActiveId(allSectionIds[index] ?? 'hero')
    })
  }, [allSectionIds])

  const activeNavKey = currentPage === 'achievements' ? 'achievements' : activeId

  useLayoutEffect(() => {
    const updatePills = () => {
      const desktopNav = navLinksRef.current
      if (desktopNav) {
        const activeLink = desktopNav.querySelector<HTMLElement>('.nav-item.on')
        if (activeLink) {
          setDesktopPill({
            left: activeLink.offsetLeft,
            width: activeLink.offsetWidth,
            visible: true,
          })
        } else {
          setDesktopPill((prev) => ({ ...prev, visible: false }))
        }
      }

      const mobileNav = mobileNavRef.current
      if (mobileNav) {
        const activeMobile = mobileNav.querySelector<HTMLElement>('.mobile-bnav-item.on')
        if (activeMobile) {
          setMobilePill({
            left: activeMobile.offsetLeft,
            width: activeMobile.offsetWidth,
            visible: true,
          })
        } else {
          setMobilePill((prev) => ({ ...prev, visible: false }))
        }
      }
    }

    updatePills()
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updatePills) : null
    if (ro) {
      if (navLinksRef.current) ro.observe(navLinksRef.current)
      if (mobileNavRef.current) ro.observe(mobileNavRef.current)
    }
    window.addEventListener('resize', updatePills)
    return () => {
      ro?.disconnect()
      window.removeEventListener('resize', updatePills)
    }
  }, [activeNavKey])

  const handleSectionClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    onNavigateHomeSection(id)
  }

  const handleAchievementsClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    onNavigateAchievements()
  }

  const preAchievementSections = sections.filter((s) => s.id !== 'contact')
  const contactSection = sections.find((s) => s.id === 'contact')
  const isHeroActive = currentPage === 'home' && activeId === 'hero'

  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <a
            href="#hero"
            className="brand-link"
            onClick={(e) => handleSectionClick(e, 'hero')}
            aria-label="KM.dev Home"
          >
            <span className="brand-mark">
              KM<span className="brand-mark-ext">.dev</span>
            </span>
          </a>

          <nav ref={navLinksRef} className="nav-links" aria-label="Primary">
            <span
              className={`nav-active-pill${desktopPill.visible ? ' is-visible' : ''}`}
              style={{
                transform: `translate3d(${desktopPill.left}px, 0, 0)`,
                width: `${desktopPill.width}px`,
              }}
              aria-hidden="true"
            />
            {preAchievementSections.map((item) => {
              const isActive = currentPage === 'home' && activeId === item.id
              return (
                <a
                  key={item.id}
                  className={`nav-item${isActive ? ' on' : ''}`}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(e) => handleSectionClick(e, item.id)}
                >
                  {item.label}
                </a>
              )
            })}

            <a
              className={`nav-item${currentPage === 'achievements' ? ' on' : ''}`}
              href="#/achievements"
              aria-current={currentPage === 'achievements' ? 'page' : undefined}
              onClick={handleAchievementsClick}
            >
              Achievements
            </a>

            {contactSection && (
              <a
                className={`nav-item${currentPage === 'home' && activeId === contactSection.id ? ' on' : ''}`}
                href={`#${contactSection.id}`}
                aria-current={
                  currentPage === 'home' && activeId === contactSection.id ? 'location' : undefined
                }
                onClick={(e) => handleSectionClick(e, contactSection.id)}
              >
                {contactSection.label}
              </a>
            )}
          </nav>

          <div className="nav-controls">
            <button
              type="button"
              role="switch"
              aria-checked={theme === 'dark'}
              className={`theme-switch${theme === 'dark' ? ' is-dark' : ''}`}
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              <span className="theme-switch-icon is-sun" aria-hidden="true">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                </svg>
              </span>
              <span className="theme-switch-icon is-moon" aria-hidden="true">
                <svg width="12.5" height="12.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
              </span>
              <span className="theme-switch-thumb" aria-hidden="true" />
            </button>

            <a
              href="#contact"
              className="nav-cta-btn"
              onClick={(e) => handleSectionClick(e, 'contact')}
            >
              Contact Me
            </a>
          </div>
        </div>
      </header>

      {/* Mobile floating bottom navbar */}
      <nav ref={mobileNavRef} className="mobile-bottom-nav" aria-label="Mobile navigation">
        <span
          className={`mobile-bnav-pill${mobilePill.visible ? ' is-visible' : ''}`}
          style={{
            transform: `translate3d(${mobilePill.left}px, 0, 0)`,
            width: `${mobilePill.width}px`,
          }}
          aria-hidden="true"
        />
        <a
          href="#hero"
          className={`mobile-bnav-item${isHeroActive ? ' on' : ''}`}
          aria-current={isHeroActive ? 'location' : undefined}
          onClick={(e) => handleSectionClick(e, 'hero')}
        >
          <MobileNavIcon id="hero" />
          <span>Home</span>
        </a>

        {preAchievementSections.map((item) => {
          const isActive = currentPage === 'home' && activeId === item.id
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`mobile-bnav-item${isActive ? ' on' : ''}`}
              aria-current={isActive ? 'location' : undefined}
              onClick={(e) => handleSectionClick(e, item.id)}
            >
              <MobileNavIcon id={item.id} />
              <span>{item.label}</span>
            </a>
          )
        })}

        <a
          href="#/achievements"
          className={`mobile-bnav-item${currentPage === 'achievements' ? ' on' : ''}`}
          aria-current={currentPage === 'achievements' ? 'page' : undefined}
          onClick={handleAchievementsClick}
        >
          <MobileNavIcon id="achievements" />
          <span>Awards</span>
        </a>

        {contactSection && (
          <a
            href={`#${contactSection.id}`}
            className={`mobile-bnav-item${currentPage === 'home' && activeId === contactSection.id ? ' on' : ''}`}
            aria-current={
              currentPage === 'home' && activeId === contactSection.id ? 'location' : undefined
            }
            onClick={(e) => handleSectionClick(e, contactSection.id)}
          >
            <MobileNavIcon id="contact" />
            <span>{contactSection.label}</span>
          </a>
        )}
      </nav>
    </>
  )
}
