import { useEffect, useRef, useState } from 'react'
import { civilServiceEligibility } from '../data/profile'
import { usePrefersReducedMotion } from '../hooks/useReducedMotion'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { useTheme } from '../theme'
import TechIcon from './TechIcon'

const aboutParagraphs = [
  "I'm a fourth-year Bachelor of Science in Information Technology student at Camiguin Polytechnic State College and Programmer & Project Lead at Internix IT Solutions, based in Camiguin, Philippines. My work centers on full-stack web and mobile application development, database systems, and leading end-to-end delivery for local businesses and LGU platforms.",
  "My approach to development focuses on practicality, functionality, and continuous improvement. I've worked with technologies such as PHP, MySQL, JavaScript, React, and Flutter while exploring different development frameworks and tools. My projects include management systems, database-driven applications, and IoT integrations involving microcontrollers, sensors, and Raspberry Pi. I also enjoy working with hardware and software together to create solutions beyond traditional web applications.",
]

const stackGroups = [
  {
    id: 'frontend',
    shortLabel: 'Frontend',
    label: 'Frontend',
    items: [
      'React',
      'TypeScript',
      'Next.js',
      'Tailwind CSS',
      'JavaScript',
      'Bootstrap 5',
      'HTML',
      'CSS',
      'Leaflet',
      'Recharts',
      'Chart.js',
    ],
  },
  {
    id: 'mobile',
    shortLabel: 'Mobile',
    label: 'Mobile & PWA',
    items: ['Flutter', 'Dart', 'Capacitor', 'PWA', 'Provider'],
  },
  {
    id: 'backend',
    shortLabel: 'Backend',
    label: 'Backend & DB',
    items: [
      'PHP',
      'CodeIgniter 4',
      'Node.js',
      'Express',
      'MySQL',
      'SQLite',
      'Turso (libSQL)',
      'Firebase / Firestore',
      'JWT Auth',
    ],
  },
  {
    id: 'iot',
    shortLabel: 'IoT',
    label: 'Hardware & IoT',
    items: ['Raspberry Pi', 'ESP32', 'Arduino', 'Python', 'Sensor Integration', 'OpenCV', 'OCR'],
  },
  {
    id: 'ai',
    shortLabel: 'AI',
    label: 'AI & Vision',
    items: ['Gemini', 'Gemini Vision', 'Tesseract.js', 'Ollama', 'Claude', 'OpenCode', 'DeepSeek'],
  },
  {
    id: 'tools',
    shortLabel: 'Tools',
    label: 'Tools',
    items: ['GitHub', 'VS Code', 'Antigravity', 'XAMPP'],
  },
] as const

const allTechItems = stackGroups.flatMap((g) => [...g.items])
const marqueeRows = Array.from({ length: 6 }, (_, rowIdx) => {
  const shift = Math.floor((rowIdx * allTechItems.length) / 6)
  const rotated = [...allTechItems.slice(shift), ...allTechItems.slice(0, shift)]
  return {
    id: `row-${rowIdx}`,
    reverse: rowIdx % 2 === 1,
    duration: 42 + (rowIdx % 3) * 10,
    items: [...rotated, ...rotated],
  }
})

type StackCategoryId = (typeof stackGroups)[number]['id']

function StackCategoryIcon({ id }: { id: StackCategoryId }) {
  switch (id) {
    case 'frontend':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <path d="M8 21h8M12 17v4M9 8l-2 2 2 2M15 8l2 2-2 2" />
        </svg>
      )
    case 'mobile':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="5" y="2" width="14" height="20" rx="2.5" />
          <path d="M12 18h.01" />
        </svg>
      )
    case 'backend':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <ellipse cx="12" cy="5" rx="8" ry="3" />
          <path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
          <path d="M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
        </svg>
      )
    case 'iot':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="6" y="6" width="12" height="12" rx="2" />
          <rect x="9.5" y="9.5" width="5" height="5" rx="0.5" />
          <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
        </svg>
      )
    case 'ai':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="3" />
          <circle cx="5" cy="6" r="2" />
          <circle cx="19" cy="6" r="2" />
          <circle cx="5" cy="18" r="2" />
          <circle cx="19" cy="18" r="2" />
          <path d="M9.8 10.2 6.6 7.4M14.2 10.2l3.2-2.8M9.8 13.8l-3.2 2.8M14.2 13.8l3.2 2.8" />
        </svg>
      )
    case 'tools':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 17l6-6-6-6M12 19h8" />
        </svg>
      )
  }
}

