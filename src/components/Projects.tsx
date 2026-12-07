import { lazy, Suspense, useEffect, useState } from 'react'
import { projects, type ProjectCategory, type ProjectItem } from '../data/projects'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { useTheme } from '../theme'

const Kiosk3DViewer = lazy(() => import('./Kiosk3DViewer'))

interface ProjectsProps {
  onInspectProject: (project: ProjectItem, startIndex?: number) => void
  onOpenKioskSchematic: (mode: 'schematic' | '3d', sensorId?: string) => void
}

function ExpandIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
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

export default function Projects({ onInspectProject, onOpenKioskSchematic }: ProjectsProps) {
  const sectionRef = useScrollReveal('[data-rv]', { y: 22, stagger: 0.08 })
  const { theme } = useTheme()
  const [filter, setFilter] = useState<'all' | ProjectCategory>('all')
  const [viewMode, setViewMode] = useState<'album' | 'grid'>('album')
  const [albumIdx, setAlbumIdx] = useState(0)
  const [inWorkView, setInWorkView] = useState(false)

  const civicCount = projects.filter((p) => p.category === 'civic').length
  const webCount = projects.filter((p) => p.category === 'web').length
  const visibleProjects =
    filter === 'all' ? projects : projects.filter((p) => p.category === filter)

  const featuredProject = visibleProjects.find((p) => p.featured && p.gallery?.length)
  const galleryProjects = visibleProjects.filter((p) => p.id !== featuredProject?.id)

  useEffect(() => {
    setAlbumIdx(0)
  }, [filter])

  const safeAlbumIdx = galleryProjects.length ? albumIdx % galleryProjects.length : 0
  const activeAlbumProject = galleryProjects[safeAlbumIdx] ?? null

  // Observe whether the Work section is currently in the viewport
  useEffect(() => {
    const el = sectionRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(
      ([entry]) => setInWorkView(entry.isIntersecting),
      { threshold: 0.18 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [sectionRef])

  // Smoothly tint the portfolio background to match the active Work Gallery project
  useEffect(() => {
    const root = document.documentElement
    const tint = activeAlbumProject?.themeTint?.[theme]
    if (inWorkView && viewMode === 'album' && tint) {
      root.style.setProperty('--ground', tint)
    } else {
      root.style.removeProperty('--ground')
    }
    return () => {
      root.style.removeProperty('--ground')
    }
  }, [activeAlbumProject, inWorkView, theme, viewMode])

  const stepAlbum = (delta: number) => {
    if (!galleryProjects.length) return
    setAlbumIdx((prev) => (prev + delta + galleryProjects.length) % galleryProjects.length)
  }

  return (
    <section ref={sectionRef} id="work" className="sec">
      <div className="container">
        <div className="sec-head-row" data-rv>
          <div>
            <h2 className="display h-sec">Featured Work &amp; Systems</h2>
            <p className="sec-intro">
              Defended IoT capstone, startup platforms for LGUs and MSMEs, and full-stack web &amp; mobile applications.
            </p>
          </div>

          <div className="work-controls-cluster">
            <div className="filter-tabs" role="tablist" aria-label="Filter projects">
              <button
                type="button"
                role="tab"
                aria-selected={filter === 'all'}
                className={`filter-tab${filter === 'all' ? ' active' : ''}`}
                onClick={() => setFilter('all')}
              >
                All ({projects.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filter === 'civic'}
                className={`filter-tab${filter === 'civic' ? ' active' : ''}`}
                onClick={() => setFilter('civic')}
              >
                Systems &amp; IoT ({civicCount})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filter === 'web'}
                className={`filter-tab${filter === 'web' ? ' active' : ''}`}
                onClick={() => setFilter('web')}
              >
                Web &amp; Applications ({webCount})
              </button>
            </div>
          </div>
        </div>

        {/* Featured Capstone Card with Interactive 3D Kiosk */}
        {featuredProject && featuredProject.gallery && (
          <div className="work-featured-wrap" data-rv>
            <article className="work-card is-featured">
              <div className="featured-media-col">
                <div className="work-media-frame">
                  <Suspense
                    fallback={
                      <div className="kiosk-3d-fallback">
                        <span>Loading interactive 3D kiosk...</span>
                      </div>
                    }
                  >
                    <Kiosk3DViewer
                      compact
                      onOpenSchematic={(sensorId) => onOpenKioskSchematic('schematic', sensorId)}
                      onExpand3D={(sensorId) => onOpenKioskSchematic('3d', sensorId)}
                    />
                  </Suspense>
                </div>

                <div className="prototype-thumbs" aria-label="Capstone hardware prototype gallery">
                  {featuredProject.gallery.map((media, idx) => (
                    <button
                      key={media.src}
                      type="button"
                      className={`prototype-thumb-btn${media.fit === 'contain' ? ' is-diagram' : ''}`}
                      onClick={() => onInspectProject(featuredProject, idx)}
                      aria-label={`Inspect ${media.caption}`}
                    >
                      <img src={media.src} alt={media.alt} loading="lazy" />
                      <span>{media.label ?? `View ${idx + 1}`}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="work-body">
                <div className="work-meta-line">
                  <div className="work-meta-badges">
                    <span className={`project-status-badge is-${featuredProject.availability}`}>
                      <span className="project-status-dot" aria-hidden="true" />
                      {featuredProject.availabilityLabel}
                    </span>
                    <span className="work-status-text">{featuredProject.statusLabel}</span>
                  </div>
                  <span>{featuredProject.categoryLabel}</span>
                </div>

                <h3 className="display h-md" style={{ marginBottom: featuredProject.roleLabel ? '6px' : '10px' }}>
                  {featuredProject.title}
                </h3>

                {featuredProject.roleLabel && (
                  <p className="work-role-line">{featuredProject.roleLabel}</p>
                )}

                <p className="work-desc">{featuredProject.summary ?? featuredProject.description}</p>

                {featuredProject.highlights?.length ? (
                  <ul className="work-highlights">
                    {featuredProject.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}

                <div className="tag-row">
                  {featuredProject.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="work-footer">
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => onOpenKioskSchematic('3d')}
                  >
                    Explore 3D &amp; Sensors
                    <ExpandIcon />
                  </button>

                  {featuredProject.liveUrl && (
                    <a
                      href={featuredProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="work-action-btn"
                    >
                      Live Demo
                      <ArrowUpRightIcon />
                    </a>
                  )}

                  {featuredProject.repoUrl && (
                    <a
                      href={featuredProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="work-action-btn"
                    >
                      GitHub
                      <ArrowUpRightIcon />
                    </a>
                  )}
                </div>
              </div>
            </article>
          </div>
        )}

        {/* Work Gallery Header + Album/Grid View Switch */}
        {galleryProjects.length > 0 && (
          <div className="work-gallery-bar" data-rv>
            <div>
              <h3 className="sub-heading" style={{ margin: 0 }}>More Projects</h3>
              <span className="mono-meta">
                {viewMode === 'album' && galleryProjects.length > 1
                  ? 'Select a side card or use arrows to browse systems'
                  : `${galleryProjects.length} ${galleryProjects.length === 1 ? 'project' : 'projects'}`}
              </span>
            </div>

            {galleryProjects.length > 1 && (
              <div className="kiosk-mode-switch" role="tablist" aria-label="Project gallery layout">
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'album'}
                  className={`kiosk-mode-tab${viewMode === 'album' ? ' active' : ''}`}
                  onClick={() => setViewMode('album')}
                >
                  Gallery
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'grid'}
                  className={`kiosk-mode-tab${viewMode === 'grid' ? ' active' : ''}`}
                  onClick={() => setViewMode('grid')}
                >
                  Grid
                </button>
              </div>
            )}
          </div>
        )}

        {/* Coverflow Album View */}
        {galleryProjects.length > 0 && viewMode === 'album' && galleryProjects.length > 1 && activeAlbumProject ? (
          <div className="work-album-section" data-rv>
            <div className="work-album-stage">
              <button
                type="button"
                className="work-album-arrow is-prev"
                onClick={() => stepAlbum(-1)}
                aria-label="Previous project"
              >
                <ChevronLeftIcon />
              </button>

              <div className="work-album-track">
                {galleryProjects.map((project, i) => {
                  const len = galleryProjects.length
                  let diff = i - safeAlbumIdx
                  if (diff > len / 2) diff -= len
                  if (diff < -len / 2) diff += len

                  const abs = Math.abs(diff)
                  const hidden = abs > 2
                  const tx = diff === 0 ? 0 : diff === 1 ? 230 : diff === -1 ? -230 : diff > 0 ? 380 : -380
                  const scale = diff === 0 ? 1 : abs === 1 ? 0.8 : 0.64
                  const opacity = diff === 0 ? 1 : abs === 1 ? 0.78 : hidden ? 0 : 0.34
                  const zIndex = 10 - abs

                  return (
                    <button
                      key={project.id}
                      type="button"
                      className={`work-album-card${diff === 0 ? ' is-center' : ''}`}
                      style={{
                        transform: `translate(calc(-50% + ${tx}px), -50%) scale(${scale})`,
                        opacity,
                        zIndex,
                        pointerEvents: hidden ? 'none' : 'auto',
                      }}
                      onClick={() => (diff === 0 ? onInspectProject(project, 0) : setAlbumIdx(i))}
                      aria-label={diff === 0 ? `Open technical details for ${project.title}` : `Focus ${project.title}`}
                    >
                      {project.image ? (
                        <img src={project.image} alt={project.alt} className="work-album-img" />
                      ) : (
                        <div className="work-album-card-face">
                          <div className="work-album-face-top">
                            <span className={`project-status-badge is-${project.availability}`}>
                              <span className="project-status-dot" aria-hidden="true" />
                              {project.availabilityLabel}
                            </span>
                            <span className="mono-meta">{project.categoryLabel}</span>
                          </div>
                          <h4 className="display work-album-face-title">{project.shortLabel}</h4>
                          {project.roleLabel && (
                            <p className="work-album-face-role">{project.roleLabel}</p>
                          )}
                          {project.highlights?.length ? (
                            <ul className="work-album-face-list">
                              {project.highlights.slice(0, 2).map((h) => (
                                <li key={h}>{h}</li>
                              ))}
                            </ul>
                          ) : null}
                          <div className="tag-row" style={{ marginTop: 'auto' }}>
                            {project.tags.slice(0, 3).map((tag) => (
                              <span key={tag} className="tag">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </button>
                  )
                })}
              </div>

              <button
                type="button"
                className="work-album-arrow is-next"
                onClick={() => stepAlbum(1)}
                aria-label="Next project"
              >
                <ChevronRightIcon />
              </button>
            </div>

            <div className="work-album-info">
              <div className="work-album-info-meta">
                <span className={`project-status-badge is-${activeAlbumProject.availability}`}>
                  <span className="project-status-dot" aria-hidden="true" />
                  {activeAlbumProject.availabilityLabel}
                </span>
                <span className="work-status-text">{activeAlbumProject.statusLabel}</span>
                {activeAlbumProject.roleLabel && (
                  <span className="mono-meta">{activeAlbumProject.roleLabel}</span>
                )}
              </div>

              <h3 className="display h-md" style={{ margin: '6px 0 8px' }}>
                {activeAlbumProject.title}
              </h3>

              <p className="work-album-desc">
                {activeAlbumProject.summary ?? activeAlbumProject.description}
              </p>

              <div className="work-album-actions">
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => onInspectProject(activeAlbumProject, 0)}
                >
                  Technical Details
                  <ExpandIcon />
                </button>

                {activeAlbumProject.repoUrl && (
                  <a
                    href={activeAlbumProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    View on GitHub
                    <ArrowUpRightIcon />
                  </a>
                )}

                {activeAlbumProject.liveUrl && (
                  <a
                    href={activeAlbumProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    Live Demo
                    <ArrowUpRightIcon />
                  </a>
                )}
              </div>

              <div className="badge-carousel-dots" role="tablist" aria-label="Select project">
                {galleryProjects.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    role="tab"
                    aria-selected={safeAlbumIdx === idx}
                    aria-label={p.title}
                    className={`badge-carousel-dot${safeAlbumIdx === idx ? ' is-active' : ''}`}
                    onClick={() => setAlbumIdx(idx)}
                  />
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* Standard Grid View */
          <div className="work-grid">
            {galleryProjects.map((project) => (
              <article key={project.id} className="work-card" data-rv>
                {project.image && (
                  <div className="work-media-frame">
                    <button
                      type="button"
                      className="work-media-btn"
                      onClick={() => onInspectProject(project, 0)}
                      aria-label={`Open full preview of ${project.title}`}
                    >
                      <img src={project.image} alt={project.alt} loading="lazy" />
                    </button>
                  </div>
                )}

                <div className="work-body">
                  <div className="work-meta-line">
                    <div className="work-meta-badges">
                      <span className={`project-status-badge is-${project.availability}`}>
                        <span className="project-status-dot" aria-hidden="true" />
                        {project.availabilityLabel}
                      </span>
                      <span className="work-status-text">{project.statusLabel}</span>
                    </div>
                    <span>{project.categoryLabel}</span>
                  </div>

                  <div className="work-top">
                    <h3 className="display h-md">{project.title}</h3>
                  </div>

                  {project.roleLabel && (
                    <p className="work-role-line">{project.roleLabel}</p>
                  )}

                  <p className="work-desc">{project.summary ?? project.description}</p>

                  {!project.image && project.highlights?.length ? (
                    <ul className="work-highlights">
                      {project.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : null}

                  <div className="tag-row">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 4 && (
                      <span className="tag">+{project.tags.length - 4} more</span>
                    )}
                  </div>

                  <div className="work-footer">
                    <button
                      type="button"
                      className="work-action-btn"
                      onClick={() => onInspectProject(project, 0)}
                    >
                      {project.image ? 'Inspect Preview' : 'Technical Details'}
                      <ExpandIcon />
                    </button>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="work-action-btn"
                      >
                        Live Demo
                        <ArrowUpRightIcon />
                      </a>
                    )}

                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="work-action-btn"
                      >
                        GitHub
                        <ArrowUpRightIcon />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
