import { lazy, Suspense, useState } from 'react'
import { projects, type ProjectCategory, type ProjectItem } from '../data/projects'

const Kiosk3DViewer = lazy(() => import('./Kiosk3DViewer'))

interface ProjectsProps {
  onInspectProject: (
    project: ProjectItem,
    startIndex?: number,
    triggerEl?: HTMLElement | null
  ) => void
  onOpenKioskSchematic: (mode: 'schematic' | '3d', sensorId?: string) => void
}

function ArrowUpRightIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  )
}

export default function Projects({ onInspectProject, onOpenKioskSchematic }: ProjectsProps) {
  const [filter, setFilter] = useState<'all' | ProjectCategory>('all')

  const civicCount = projects.filter((p) => p.category === 'civic').length
  const webCount = projects.filter((p) => p.category === 'web').length
  const visibleProjects =
    filter === 'all' ? projects : projects.filter((p) => p.category === filter)

  const featuredProject = visibleProjects.find((p) => p.featured && p.gallery?.length)
  const gridProjects = visibleProjects.filter((p) => p.id !== featuredProject?.id)

  return (
    <section id="work" className="sec">
      <div className="container">
        <div className="sec-head">
          <div>
            <h2 className="display h-sec">Selected work</h2>
            <p className="sec-intro">
              Defended IoT capstone, startup platforms for local businesses and LGUs, and offline-first applications.
            </p>
          </div>

          <div className="filter-bar" role="tablist" aria-label="Filter projects">
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'all'}
              className={`filter-tab${filter === 'all' ? ' active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All <span className="filter-count">{projects.length}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'civic'}
              className={`filter-tab${filter === 'civic' ? ' active' : ''}`}
              onClick={() => setFilter('civic')}
            >
              Systems &amp; IoT <span className="filter-count">{civicCount}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'web'}
              className={`filter-tab${filter === 'web' ? ' active' : ''}`}
              onClick={() => setFilter('web')}
            >
              Web &amp; Mobile <span className="filter-count">{webCount}</span>
            </button>
          </div>
        </div>

        {featuredProject && featuredProject.gallery && (
          <article className="flagship-card">
            <div className="flagship-media">
              <div className="flagship-3d-wrap">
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

              <div className="flagship-thumbs" aria-label="Capstone hardware prototype gallery">
                {featuredProject.gallery.map((media, idx) => (
                  <button
                    key={media.src}
                    type="button"
                    className={`prototype-thumb-btn${media.fit === 'contain' ? ' is-diagram' : ''}`}
                    onClick={(e) => onInspectProject(featuredProject, idx, e.currentTarget)}
                    aria-label={`Inspect ${media.caption}`}
                  >
                    <img src={media.src} alt={media.alt} loading="lazy" />
                    <span>{media.label ?? `View ${idx + 1}`}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flagship-body">
              <div className="project-meta-row">
                <span className={`status-indicator is-${featuredProject.availability}`}>
                  <span className="status-dot" aria-hidden="true" />
                  {featuredProject.availabilityLabel}
                </span>
                <span className="project-category">{featuredProject.statusLabel}</span>
              </div>

              <h3 className="display h-md">{featuredProject.title}</h3>

              {featuredProject.roleLabel && (
                <p className="project-role">{featuredProject.roleLabel}</p>
              )}

              <p className="work-desc">{featuredProject.summary ?? featuredProject.description}</p>

              {featuredProject.highlights && featuredProject.highlights.length > 0 && (
                <ul className="project-highlights">
                  {featuredProject.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}

              <div className="tag-row">
                {featuredProject.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="project-footer">
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => onOpenKioskSchematic('3d')}
                >
                  Inspect 3D &amp; wiring
                </button>

                <button
                  type="button"
                  className="btn-secondary"
                  onClick={(e) => onInspectProject(featuredProject, 0, e.currentTarget)}
                >
                  Read case study
                </button>

                {featuredProject.repoUrl && (
                  <a
                    href={featuredProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost"
                  >
                    GitHub
                    <ArrowUpRightIcon />
                  </a>
                )}
              </div>
            </div>
          </article>
        )}

        {gridProjects.length > 0 && (
          <div className="projects-grid">
            {gridProjects.map((project) => (
              <article key={project.id} className="project-card">
                {project.image && (
                  <button
                    type="button"
                    className="project-media-btn"
                    onClick={(e) => onInspectProject(project, 0, e.currentTarget)}
                    aria-label={`Open case study for ${project.title}`}
                  >
                    <div className="project-media-frame">
                      <img src={project.image} alt={project.alt} loading="lazy" />
                    </div>
                  </button>
                )}

                <div className="project-card-body">
                  <div className="project-meta-row">
                    <span className={`status-indicator is-${project.availability}`}>
                      <span className="status-dot" aria-hidden="true" />
                      {project.availabilityLabel}
                    </span>
                    <span className="project-category">{project.categoryLabel}</span>
                  </div>

                  <h3 className="display h-md">{project.title}</h3>

                  {project.roleLabel && <p className="project-role">{project.roleLabel}</p>}

                  <p className="work-desc" style={{ marginTop: project.roleLabel ? '0' : '10px' }}>
                    {project.summary ?? project.description}
                  </p>

                  <div className="tag-row">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 4 && (
                      <span className="tag">+{project.tags.length - 4}</span>
                    )}
                  </div>

                  <div className="project-footer">
                    <button
                      type="button"
                      className="work-action-btn"
                      onClick={(e) => onInspectProject(project, 0, e.currentTarget)}
                    >
                      Read case study
                    </button>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-link"
                      >
                        Live site
                        <ArrowUpRightIcon />
                      </a>
                    )}

                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-link"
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
