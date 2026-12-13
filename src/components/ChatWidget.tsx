import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/profile'
import { generateKurtReply, type ChatAction } from '../lib/kurtChatEngine'
import { useTheme } from '../theme'

interface Message {
  id: number
  sender: 'kurt' | 'user'
  text: string
  actions?: ChatAction[]
}

interface ChatWidgetProps {
  onNavigateSection: (id: string) => void
  onNavigateAchievements: () => void
  onOpenKioskModal: (mode: '3d' | 'schematic') => void
}

const STARTER_PROMPTS = [
  'Tell me about your capstone',
  "What's your role at Internix?",
  'Are you open for OJT?',
  'Hack4Gov & awards',
]

function ChatBubbleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  )
}

function SendIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m22 2-7 20-4-9-9-4Z" />
      <path d="M22 2 11 13" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  )
}

export default function ChatWidget({
  onNavigateSection,
  onNavigateAchievements,
  onOpenKioskModal,
}: ChatWidgetProps) {
  const { theme } = useTheme()
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      sender: 'kurt',
      text: "Hey! I'm Kurt. Feel free to ask about my projects, the Smart Health Kiosk capstone, Internix IT Solutions, or OJT availability.",
    },
  ])

  const endRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const replyTimerRef = useRef<number | null>(null)
  const nextIdRef = useRef(2)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing, open])

  useEffect(() => {
    if (!open) return
    inputRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    return () => {
      if (replyTimerRef.current) window.clearTimeout(replyTimerRef.current)
    }
  }, [])

  const sendMessage = (textToSend: string) => {
    const trimmed = textToSend.trim()
    if (!trimmed || typing) return

    const userMsgId = nextIdRef.current++
    setMessages((prev) => [...prev, { id: userMsgId, sender: 'user', text: trimmed }])
    setInput('')
    setTyping(true)

    const delay = 380 + Math.min(280, trimmed.length * 4)
    replyTimerRef.current = window.setTimeout(() => {
      const reply = generateKurtReply(trimmed, userMsgId)
      setMessages((prev) => [
        ...prev,
        {
          id: nextIdRef.current++,
          sender: 'kurt',
          text: reply.text,
          actions: reply.actions,
        },
      ])
      setTyping(false)
    }, delay)
  }

  const handleAction = (action: ChatAction) => {
    if (action.type === 'section' && action.target) {
      setOpen(false)
      onNavigateSection(action.target)
    } else if (action.type === 'achievements') {
      setOpen(false)
      onNavigateAchievements()
    } else if (action.type === 'kiosk3d') {
      setOpen(false)
      onOpenKioskModal('3d')
    } else if (action.type === 'schematic') {
      setOpen(false)
      onOpenKioskModal('schematic')
    } else if (action.type === 'email') {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const avatarSrc = theme === 'dark' ? profile.portrait : profile.avatar

  return (
    <div className="chat-root">
      {open && (
        <section
          className="chat-window"
          role="dialog"
          aria-label="Chat with Kurt"
        >
          <header className="chat-header">
            <div className="chat-header-id">
              <img src={avatarSrc} alt="Kurt Lynand M. Mier" className="chat-avatar" />
              <div>
                <strong>Kurt Mier</strong>
                <span className="chat-sub">Portfolio Assistant · Instant answers</span>
              </div>
            </div>
            <button
              type="button"
              className="chat-close-btn"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
            >
              <CloseIcon />
            </button>
          </header>

          <div className="chat-messages">
            {messages.map((msg) => (
              <div key={msg.id} className={`chat-msg is-${msg.sender}`}>
                <div className="chat-bubble">{msg.text}</div>
                {msg.actions && msg.actions.length > 0 && (
                  <div className="chat-action-row">
                    {msg.actions.map((act) => (
                      <button
                        key={act.label}
                        type="button"
                        className="chat-action-chip"
                        onClick={() => handleAction(act)}
                      >
                        {act.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {typing && (
              <div className="chat-msg is-kurt" aria-live="polite">
                <div className="chat-bubble chat-typing" aria-label="Kurt is typing">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            )}

            {messages.length === 1 && !typing && (
              <div className="chat-starters">
                {STARTER_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    className="chat-starter-chip"
                    onClick={() => sendMessage(prompt)}
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            <div ref={endRef} />
          </div>

          <form
            className="chat-form"
            onSubmit={(e) => {
              e.preventDefault()
              sendMessage(input)
            }}
          >
            <input
              ref={inputRef}
              type="text"
              className="chat-input"
              placeholder="Ask about projects, stack, OJT..."
              value={input}
              maxLength={320}
              onChange={(e) => setInput(e.target.value)}
              aria-label="Type your message"
            />
            <button
              type="submit"
              className="chat-send-btn"
              disabled={!input.trim() || typing}
              aria-label="Send message"
            >
              <SendIcon />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        className={`chat-launcher${open ? ' is-open' : ''}`}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? 'Close chat' : 'Open chat with Kurt'}
      >
        {open ? (
          <CloseIcon />
        ) : (
          <>
            <ChatBubbleIcon />
            <span className="chat-launcher-label">Ask Kurt</span>
          </>
        )}
      </button>
    </div>
  )
}
