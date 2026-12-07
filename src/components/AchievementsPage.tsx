import { useEffect, useRef, useState } from 'react'
import { certifications, civilServiceEligibility } from '../data/profile'
import { useTheme } from '../theme'

interface CompetitionPhoto {
  src: string
  alt: string
  caption: string
}

interface Competition {
  id: string
  title: string
  organizer: string
  team: string
  placement: string
  score: string
  summary: string
  highlights: { value: string; label: string }[]
  tags: string[]
  badge?: { light: string; dark: string; alt: string }
  photos: CompetitionPhoto[]
}

const competitions: Competition[] = [
  {
    id: 'outstanding-youth-innovators',
    title: 'Outstanding Youth Innovators Award',
    organizer: 'DICT Camiguin · Awarded by Engr. James Kevin M. Sagocsoc (Provincial Officer)',
    team: 'Internix IT Solutions',
    placement: 'Pioneering Startup Award',
    score: 'June 25, 2026',
    summary:
      'Presented to Internix by the Provincial Officer of DICT Camiguin at Camiguin Polytechnic State College in recognition of our historic milestone as the pioneering tech startup of Camiguin — from incubation under DICT Camiguin to scaling up into the province’s premier youth-led ICT startup.',
    highlights: [
      { value: '1st Startup', label: 'Pioneering Tech Startup in Camiguin' },
      { value: 'DICT Camiguin', label: 'Recognition from DICT Camiguin' },
      { value: 'June 25, 2026', label: 'Awarded at CPSC, Mambajao' },
    ],
    tags: ['Outstanding Youth Innovators', 'Internix IT Solutions', 'DICT Camiguin', 'Youth-Led Innovation'],
    photos: [
      {
        src: '/assets/awards/outstanding-youth-innovators.jpg',
        alt: 'Outstanding Youth Innovators Award plaque presented to Internix by Engr. James Kevin M. Sagocsoc, Provincial Officer of DICT Camiguin',
        caption: 'Outstanding Youth Innovators Award presented to Internix by DICT Camiguin Provincial Officer Engr. James Kevin M. Sagocsoc',
      },
    ],
  },
  {
    id: 'reverse-pitching',
    title: 'Annual Reverse Pitching — Champion',
    organizer: 'Regional Reverse Pitching Competition',
    team: 'CTRL+Ventures',
    placement: '1st Place / 9 Teams',
    score: 'eGABAY Pitch',
    summary:
      'Won 1st place out of 9 competing teams as CTRL+Ventures by pitching eGABAY: An Integrated Digital Health and Social Welfare System — addressing real community service gaps with a unified digital platform for local health and welfare workflows.',
    highlights: [
      { value: '1st / 9', label: 'Champion Placement' },
      { value: 'eGABAY', label: 'Winning Pitch Concept' },
      { value: 'Awarded', label: 'Winning Certificate' },
    ],
    tags: ['1st Place Winner', 'Reverse Pitching', 'eGABAY', 'CTRL+Ventures'],
    badge: {
      light: '/assets/badges/annual.png',
      dark: '/assets/badges/darkannual.png',
      alt: 'Annual Reverse Pitching Competition 2026 badge',
    },
    photos: [
      {
        src: '/assets/reverse-pitching/pitch.jpg',
        alt: 'CTRL+Ventures presenting eGABAY: An Integrated Digital Health and Social Welfare System on stage',
        caption: 'Pitching eGABAY: An Integrated Digital Health and Social Welfare System',
      },
      {
        src: '/assets/reverse-pitching/awarding-1.jpg',
        alt: 'CTRL+Ventures receiving the winning certificate on stage with teammates and panelists',
        caption: 'Receiving the winning award on stage with the judging panel',
      },
      {
        src: '/assets/reverse-pitching/team-table.jpg',
        alt: 'CPSC student participants collaborating at the Annual Reverse Pitching sessions',
        caption: 'With fellow CPSC classmates participating in the competition',
      },
      {
        src: '/assets/reverse-pitching/prep.jpg',
        alt: 'Teammates reviewing their pitch deck on a laptop before presenting on stage',
        caption: 'Final pitch review and technical check before stepping on stage',
      },
      {
        src: '/assets/reverse-pitching/awarding-2.jpg',
        alt: 'Full awarding ceremony group photo with organizers, judges, and winning team',
        caption: 'Awarding ceremony with organizers and fellow panelists',
      },
      {
        src: '/assets/reverse-pitching/bts.jpg',
        alt: 'Candid behind-the-scenes moment of the team captured during the reverse pitching event',
        caption: 'Behind-the-scenes moment captured during the event',
      },
    ],
  },
  {
    id: 'rstw-2026',
    title: '2026 RSTW — 3-Day Startup Exhibitor',
    organizer: 'DOST Northern Mindanao, in partnership with DICT Camiguin',
    team: 'Internix IT Solutions (DICT-Incubated Startup)',
    placement: '3-Day Exhibitor',
    score: 'Plaque of Appreciation',
    summary:
      'Participated for 3 full days at the 2026 Regional Science, Technology, and Innovation Week (RSTW) in Mambajao, Camiguin as a developer representing Internix IT Solutions — Camiguin’s first DICT-incubated startup building systems for LGUs and MSMEs. Partnered directly with DICT Camiguin in a shared exhibition booth and received the DOST Plaque of Appreciation.',
    highlights: [
      { value: '3 Days', label: 'Regional Technology Exhibition' },
      { value: 'DICT Partner', label: 'Shared Exhibition Booth' },
      { value: 'Plaque', label: 'DOST Plaque of Appreciation' },
    ],
    tags: ['Internix IT Solutions', 'DICT Incubated', '2026 RSTW', 'DOST', 'LGU & MSME Systems'],
    badge: {
      light: '/assets/badges/rstw.png',
      dark: '/assets/badges/darkrstw.png',
      alt: '2026 RSTW Regional Science, Technology, and Innovation Week badge',
    },
    photos: [
      {
        src: '/assets/rstw/booth-plaque.jpg',
        alt: '2026 RSTW Plaque of Appreciation held in front of the Internix IT Solutions and DICT Camiguin exhibition booth',
        caption: 'Internix IT Solutions & DICT Camiguin booth with the 2026 RSTW Plaque of Appreciation',
      },
      {
        src: '/assets/rstw/booth-full.jpg',
        alt: 'Full view of the shared Internix IT Solutions and DICT Camiguin exhibition booth at 2026 RSTW',
        caption: 'Shared Internix IT Solutions & DICT Camiguin exhibition booth during the 3-day RSTW event',
      },
      {
        src: '/assets/rstw/stage-1.jpg',
        alt: 'Internix IT Solutions team on stage at 2026 RSTW holding the Plaque of Appreciation',
        caption: 'Team on the 2026 RSTW stage celebrating the 3-day exhibition showcase',
      },
      {
        src: '/assets/rstw/stage-2.jpg',
        alt: 'Team celebrating under the stage lights with the 2026 RSTW trophy plaque',
        caption: 'Closing night with the 2026 RSTW DOST appreciation award',
      },
    ],
  },
  {
    id: 'psc-xi',
    title: 'Philippine Startup Challenge XI (Region 10)',
    organizer: 'DICT · ICT Industry Development Bureau (IIDB) · Startup PH',
    team: 'Regional Pitching Competition — Region 10',
    placement: 'Top 20 Finalist',
    score: 'Region 10',
    summary:
      'Represented Camiguin Polytechnic State College at the Philippine Startup Challenge XI Regional Pitching Competition for Region 10, advancing into the Top 20 Finalists (in no particular order) and pitching live on stage before regional startup judges.',
    highlights: [
      { value: 'Top 20', label: 'Regional Finalist (R10)' },
      { value: 'PSC XI', label: 'Philippine Startup Challenge XI' },
      { value: 'Awarded', label: 'Certificate of Participation' },
    ],
    tags: ['Top 20 Finalist', 'Startup Pitching', 'PSC XI', 'DICT Region 10'],
    badge: {
      light: '/assets/badges/startup.png',
      dark: '/assets/badges/darkstartup.png',
      alt: 'Philippine Startup Challenge badge',
    },
    photos: [
      {
        src: '/assets/psc-xi/stage-awarding.jpg',
        alt: 'Team receiving Certificates of Participation on stage under the Philippine Startup Challenge XI banner',
        caption: 'On stage receiving Certificates of Participation at PSC XI Region 10',
      },
      {
        src: '/assets/psc-xi/pitch-1.jpg',
        alt: 'Team presenting their startup pitch at the auditorium podium',
        caption: 'Delivering our startup pitch live on stage before the Region 10 panel',
      },
      {
        src: '/assets/psc-xi/pitch-2.jpg',
        alt: 'Teammates running slides and answering during the live pitch presentation',
        caption: 'Walking judges through the pitch deck and product demo',
      },
      {
        src: '/assets/psc-xi/walkout.jpg',
        alt: 'Team walking down the auditorium aisle toward the stage before pitching',
        caption: 'Heading down the auditorium stairs to take the stage',
      },
    ],
  },
  {
    id: 'hack4gov',
    title: 'Hack4Gov 5 — Cybersecurity Capture the Flag (CTF)',
    organizer: 'Department of Information and Communications Technology (DICT)',
    team: 'Team Phish & Chips · Team Leader',
    placement: '9th / 48 Individual (Top 18.75%)',
    score: '6th / 12 Teams · 500 pts',
    summary:
      "Competed as Team Leader of Team Phish & Chips in DICT's Hack4Gov 5 cybersecurity Capture the Flag (CTF) competition alongside teammates from Camiguin Polytechnic State College. Achieved 9th place out of 48 individual participants, placing in the top 18.75%, while the team earned 500 points and secured 6th place out of 12 competing teams through practical cybersecurity challenges and teamwork under time pressure.",
    highlights: [
      { value: '9th / 48', label: 'Individual Ranking (Top 18.75%)' },
      { value: '6th / 12', label: 'Team Ranking (500 Points)' },
      { value: 'Team Leader', label: 'Team Phish & Chips' },
    ],
    tags: ['Cybersecurity', 'Capture the Flag', 'CTF', 'DICT', 'Team Phish & Chips', 'Information Security'],
    badge: {
      light: '/assets/badges/hack4gov.png',
      dark: '/assets/badges/darkhack4gov.png',
      alt: 'Hack4Gov 5 Cybersecurity CTF badge',
    },
    photos: [
      {
        src: '/assets/hack4gov/awarding.jpg',
        alt: 'Team Phish & Chips receiving certificates on stage during the Hack4Gov 5 awarding ceremony',
        caption: 'Awarding of certificates on stage with DICT organizers',
      },
      {
        src: '/assets/hack4gov/team.jpg',
        alt: 'Full Team Phish & Chips group photo at the Hack4Gov 5 competition table',
        caption: 'Team Phish & Chips at the Hack4Gov 5 arena',
      },
      {
        src: '/assets/hack4gov/collab.jpg',
        alt: 'Teammates collaborating closely over a laptop during the cybersecurity CTF competition',
        caption: 'Debugging and analyzing challenge clues together',
      },
      {
        src: '/assets/hack4gov/strategy.jpg',
        alt: 'Team members discussing strategy across laptops during Hack4Gov 5',
        caption: 'Coordinating strategy and dividing challenges across the team',
      },
    ],
  },
  {
    id: 'masts-2025',
    title: 'MASTS 2025 — Poster Making',
    organizer: 'Mindanao Association of State Tertiary Schools Incorporated (MASTS)',
    team: 'Camiguin Polytechnic State College Representative',
    placement: 'Participant · MASTS 2025',
    score: 'Poster Making',
    summary:
      'Represented Camiguin Polytechnic State College in the Poster Making competition at the 2025 Mindanao Association of State Tertiary Schools (MASTS) Friendship Games and Cultural Festival, showcasing visual storytelling and creative design alongside state university and college delegates across Mindanao.',
    highlights: [
      { value: 'MASTS 2025', label: 'Regional Inter-SUC Competition' },
      { value: 'Poster Making', label: 'Visual Design & Illustration' },
      { value: 'CPSC', label: 'Institutional Representative' },
    ],
    tags: ['MASTS 2025', 'Poster Making', 'Visual Design', 'CPSC'],
    badge: {
      light: '/assets/badges/masts.png',
      dark: '/assets/badges/darkmasts.jpg',
      alt: 'MASTS Mindanao Association of State Tertiary Schools badge',
    },
    photos: [],
  },
  {
    id: 'tech-tuesdays',
    title: 'Tech-Tuesdays — MSME Digitalization Pitch',
    organizer: 'DICT Region 10 & DTI Philippines',
    team: 'CPSC Student Presenters',
    placement: 'Certificate of Appreciation',
    score: 'MSME Pitch',
    summary:
      'Pitched a practical digitalization solution directly to local Micro, Small, and Medium Enterprises (MSMEs) during the DICT 10 and DTI 10 Tech-Tuesdays session — helping local business owners explore digital tools and workflows to modernize their operations.',
    highlights: [
      { value: 'MSMEs', label: 'Local Business Audience' },
      { value: 'DICT & DTI', label: 'Partner Agencies' },
      { value: 'Awarded', label: 'Certificate of Appreciation' },
    ],
    tags: ['Digital Transformation', 'MSME Pitch', 'DICT Region 10', 'DTI'],
    photos: [
      {
        src: '/assets/tech-tuesday/certificate.jpg',
        alt: 'Team holding the Certificate of Appreciation with a DICT representative in front of the Tech-Tuesdays screen',
        caption: 'Receiving the Certificate of Appreciation alongside DICT Region 10',
      },
      {
        src: '/assets/tech-tuesday/session.jpg',
        alt: 'Wide view of the Tech-Tuesdays pitching session with local MSME attendees at DTI',
        caption: 'Presenting our digitalization pitch to local MSMEs at the DTI venue',
      },
    ],
  },
]

