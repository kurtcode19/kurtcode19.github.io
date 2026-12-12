import { certifications, civilServiceEligibility } from '../data/profile'
import TechIcon from './TechIcon'

const aboutParagraphs = [
  "I'm a fourth-year BS Information Technology student at Camiguin Polytechnic State College and Programmer & Project Lead at Internix IT Solutions in Camiguin, Philippines. My focus sits at the intersection of clear interface design, full-stack engineering, and practical end-to-end delivery for local businesses and LGU platforms.",
  "I work across the full lifecycle — from information architecture and database modeling to React, Flutter, CodeIgniter, and Raspberry Pi hardware integration. Whether building an offline-first gym operations app or wiring a 5-sensor barangay health kiosk, I optimize for systems that stay dependable in real operating environments.",
]

const experienceAndEducation = [
  {
    date: 'Present',
    title: 'Programmer & Project Lead',
    org: 'Internix IT Solutions (DICT-Incubated Startup)',
    detail:
      'Leading system planning, UI/UX execution, and full-stack delivery for LGU and MSME platforms including Dininggasan Riverside Inn and Catarman eSuroy.',
  },
  {
    date: '2026',
    title: 'Capstone Leader — Smart Barangay Health Monitoring Kiosk',
    org: 'Camiguin Polytechnic State College & RHU Mahinog',
    detail:
      'Directed hardware architecture, GPIO electronics, Python/OpenCV OCR pipeline, and web portal for a defended 5-sensor healthcare kiosk.',
  },
  {
    date: '4th Year',
    title: 'BS Information Technology',
    org: 'Camiguin Polytechnic State College',
    detail:
      'Focusing on full-stack web and mobile engineering, database systems, and embedded IoT integration.',
  },
]

const stackGroups = [
  {
    id: 'frontend',
    label: 'Frontend & UI',
    items: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'JavaScript', 'Bootstrap 5', 'HTML', 'CSS', 'Leaflet', 'Recharts'],
  },
  {
    id: 'mobile',
    label: 'Mobile & PWA',
    items: ['Flutter', 'Dart', 'Capacitor', 'PWA', 'Provider'],
  },
  {
    id: 'backend',
    label: 'Backend & Databases',
    items: ['PHP', 'CodeIgniter 4', 'Node.js', 'Express', 'MySQL', 'SQLite', 'Turso (libSQL)', 'Firebase / Firestore', 'JWT Auth'],
  },
  {
    id: 'iot',
    label: 'Hardware & IoT',
    items: ['Raspberry Pi', 'ESP32', 'Arduino', 'Python', 'Sensor Integration', 'OpenCV', 'OCR'],
  },
  {
    id: 'ai',
    label: 'AI & Vision',
    items: ['Gemini', 'Gemini Vision', 'Tesseract.js', 'Ollama', 'Claude', 'DeepSeek'],
  },
  {
    id: 'tools',
    label: 'Workflow & Tools',
    items: ['GitHub', 'VS Code', 'XAMPP'],
  },
] as const

const competitionHighlights = [
  {
    id: 'outstanding-youth-innovators',
    rank: 'Jun 2026',
    name: 'Outstanding Youth Innovators Award',
    meta: 'DICT Camiguin — Pioneering Tech Startup Award for Internix IT Solutions',
  },
  {
    id: 'reverse-pitching',
    rank: '1st / 9',
    name: 'Annual Reverse Pitching — Champion',
    meta: 'CTRL+Ventures — Winning Pitch: eGABAY Digital Health & Social Welfare System',
  },
  {
    id: 'rstw-2026',
    rank: '3 Days',
    name: '2026 RSTW — Startup Exhibitor',
    meta: 'DOST Northern Mindanao & DICT Camiguin — DOST Plaque of Appreciation',
  },
  {
    id: 'psc-xi',
    rank: 'Top 20',
    name: 'Philippine Startup Challenge XI (Region 10)',
    meta: 'Regional Pitching Competition Finalist — DICT IIDB & Startup PH',
  },
  {
    id: 'hack4gov',
    rank: '9th / 48',
    name: 'Hack4Gov 5 — Cybersecurity CTF',
    meta: 'Top 18.75% Individual, 6th / 12 Teams (500 pts) — Team Leader, Phish & Chips (DICT)',
  },
  {
    id: 'masts-2025',
    rank: '2025',
    name: 'MASTS 2025 — Poster Making',
    meta: 'Mindanao Association of State Tertiary Schools — CPSC Representative',
  },
  {
    id: 'tech-tuesdays',
    rank: 'Awarded',
    name: 'Tech-Tuesdays — MSME Digitalization Pitch',
    meta: 'Certificate of Appreciation — DICT Region 10 & DTI Philippines',
  },
]

