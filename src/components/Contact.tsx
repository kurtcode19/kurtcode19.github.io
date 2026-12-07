import { useState } from 'react'
import { profile } from '../data/profile'
import { useScrollReveal } from '../hooks/useScrollReveal'

function ArrowUpRightIcon() {
  return (
    <svg className="channel-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  )
}

function CopyIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

function DownloadIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3v12m0 0-4-4m4 4 4-4M4 19h16" />
    </svg>
  )
}

function MailChannelIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  )
}

function GitHubChannelIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.59 2 12.253c0 4.53 2.865 8.374 6.839 9.73.5.095.682-.222.682-.493 0-.243-.009-.887-.014-1.741-2.782.62-3.369-1.375-3.369-1.375-.454-1.185-1.11-1.5-1.11-1.5-.908-.637.069-.624.069-.624 1.003.072 1.53 1.057 1.53 1.057.892 1.568 2.341 1.115 2.91.853.092-.664.35-1.115.636-1.372-2.22-.259-4.555-1.139-4.555-5.07 0-1.12.39-2.036 1.029-2.754-.103-.259-.446-1.304.098-2.717 0 0 .84-.276 2.75 1.052A9.35 9.35 0 0 1 12 6.844c.85.004 1.705.118 2.504.346 1.909-1.328 2.747-1.052 2.747-1.052.546 1.413.203 2.458.1 2.717.64.718 1.028 1.634 1.028 2.754 0 3.941-2.339 4.808-4.566 5.062.359.318.678.944.678 1.902 0 1.373-.012 2.48-.012 2.817 0 .274.18.594.688.492C19.138 20.623 22 16.78 22 12.253 22 6.59 17.523 2 12 2Z" />
    </svg>
  )
}

function LinkedInChannelIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  )
}

function FacebookChannelIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
    </svg>
  )
}

export default function Contact() {
  const sectionRef = useScrollReveal('[data-rv]', { y: 20, stagger: 0.08 })
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      /* clipboard permission unavailable */
    }
  }

  return (
    <section ref={sectionRef} id="contact" className="sec">
      <div className="container">
        <div className="contact-panel" data-rv>
          <div>
            <h2 className="display h-sec">Let&apos;s Build Something</h2>
            <p className="contact-lead">
              I&apos;m currently pursuing my BSIT degree and looking for opportunities to grow as a developer through professional experience and collaboration. Whether it&apos;s web development, application development, database systems, or IoT technology, I&apos;m always interested in learning, building, and contributing to meaningful projects. Feel free to reach out for opportunities, collaborations, or technical discussions.
            </p>

            <div className="contact-actions">
              <a href={`mailto:${profile.email}`} className="btn-primary">
                Send an Email
              </a>
              <button type="button" className="btn-secondary" onClick={handleCopy}>
                {copied ? <CheckIcon /> : <CopyIcon />}
                <span>{copied ? 'Email Copied' : 'Copy Email'}</span>
              </button>
              {profile.resumeUrl ? (
                <a href={profile.resumeUrl} download className="btn-secondary">
                  <DownloadIcon />
                  <span>Download Resume / CV</span>
                </a>
              ) : (
                <a
                  href={`mailto:${profile.email}?subject=Resume%20%2F%20CV%20Request%20-%20Kurt%20Lynand%20M.%20Mier`}
                  className="btn-secondary"
                >
                  <DownloadIcon />
                  <span>Request Resume / CV</span>
                </a>
              )}
              <span className="sr-only" aria-live="polite">
                {copied ? 'Email address copied to clipboard.' : ''}
              </span>
            </div>
          </div>

          <div className="channel-list">
            <a href={`mailto:${profile.email}`} className="channel-row">
              <span className="channel-left">
                <span className="channel-icon" aria-hidden="true">
                  <MailChannelIcon />
                </span>
                <span>
                  Email
                  <span className="channel-sub">{profile.email}</span>
                </span>
              </span>
              <ArrowUpRightIcon />
            </a>

            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="channel-row"
            >
              <span className="channel-left">
                <span className="channel-icon" aria-hidden="true">
                  <GitHubChannelIcon />
                </span>
                <span>
                  GitHub
                  <span className="channel-sub">{profile.githubLabel}</span>
                </span>
              </span>
              <ArrowUpRightIcon />
            </a>

            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="channel-row"
            >
              <span className="channel-left">
                <span className="channel-icon" aria-hidden="true">
                  <LinkedInChannelIcon />
                </span>
                <span>
                  LinkedIn
                  <span className="channel-sub">{profile.linkedinLabel}</span>
                </span>
              </span>
              <ArrowUpRightIcon />
            </a>

            <a
              href={profile.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="channel-row"
            >
              <span className="channel-left">
                <span className="channel-icon" aria-hidden="true">
                  <FacebookChannelIcon />
                </span>
                <span>
                  Facebook
                  <span className="channel-sub">{profile.facebookLabel}</span>
                </span>
              </span>
              <ArrowUpRightIcon />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