const experienceMilestones = [
  {
    title: 'Programmer & Project Lead — Internix IT Solutions',
    details:
      "Lead programmer and project lead at Camiguin's first DICT-incubated tech startup, handling system planning, full-stack development, and delivery for LGU and MSME platforms including Dininggasan Riverside Inn and Catarman eSuroy.",
    status: 'Present',
    variant: 'accent' as const,
  },
  {
    title: 'Capstone Leader — Smart Barangay Health Monitoring Kiosk',
    details:
      'Led system planning, software programming, hardware assembly, and electronics integration for a 5-sensor IoT barangay health monitoring kiosk built for CPSC & RHU Mahinog.',
    status: '2026 · Defended',
    variant: 'accent' as const,
  },
]

const educationMilestones = [
  {
    title: 'BS Information Technology',
    details:
      'Camiguin Polytechnic State College — Focusing on full-stack web & mobile application development, database systems, and embedded IoT integration.',
    status: '4th Year · Present',
    variant: 'mono' as const,
  },
  {
    title: 'Career Service Professional Eligibility',
    details:
      'Civil Service Commission (CSC), Philippines — Passed the March 2026 Civil Service Professional Examination (Region 10).',
    status: 'March 2026',
    variant: 'accent' as const,
  },
  {
    title: 'Responsive Web Design Developer Certification',
    details:
      'freeCodeCamp.org — Completed ~300 hours of verified responsive web design coursework and certification exam (v9).',
    status: 'Dec 2026',
    variant: 'accent' as const,
  },
]

const competitionHighlights: {
  id: string
  rank: string
  name: string
  meta: string
  badge?: { light: string; dark: string; alt: string }
}[] = [
  {
    id: 'outstanding-youth-innovators',
    rank: 'Awarded',
    name: 'Outstanding Youth Innovators Award',
    meta: 'DICT Camiguin · Internix IT Solutions · Pioneering Startup Award (June 25, 2026)',
  },
  {
    id: 'reverse-pitching',
    rank: '1st / 9',
    name: 'Annual Reverse Pitching — Champion',
    meta: 'CTRL+Ventures · Winning Pitch: eGABAY Digital Health & Social Welfare System',
    badge: {
      light: '/assets/badges/annual.png',
      dark: '/assets/badges/darkannual.png',
      alt: 'Annual Reverse Pitching Competition 2026 badge',
    },
  },
  {
    id: 'rstw-2026',
    rank: '3 Days',
    name: '2026 RSTW — 3-Day Startup Exhibitor',
    meta: 'DOST Northern Mindanao & DICT Camiguin · Internix IT Solutions · Plaque of Appreciation',
    badge: {
      light: '/assets/badges/rstw.png',
      dark: '/assets/badges/darkrstw.png',
      alt: '2026 RSTW Regional Science, Technology, and Innovation Week badge',
    },
  },
  {
    id: 'psc-xi',
    rank: 'Top 20',
    name: 'Philippine Startup Challenge XI (Region 10)',
    meta: 'Regional Pitching Competition Finalist · DICT IIDB & Startup PH',
    badge: {
      light: '/assets/badges/startup.png',
      dark: '/assets/badges/darkstartup.png',
      alt: 'Philippine Startup Challenge badge',
    },
  },
  {
    id: 'hack4gov',
    rank: '9th / 48',
    name: 'Hack4Gov 5 — Cybersecurity CTF',
    meta: 'Top 18.75% Individual · 6th / 12 Teams (500 pts) · Team Leader, Phish & Chips · DICT',
    badge: {
      light: '/assets/badges/hack4gov.png',
      dark: '/assets/badges/darkhack4gov.png',
      alt: 'Hack4Gov 5 Cybersecurity CTF badge',
    },
  },
  {
    id: 'masts-2025',
    rank: '2025',
    name: 'MASTS 2025 — Poster Making',
    meta: 'Mindanao Association of State Tertiary Schools (MASTS) · CPSC Representative',
    badge: {
      light: '/assets/badges/masts.png',
      dark: '/assets/badges/darkmasts.jpg',
      alt: 'MASTS Mindanao Association of State Tertiary Schools badge',
    },
  },
  {
    id: 'tech-tuesdays',
    rank: 'Awarded',
    name: 'Tech-Tuesdays — MSME Digitalization Pitch',
    meta: 'CPSC Student Presenters · Certificate of Appreciation · DICT Region 10 & DTI Philippines',
  },
]

const featuredBadges = competitionHighlights.filter(
  (item): item is typeof item & { badge: NonNullable<typeof item.badge> } => Boolean(item.badge)
)

