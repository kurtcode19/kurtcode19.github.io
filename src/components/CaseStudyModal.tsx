import { useEffect, useRef } from 'react'
import type { ProjectItem } from '../data/projects'

interface CaseStudyModalProps {
  project: ProjectItem
  mediaIndex: number
  onChangeMediaIndex: (index: number) => void
  onClose: () => void
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  )
}

function ChevronLeftIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m15 18-6-6 6-6" />
    </svg>
  )
}

function ChevronRightIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m9 18 6-6-6-6" />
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

export default function CaseStudyModal({
  project,
  mediaIndex,
  onChangeMediaIndex,
  onClose,
}: CaseStudyModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null)

  const mediaList =
    project.gallery ??
    (project.image
      ? [{ src: project.image, alt: project.alt, caption: project.title }]
      : [])

  const safeIndex = mediaList.length > 0 ? Math.min(mediaIndex, mediaList.length - 1) : 0
  const activeMedia = mediaList[safeIndex] ?? null

  useEffect(() => {
    document.body.classList.add('modal-open')
    closeRef.current?.focus()

    const total = mediaList.length
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      } else if (total > 1 && e.key === 'ArrowLeft') {
        onChangeMediaIndex((safeIndex - 1 + total) % total)
      } else if (total > 1 && e.key === 'ArrowRight') {
        onChangeMediaIndex((safeIndex + 1) % total)
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.classList.remove('modal-open')
    }
  }, [mediaList.length, onChangeMediaIndex, onClose, safeIndex])

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="modal-dialog">
        <div className="modal-head">
          <div>
            <h3 id="case-study-title" className="display h-md">
              {project.title}
            </h3>
            {project.roleLabel && <p className="project-role" style={{ marginBottom: '4px' }}>{project.roleLabel}</p>}
            <div className="modal-meta-row">
              <span className={`status-indicator is-${project.availability}`}>
                <span className="status-dot" aria-hidden="true" />
                {project.availabilityLabel}
              </span>
              <span className="project-category">{project.categoryLabel}</span>
              <span className="project-category">{project.statusLabel}</span>
            </div>
          </div>

          <button
            ref={closeRef}
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close case study"
          >
            <CloseIcon />
          </button>
        </div>

        {activeMedia && (
          <div className="modal-media-stage">
            <img src={activeMedia.src} alt={activeMedia.alt} />
          </div>
        )}

        {activeMedia && mediaList.length > 1 && (
          <div className="modal-gallery-bar">
            <p className="modal-caption">{activeMedia.caption}</p>
            <div className="modal-nav-pair">
              <span className="mono-meta" style={{ marginRight: '4px' }}>
                {safeIndex + 1} / {mediaList.length}
              </span>
              <button
                type="button"
                className="work-action-btn"
                onClick={() => onChangeMediaIndex((safeIndex - 1 + mediaList.length) % mediaList.length)}
              >
                <ChevronLeftIcon />
                Previous
              </button>
              <button
                type="button"
                className="work-action-btn"
                onClick={() => onChangeMediaIndex((safeIndex + 1) % mediaList.length)}
              >
                Next
                <ChevronRightIcon />
              </button>
            </div>
          </div>
        )}

        {mediaList.length > 1 && (
          <div className="modal-thumb-strip" role="tablist" aria-label="Select project screenshot">
            {mediaList.map((item, i) => (
              <button
                key={item.src}
                type="button"
                role="tab"
                aria-selected={i === safeIndex}
                className={`modal-thumb${i === safeIndex ? ' active' : ''}`}
                onClick={() => onChangeMediaIndex(i)}
              >
                <img src={item.src} alt={item.alt} />
              </button>
            ))}
          </div>
        )}

        <div className="case-study-sections">
          <div>
            <h4 className="case-study-heading">Overview and context</h4>
            <p className="work-desc" style={{ marginBottom: 0 }}>
              {project.description}
            </p>
          </div>

          {project.engineeringNote && (
            <div className="case-study-decision">
              <h4 className="case-study-heading">Key engineering and UX decision</h4>
              <p>{project.engineeringNote}</p>
            </div>
          )}

          {project.highlights && project.highlights.length > 0 && (
            <div>
              <h4 className="case-study-heading">Core capabilities</h4>
              <ul className="project-highlights" style={{ marginBottom: 0 }}>
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h4 className="case-study-heading">Technology stack</h4>
            <div className="tag-row">
              {project.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {(project.liveUrl || project.repoUrl) && (
            <div className="case-study-actions">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Visit live site
                  <ArrowUpRightIcon />
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  View source on GitHub
                  <ArrowUpRightIcon />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