interface DashboardProps {
  onOpenAchievements: (compId?: string) => void
}

function ArrowRightIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

function ArrowUpRightIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  )
}

export function AboutSection() {
  return (
    <section id="about" className="sec">
      <div className="container">
        <div className="sec-head">
          <div>
            <h2 className="display h-sec">About &amp; capabilities</h2>
            <p className="sec-intro">
              Background, leadership experience, and the tools I use to take products from schema to shipped interface.
            </p>
          </div>
        </div>

        <div className="about-layout">
          <div>
            <div className="prose">
              {aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="ledger-block">
              <h3 className="sub-heading">Experience and education</h3>
              <ol className="editorial-ledger">
                {experienceAndEducation.map((item) => (
                  <li key={item.title} className="ledger-row">
                    <span className="ledger-date">{item.date}</span>
                    <div className="ledger-content">
                      <h4>{item.title}</h4>
                      <p className="ledger-org">{item.org}</p>
                      <p className="ledger-detail">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div>
            <h3 className="sub-heading">Technical stack</h3>
            <div className="stack-directory">
              {stackGroups.map((group) => (
                <div key={group.id} className="stack-group-card">
                  <div className="stack-group-head">
                    <h4 className="stack-group-title">{group.label}</h4>
                    <span className="mono-meta">{group.items.length}</span>
                  </div>
                  <div className="tag-row">
                    {group.items.map((tech) => (
                      <span key={tech} className="stack-pill">
                        <TechIcon name={tech} size={14} />
                        <span>{tech}</span>
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function AchievementsTeaser({ onOpenAchievements }: DashboardProps) {
  return (
    <section className="sec" aria-label="Recognition and verified credentials">
      <div className="container">
        <div className="sec-head">
          <div>
            <h2 className="display h-sec">Recognition &amp; credentials</h2>
            <p className="sec-intro">
              Verified government eligibility, developer certification, and regional startup and cybersecurity awards.
            </p>
          </div>

          <button
            type="button"
            className="btn-secondary"
            onClick={() => onOpenAchievements()}
          >
            View archive &amp; photos
            <ArrowRightIcon />
          </button>
        </div>

        <div className="credentials-grid">
          <article className="credential-card">
            <div className="credential-top">
              <div>
                <h3 className="display h-md">{civilServiceEligibility.title}</h3>
                <p className="credential-issuer">{civilServiceEligibility.issuer}</p>
              </div>
              <span className="badge-accent">{civilServiceEligibility.examDate}</span>
            </div>
            <p className="credential-summary">{civilServiceEligibility.summary}</p>
            {civilServiceEligibility.passersListUrl && (
              <div className="credential-links">
                <a
                  href={civilServiceEligibility.passersListUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-link"
                >
                  Verify on Region 10 passers list
                  <ArrowUpRightIcon />
                </a>
              </div>
            )}
          </article>

          {certifications.map((cert) => (
            <article key={cert.id} className="credential-card">
              <div className="credential-top">
                <div>
                  <h3 className="display h-md">{cert.title}</h3>
                  <p className="credential-issuer">
                    {cert.issuer} — {cert.hours}
                  </p>
                </div>
                <span className="badge-neutral">{cert.issuedDate}</span>
              </div>
              <p className="credential-summary">{cert.summary}</p>
              <div className="credential-links">
                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-link"
                  >
                    Verify certification
                    <ArrowUpRightIcon />
                  </a>
                )}
                {cert.pdfUrl && (
                  <a
                    href={cert.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-link"
                  >
                    Open certificate PDF
                    <ArrowUpRightIcon />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="recognition-ledger" role="list" aria-label="Competitions and awards">
          {competitionHighlights.map((item) => (
            <button
              key={item.id}
              type="button"
              role="listitem"
              className="recognition-row"
              onClick={() => onOpenAchievements(item.id)}
            >
              <span className="recognition-rank">{item.rank}</span>
              <span className="recognition-info">
                <strong>{item.name}</strong>
                <span>{item.meta}</span>
              </span>
              <span className="recognition-arrow" aria-hidden="true">
                <ArrowRightIcon />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