interface AchievementsPageProps {
  onBackHome: () => void
  focusId?: string | null
  onFocusHandled?: () => void
}

function ArrowLeftIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </svg>
  )
}

function ChevronLeftIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m15 18-6-6 6-6" />
    </svg>
  )
}

function ChevronRightIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m9 18 6-6-6-6" />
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

function GalleryIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <circle cx="8.5" cy="10.5" r="1.5" />
      <path d="m21 15-4.5-4.5a1.5 1.5 0 0 0-2.1 0L6 19" />
    </svg>
  )
}

function CompetitionCategoryIcon({ id }: { id: string }) {
  if (id === 'outstanding-youth-innovators') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
        <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
        <path d="M4 22h16" />
        <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
        <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
        <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
      </svg>
    )
  }
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
      <line x1="12" x2="12" y1="19" y2="22" />
    </svg>
  )
}

function CompetitionGallery({
  photos,
  onOpenLightbox,
}: {
  photos: CompetitionPhoto[]
  onOpenLightbox: (photos: CompetitionPhoto[], index: number, trigger: HTMLButtonElement) => void
}) {
  const maxVisible = 4
  const previewPhotos = photos.slice(0, maxVisible)
  const overflowCount = Math.max(0, photos.length - maxVisible)

  return (
    <div className="comp-collage-row">
      <div className="comp-collage-strip" aria-label="Event photo previews">
        {previewPhotos.map((photo, idx) => {
          const isOverflowTile = idx === maxVisible - 1 && overflowCount > 0
          return (
            <button
              key={photo.src}
              type="button"
              className="comp-collage-tile"
              onClick={(e) => onOpenLightbox(photos, idx, e.currentTarget)}
              aria-label={`Open photo ${idx + 1} of ${photos.length}: ${photo.caption}`}
            >
              <img src={photo.src} alt={photo.alt} loading="lazy" />
              {isOverflowTile && (
                <span className="comp-collage-more" aria-hidden="true">
                  +{overflowCount}
                </span>
              )}
            </button>
          )
        })}
      </div>

      <button
        type="button"
        className="work-action-btn comp-collage-btn"
        onClick={(e) => onOpenLightbox(photos, 0, e.currentTarget)}
      >
        <GalleryIcon />
        {photos.length === 1 ? 'View Event Photo' : `View Event Photos (${photos.length})`}
        <ChevronRightIcon />
      </button>
    </div>
  )
}

