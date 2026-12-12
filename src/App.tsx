import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { scrollToSection, startActiveSectionTracking } from './lib/scroll'
import { ThemeProvider } from './theme'
import type { ProjectItem } from './data/projects'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Projects from './components/Projects'
import { AboutSection, AchievementsTeaser } from './components/Dashboard'
import Contact from './components/Contact'
import Footer from './components/Footer'
import AchievementsPage from './components/AchievementsPage'
import CaseStudyModal from './components/CaseStudyModal'

const KioskSchematicModal = lazy(() => import('./components/KioskSchematicModal'))

const NAV_SECTIONS = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

const ALL_SECTION_IDS = ['hero', 'work', 'about', 'contact']

type Page = 'home' | 'achievements'

function readPageFromHash(): Page {
  return window.location.hash === '#/achievements' ? 'achievements' : 'home'
}

function App() {
  const [page, setPage] = useState<Page>(readPageFromHash)
  const [targetAchievementId, setTargetAchievementId] = useState<string | null>(null)
  const [inspected, setInspected] = useState<{ project: ProjectItem; mediaIndex: number } | null>(
    null
  )
  const [kioskModal, setKioskModal] = useState<{
    mode: 'schematic' | '3d'
    sensorId?: string
  } | null>(null)

  const lastCaseStudyTriggerRef = useRef<HTMLElement | null>(null)
  const lastKioskTriggerRef = useRef<HTMLElement | null>(null)

  const openProjectModal = useCallback(
    (project: ProjectItem, startIndex: number = 0, triggerEl?: HTMLElement | null) => {
      lastCaseStudyTriggerRef.current = triggerEl ?? (document.activeElement as HTMLElement | null)
      setInspected({ project, mediaIndex: startIndex })
    },
    []
  )

  const closeProjectModal = useCallback(() => {
    setInspected(null)
    requestAnimationFrame(() => {
      lastCaseStudyTriggerRef.current?.focus()
    })
  }, [])

  const openKioskModal = useCallback(
    (mode: 'schematic' | '3d', sensorId?: string) => {
      lastKioskTriggerRef.current = document.activeElement as HTMLElement | null
      setKioskModal({ mode, sensorId })
    },
    []
  )

  const closeKioskModal = useCallback(() => {
    setKioskModal(null)
    requestAnimationFrame(() => {
      lastKioskTriggerRef.current?.focus()
    })
  }, [])

  useEffect(() => {
    const onHashChange = () => setPage(readPageFromHash())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    document.title =
      page === 'achievements'
        ? 'Achievements & Credentials — Kurt Lynand M. Mier (KM.dev)'
        : 'Kurt Lynand M. Mier (KM.dev) — Full-Stack Web, Mobile & IoT Developer'

    if (page === 'home') {
      startActiveSectionTracking(ALL_SECTION_IDS)
      const rawHash = window.location.hash.replace(/^#/, '')
      if (rawHash && ALL_SECTION_IDS.includes(rawHash) && rawHash !== 'hero') {
        requestAnimationFrame(() => {
          const target = document.getElementById(rawHash)
          if (target) scrollToSection(target)
        })
      }
    } else {
      window.scrollTo(0, 0)
    }
  }, [page])

  const navigateAchievements = useCallback((compId?: string) => {
    if (window.location.hash !== '#/achievements') {
      window.location.hash = '#/achievements'
    }
    setTargetAchievementId(compId ?? null)
    setPage('achievements')
    if (!compId) window.scrollTo(0, 0)
  }, [])

  const navigateHomeSection = useCallback(
    (id: string) => {
      if (page !== 'home') {
        window.history.pushState(null, '', id === 'hero' ? '#' : `#${id}`)
        setPage('home')
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            if (id === 'hero') {
              window.scrollTo({ top: 0, behavior: 'auto' })
            } else {
              scrollToSection(document.getElementById(id))
            }
          })
        })
      } else if (id === 'hero') {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' })
      } else {
        scrollToSection(document.getElementById(id))
      }
    },
    [page]
  )

  return (
    <ThemeProvider>
      <a href={page === 'home' ? '#work' : '#main-content'} className="skip-link">
        Skip to content
      </a>

      <Nav
        sections={NAV_SECTIONS}
        allSectionIds={ALL_SECTION_IDS}
        currentPage={page}
        onNavigateHomeSection={navigateHomeSection}
        onNavigateAchievements={navigateAchievements}
      />

      <main id="main-content">
        {page === 'achievements' ? (
          <AchievementsPage
            onBackHome={() => navigateHomeSection('hero')}
            focusId={targetAchievementId}
            onFocusHandled={() => setTargetAchievementId(null)}
          />
        ) : (
          <>
            <Hero />
            <Projects
              onInspectProject={openProjectModal}
              onOpenKioskSchematic={openKioskModal}
            />
            <AboutSection />
            <AchievementsTeaser onOpenAchievements={navigateAchievements} />
            <Contact />
          </>
        )}
      </main>

      <Footer />

      {kioskModal && (
        <Suspense fallback={null}>
          <KioskSchematicModal
            initialMode={kioskModal.mode}
            initialSensorId={kioskModal.sensorId}
            onClose={closeKioskModal}
          />
        </Suspense>
      )}

      {inspected && (
        <CaseStudyModal
          project={inspected.project}
          mediaIndex={inspected.mediaIndex}
          onChangeMediaIndex={(nextIdx) =>
            setInspected((prev) => (prev ? { ...prev, mediaIndex: nextIdx } : null))
          }
          onClose={closeProjectModal}
        />
      )}
    </ThemeProvider>
  )
}

export default App