interface DashboardProps {
  onOpenAchievements: (compId?: string) => void
}

function ChevronLeftIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m15 18-6-6 6-6" />
    </svg>
  )
}

function ChevronRightIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m9 18 6-6-6-6" />
    </svg>
  )
}

function ArrowRightIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

const aboutStats = [
  { label: 'Systems Built', value: '6+' },
  { label: 'Awards & Events', value: '7' },
  { label: 'Eligibility', value: 'CSC Pro' },
  { label: 'BSIT 4th Year', value: '2026' },
]

const currentlyItems = [
  {
    id: 'building',
    label: 'Building',
    detail: 'LGU & MSME platforms at Internix IT Solutions',
  },
  {
    id: 'exploring',
    label: 'Integrating',
    detail: 'Full-stack web, mobile & IoT hardware',
  },
  {
    id: 'seeking',
    label: 'Seeking',
    detail: 'OJT / Internship placement',
  },
] as const

const strengthItems = [
  {
    id: 'fullstack',
    title: 'Full-Stack Delivery',
    note: 'End-to-end web, PWA & Android apps from schema to UI',
  },
  {
    id: 'iot',
    title: 'Hardware + IoT',
    note: 'Raspberry Pi, ESP32, GPIO sensors & OpenCV OCR',
  },
  {
    id: 'lead',
    title: 'Project Leadership',
    note: 'Leading planning & shipping at Internix IT Solutions',
  },
  {
    id: 'offline',
    title: 'Offline-First Craft',
    note: 'Resilient SQLite & fallback flows built for real venues',
  },
] as const

function StrengthIcon({ id }: { id: (typeof strengthItems)[number]['id'] }) {
  switch (id) {
    case 'fullstack':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m12 2 9 5-9 5-9-5 9-5Z" />
          <path d="m3 12 9 5 9-5" />
          <path d="m3 17 9 5 9-5" />
        </svg>
      )
    case 'iot':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="6" y="6" width="12" height="12" rx="2" />
          <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
        </svg>
      )
    case 'lead':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
        </svg>
      )
    case 'offline':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      )
  }
}

function CurrentlyIcon({ id }: { id: (typeof currentlyItems)[number]['id'] }) {
  if (id === 'building') {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m18 16 4-4-4-4M6 8l-4 4 4 4M14.5 4l-5 16" />
      </svg>
    )
  }
  if (id === 'exploring') {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="6" y="6" width="12" height="12" rx="2" />
        <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
      </svg>
    )
  }
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
    </svg>
  )
}