export default function AchievementsPage({
  onBackHome,
  focusId,
  onFocusHandled,
}: AchievementsPageProps) {
  const { theme } = useTheme()
  const [lightbox, setLightbox] = useState<{ photos: CompetitionPhoto[]; index: number } | null>(null)
  const [highlightedId, setHighlightedId] = useState<string | null>(null)
  const closeBtnRef = useRef<HTMLButtonElement>(null)
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    if (!focusId) return
    const timer = window.setTimeout(() => {
      const el = document.getElementById(`comp-${focusId}`)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        setHighlightedId(focusId)
        window.setTimeout(() => setHighlightedId(null), 2200)
      }
      onFocusHandled?.()
    }, 80)
    return () => window.clearTimeout(timer)
  }, [focusId, onFocusHandled])

  useEffect(() => {
    document.body.classList.toggle('modal-open', Boolean(lightbox))
    if (!lightbox) return

    closeBtnRef.current?.focus()

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightbox(null)
        lastTriggerRef.current?.focus()
      } else if (e.key === 'ArrowLeft') {
        setLightbox((prev) =>
          prev ? { ...prev, index: (prev.index - 1 + prev.photos.length) % prev.photos.length } : null
        )
      } else if (e.key === 'ArrowRight') {
        setLightbox((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.photos.length } : null
        )
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.classList.remove('modal-open')
    }
  }, [lightbox])

  const openPhoto = (photos: CompetitionPhoto[], index: number, trigger: HTMLButtonElement) => {
    lastTriggerRef.current = trigger
    setLightbox({ photos, index })
  }

  const closeLightbox = () => {
    setLightbox(null)
    lastTriggerRef.current?.focus()
  }

  return (
    <section className="ach-page">
      <div className="container">
        <div className="ach-top-bar">
          <button type="button" className="btn-secondary" onClick={onBackHome}>
            <ArrowLeftIcon />
            Back to Portfolio
          </button>
        </div>

        <header className="ach-hero">
          <h1 className="display h-sec">Achievements &amp; Qualifications</h1>
          <p className="sec-intro">
            Recognition and participation in technology competitions, cybersecurity challenges, innovation programs, startup initiatives, and professional qualification examinations that demonstrate technical skills, leadership, collaboration, and practical problem-solving.
          </p>
        </header>

        <article className="qual-card" style={{ marginTop: 0, marginBottom: '32px' }} aria-label="Professional Qualification">
          <div className="qual-head">
            <div>
              <span className="qual-label">{civilServiceEligibility.sectionLabel}</span>
              <h2 className="display h-md">{civilServiceEligibility.title}</h2>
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
                <ChevronRightIcon />
              </a>
            </div>
          )}
        </article>

        {certifications.map((cert) => (
          <article
            key={cert.id}
            className="qual-card"
            style={{ marginTop: 0, marginBottom: '32px' }}
            aria-label={cert.title}
          >
            <div className="qual-head">
              <div>
                <span className="qual-label">{cert.sectionLabel}</span>
                <h2 className="display h-md">{cert.title}</h2>
                <p className="qual-org">{cert.issuer}</p>
              </div>
              <div className="comp-badges">
                <span className="badge-accent">Verified</span>
                <span className="badge-neutral">{cert.issuedDate}</span>
                <span className="badge-neutral">{cert.hours}</span>
              </div>
            </div>

            <p className="qual-summary">{cert.summary}</p>

            <div className="qual-highlights">
              {cert.highlights.map((item) => (
                <div key={item.label} className="qual-highlight-box">
                  <b>{item.value}</b>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>

            <div className="tag-row">
              {cert.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '18px' }}>
              {cert.verifyUrl && (
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="work-action-btn"
                >
                  Verify on freeCodeCamp
                  <ChevronRightIcon />
                </a>
              )}
              {cert.pdfUrl && (
                <a
                  href={cert.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="work-action-btn"
                >
                  View Certificate (PDF)
                  <ChevronRightIcon />
                </a>
              )}
            </div>
          </article>
        ))}

        <div className="comp-list">
          {competitions.map((comp) => (
            <article
              key={comp.id}
              id={`comp-${comp.id}`}
              className={`comp-card${highlightedId === comp.id ? ' is-highlighted' : ''}`}
            >
              <div className="comp-head">
                <div className="comp-head-brand">
                  {comp.badge ? (
                    <span className="comp-logo-badge">
                      <img
                        src={theme === 'dark' ? comp.badge.dark : comp.badge.light}
                        alt={comp.badge.alt}
                        loading="lazy"
                      />
                    </span>
                  ) : (
                    <span className="comp-logo-badge is-icon" aria-hidden="true">
                      <CompetitionCategoryIcon id={comp.id} />
                    </span>
                  )}
                  <div>
                    <h2 className="display h-md">{comp.title}</h2>
                    <p className="comp-org">
                      {comp.organizer} &middot; {comp.team}
                    </p>
                  </div>
                </div>

                <div className="comp-badges">
                  <span className="badge-accent">{comp.placement}</span>
                  <span className="badge-neutral">{comp.score}</span>
                </div>
              </div>

              <p className="comp-summary">{comp.summary}</p>

              <div className="comp-stats">
                {comp.highlights.map((item) => (
                  <div key={item.label} className="comp-stat-box">
                    <b>{item.value}</b>
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>

              <div className="tag-row" style={{ marginBottom: '18px' }}>
                {comp.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>

              {comp.photos.length > 0 && (
                <CompetitionGallery photos={comp.photos} onOpenLightbox={openPhoto} />
              )}
            </article>
          ))}
        </div>
      </div>

      {lightbox && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Competition photo viewer"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox()
          }}
        >
          <div className="modal-dialog">
            <div className="modal-head">
              <p style={{ margin: 0, fontSize: '14px', color: 'var(--ink-secondary)' }}>
                {lightbox.photos[lightbox.index].caption} ({lightbox.index + 1}/{lightbox.photos.length})
              </p>
              <button
                ref={closeBtnRef}
                type="button"
                className="modal-close"
                onClick={closeLightbox}
                aria-label="Close photo viewer"
              >
                <CloseIcon />
              </button>
            </div>

            <div className="modal-media">
              <img
                src={lightbox.photos[lightbox.index].src}
                alt={lightbox.photos[lightbox.index].alt}
              />
            </div>

            {lightbox.photos.length > 1 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() =>
                    setLightbox((prev) =>
                      prev
                        ? { ...prev, index: (prev.index - 1 + prev.photos.length) % prev.photos.length }
                        : null
                    )
                  }
                >
                  <ChevronLeftIcon />
                  Previous
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() =>
                    setLightbox((prev) =>
                      prev ? { ...prev, index: (prev.index + 1) % prev.photos.length } : null
                    )
                  }
                >
                  Next
                  <ChevronRightIcon />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
