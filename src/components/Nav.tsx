import { useEffect, useState } from 'react'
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

function SunIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  )
}

function MenuIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 7h16M4 17h16" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  )
}

export default function Nav({
  sections,
  allSectionIds,
  currentPage,
  onNavigateHomeSection,
  onNavigateAchievements,
}: NavProps) {
  const [activeId, setActiveId] = useState(allSectionIds[0] ?? 'hero')
  const [menuOpen, setMenuOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    return subscribeActiveSection((index) => {
      setActiveId(allSectionIds[index] ?? 'hero')
    })
  }, [allSectionIds])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const handleSectionClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    setMenuOpen(false)
    onNavigateHomeSection(id)
  }

  const handleAchievementsClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    setMenuOpen(false)
    onNavigateAchievements()
  }

  const preAchievementSections = sections.filter((s) => s.id !== 'contact')
  const contactSection = sections.find((s) => s.id === 'contact')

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
            KM<span className="brand-ext">.dev</span>
          </a>

          <div className="topbar-right">
            <nav className="nav-links" aria-label="Primary">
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
                className="icon-btn"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
                title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              >
                {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
              </button>

              <button
                type="button"
                className="menu-toggle-btn"
                aria-expanded={menuOpen}
                aria-controls="mobile-nav-panel"
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                onClick={() => setMenuOpen((prev) => !prev)}
              >
                {menuOpen ? <CloseIcon /> : <MenuIcon />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <nav
        id="mobile-nav-panel"
        className={`mobile-nav-panel${menuOpen ? ' is-open' : ''}`}
        aria-label="Mobile navigation"
      >
        <div className="mobile-nav-list">
          {preAchievementSections.map((item) => {
            const isActive = currentPage === 'home' && activeId === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`mobile-nav-link${isActive ? ' on' : ''}`}
                aria-current={isActive ? 'location' : undefined}
                onClick={(e) => handleSectionClick(e, item.id)}
              >
                {item.label}
              </a>
            )
          })}

          <a
            href="#/achievements"
            className={`mobile-nav-link${currentPage === 'achievements' ? ' on' : ''}`}
            aria-current={currentPage === 'achievements' ? 'page' : undefined}
            onClick={handleAchievementsClick}
          >
            Achievements
          </a>

          {contactSection && (
            <a
              href={`#${contactSection.id}`}
              className={`mobile-nav-link${currentPage === 'home' && activeId === contactSection.id ? ' on' : ''}`}
              aria-current={
                currentPage === 'home' && activeId === contactSection.id ? 'location' : undefined
              }
              onClick={(e) => handleSectionClick(e, contactSection.id)}
            >
              {contactSection.label}
            </a>
          )}
        </div>
      </nav>
    </>
  )
}