export function AboutSection() {
  const aboutRef = useScrollReveal('[data-rv]', { y: 20, stagger: 0.08 })
  const [activeStackId, setActiveStackId] = useState<StackCategoryId | null>('frontend')
  const activeStack = stackGroups.find((g) => g.id === activeStackId) ?? null

  return (
    <section ref={aboutRef} id="about" className="sec sec-alt about-with-marquee">
      <div className="tech-bg-marquee" aria-hidden="true">
        {marqueeRows.map((row) => (
          <div key={row.id} className={`tech-marquee-row${row.reverse ? ' is-reverse' : ''}`}>
            <div
              className="tech-marquee-track"
              style={{ animationDuration: `${row.duration}s` }}
            >
              {row.items.map((tech, idx) => (
                <span key={`${row.id}-${idx}`} className="tech-marquee-chip">
                  <TechIcon name={tech} size={36} />
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="sec-head-row" data-rv>
          <div>
            <h2 className="display h-sec">Profile &amp; Technical Stack</h2>
            <p className="sec-intro">
              Full-stack development, startup project leadership, and hardware-to-web IoT engineering.
            </p>
          </div>
        </div>

        <div className="about-grid">
          <div data-rv>
            <div className="profile-block">
              <h3 className="sub-heading">Background</h3>
              <div className="about-stats-strip">
                {aboutStats.map((stat) => (
                  <div key={stat.label} className="about-stat-box">
                    <span className="about-stat-val">{stat.value}</span>
                    <span className="about-stat-lbl">{stat.label}</span>
                  </div>
                ))}
              </div>
              <div className="prose">
                {aboutParagraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>

          <div data-rv>
            <div className="profile-block">
              <div className="stack-header-row">
                <div>
                  <h3 className="sub-heading" style={{ margin: 0 }}>Technical Stack</h3>
                  <p className="stack-core-line">
                    Core: React · TypeScript · Flutter · PHP / CodeIgniter · Node.js · Python / Raspberry Pi
                  </p>
                </div>
              </div>

              <div className="stack-icon-bar" role="tablist" aria-label="Technical stack categories">
                {stackGroups.map((group) => {
                  const isActive = activeStackId === group.id
                  return (
                    <button
                      key={group.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`View ${group.label} stack`}
                      data-tooltip={group.label}
                      className={`stack-icon-btn${isActive ? ' active' : ''}`}
                      onClick={() =>
                        setActiveStackId((prev) => (prev === group.id ? null : group.id))
                      }
                    >
                      <span className="stack-icon-svg">
                        <StackCategoryIcon id={group.id} />
                      </span>
                      <span className="stack-icon-caption">{group.shortLabel}</span>
                      <span className="stack-icon-bar-indicator" aria-hidden="true" />
                    </button>
                  )
                })}
              </div>

              <div className={`stack-drawer-wrap${activeStack ? ' is-open' : ''}`}>
                <div className="stack-drawer-inner">
                  {activeStack && (
                    <div
                      key={activeStack.id}
                      className="stack-drawer"
                      role="tabpanel"
                      aria-label={activeStack.label}
                    >
                      <div className="stack-drawer-head">
                        <span className="stack-cat">{activeStack.label}</span>
                        <span className="mono-meta">{activeStack.items.length} technologies</span>
                      </div>
                      <div className="stack-items">
                        {activeStack.items.map((tech, idx) => (
                          <span
                            key={tech}
                            className="stack-pill stack-pill-anim"
                            style={{ '--i': idx } as React.CSSProperties}
                          >
                            <TechIcon name={tech} size={15} />
                            <span>{tech}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="about-highlights-band" data-rv>
          <div className="currently-strip">
            <div className="about-card-head">
              <span className="currently-label">Currently</span>
              <span className="about-card-tag">Active</span>
            </div>
            <div className="currently-items">
              {currentlyItems.map((item) => (
                <div key={item.id} className="currently-item">
                  <span className="currently-icon">
                    <CurrentlyIcon id={item.id} />
                  </span>
                  <div className="currently-text">
                    <div className="currently-item-title">{item.label}</div>
                    <div className="currently-item-detail">{item.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="strengths-card">
            <div className="about-card-head">
              <span className="currently-label">Core Strengths</span>
              <span className="about-card-tag">4 Pillars</span>
            </div>
            <div className="strengths-grid">
              {strengthItems.map((item) => (
                <div key={item.id} className="strength-tile">
                  <div className="strength-tile-head">
                    <span className="strength-icon">
                      <StrengthIcon id={item.id} />
                    </span>
                    <strong>{item.title}</strong>
                  </div>
                  <span>{item.note}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="timeline-section" data-rv>
          <div className="timeline-split">
            <div>
              <h3 className="sub-heading">Experience &amp; Leadership</h3>
              <ol className="v-timeline">
                {experienceMilestones.map((item) => (
                  <li
                    key={item.title}
                    className={`v-timeline-item${item.variant === 'accent' ? ' is-accent' : ''}`}
                  >
                    <span className="v-timeline-node" aria-hidden="true" />
                    <div className="v-timeline-card">
                      <div className="v-timeline-head">
                        <h4>{item.title}</h4>
                        <span className="badge-accent">{item.status}</span>
                      </div>
                      <p>{item.details}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <h3 className="sub-heading">Education &amp; Qualification</h3>
              <ol className="v-timeline">
                {educationMilestones.map((item) => (
                  <li
                    key={item.title}
                    className={`v-timeline-item${item.variant === 'accent' ? ' is-accent' : ''}`}
                  >
                    <span className="v-timeline-node" aria-hidden="true" />
                    <div className="v-timeline-card">
                      <div className="v-timeline-head">
                        <h4>{item.title}</h4>
                        {item.variant === 'accent' ? (
                          <span className="badge-accent">{item.status}</span>
                        ) : (
                          <span className="mono-meta">{item.status}</span>
                        )}
                      </div>
                      <p>{item.details}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function AchievementsTeaser({ onOpenAchievements }: DashboardProps) {
  const winsRef = useScrollReveal('[data-rv]', { y: 20, stagger: 0.07 })
  const { theme } = useTheme()
  const reducedMotion = usePrefersReducedMotion()
  const [activeSlide, setActiveSlide] = useState(0)
  const [paused, setPaused] = useState(false)
  const trackRef = useRef<HTMLDivElement>(null)

  const totalSlides = featuredBadges.length

  const goToSlide = (idx: number) => {
    const next = (idx + totalSlides) % totalSlides
    setActiveSlide(next)
    const card = trackRef.current?.children[next] as HTMLElement | undefined
    card?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', inline: 'center', block: 'nearest' })
  }

  useEffect(() => {
    if (paused || reducedMotion) return
    const id = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % totalSlides)
    }, 4200)
    return () => window.clearInterval(id)
  }, [paused, reducedMotion, totalSlides])

  return (
    <section ref={winsRef} className="sec sec-alt" aria-label="Competitions, achievements, and professional qualifications">
      <div className="container">
        <div className="sec-head-row" data-rv>
          <div>
            <h2 className="display h-sec">Recognition &amp; Qualifications</h2>
            <p className="sec-intro">
              Regional competitions, startup awards, cybersecurity CTF placements, and Civil Service Professional Eligibility.
            </p>
          </div>

          <button
            type="button"
            className="btn-secondary"
            onClick={() => onOpenAchievements()}
          >
            View Photos &amp; Details
            <ArrowRightIcon />
          </button>
        </div>

        <div
          className="badge-carousel"
          data-rv
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          aria-label="Competition badges carousel"
        >
          <div className="badge-carousel-bar">
            <span className="mono-meta">Competition Badges — select any badge to view full details</span>
            <div className="badge-carousel-nav">
              <button
                type="button"
                className="badge-carousel-btn"
                onClick={() => goToSlide(activeSlide - 1)}
                aria-label="Previous competition badge"
              >
                <ChevronLeftIcon />
              </button>
              <button
                type="button"
                className="badge-carousel-btn"
                onClick={() => goToSlide(activeSlide + 1)}
                aria-label="Next competition badge"
              >
                <ChevronRightIcon />
              </button>
            </div>
          </div>

          <div ref={trackRef} className="badge-carousel-track">
            {featuredBadges.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`badge-carousel-card is-logo-only${activeSlide === idx ? ' is-active' : ''}`}
                onClick={() => onOpenAchievements(item.id)}
                aria-label={`View details for ${item.name}`}
                title={item.name}
              >
                <div className="badge-carousel-media">
                  <img
                    src={theme === 'dark' ? item.badge.dark : item.badge.light}
                    alt={item.badge.alt}
                    loading="lazy"
                  />
                </div>
              </button>
            ))}
          </div>

          <div className="badge-carousel-dots" role="tablist" aria-label="Select competition badge">
            {featuredBadges.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={activeSlide === idx}
                aria-label={`Highlight ${item.name}`}
                className={`badge-carousel-dot${activeSlide === idx ? ' is-active' : ''}`}
                onClick={() => goToSlide(idx)}
              />
            ))}
          </div>
        </div>

        <div className="ach-ledger" data-rv>
          {competitionHighlights.map((item) => (
            <button
              key={item.id}
              type="button"
              className="ach-ledger-row"
              onClick={() => onOpenAchievements(item.id)}
            >
              <span className="ach-rank-cell">{item.rank}</span>
              <span className="ach-title-cell">
                <strong>{item.name}</strong>
                <span className="ach-meta-sub">{item.meta}</span>
              </span>
              <span className="ach-arrow" aria-hidden="true">
                <ArrowRightIcon />
              </span>
            </button>
          ))}
        </div>

        <article className="qual-card" data-rv aria-label="Professional qualification">
          <div className="qual-head">
            <div>
              <span className="qual-label">{civilServiceEligibility.sectionLabel}</span>
              <h3 className="display h-md">{civilServiceEligibility.title}</h3>
              <p className="qual-org">{civilServiceEligibility.issuer}</p>
            </div>
            <div className="comp-badges">
              <span className="badge-accent">Passed</span>
              {civilServiceEligibility.examDate && (
                <span className="badge-neutral">{civilServiceEligibility.examDate}</span>
              )}
              {civilServiceEligibility.rating && (
                <span className="badge-neutral">Rating: {civilServiceEligibility.rating}</span>
              )}
            </div>
          </div>

          <p className="qual-summary">{civilServiceEligibility.summary}</p>

          <div className="qual-highlights">
            {civilServiceEligibility.highlights.map((item) => (
              <div key={item.label} className="qual-highlight-box">
                <b>{item.value}</b>
                <span>{item.label}</span>
              </div>
            ))}
          </div>

          <div className="tag-row">
            {civilServiceEligibility.tags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>

          {civilServiceEligibility.passersListUrl && (
            <div style={{ marginTop: '18px' }}>
              <a
                href={civilServiceEligibility.passersListUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="work-action-btn"
              >
                Verify on March 2026 Passers List (Region 10)
                <ArrowRightIcon />
              </a>
            </div>
          )}
        </article>
      </div>
    </section>
  )
}
