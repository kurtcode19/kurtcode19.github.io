import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'

type Theme = 'dark' | 'light'

interface ThemeContextValue {
  theme: Theme
  toggleTheme: () => void
}

const STORAGE_KEY = 'km-portfolio-theme'

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'dark',
  toggleTheme: () => {},
})

function readStoredTheme(): Theme {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'light' ? 'light' : 'dark'
  } catch {
    return 'dark'
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(readStoredTheme)
  const [glitching, setGlitching] = useState(false)
  const swapTimerRef = useRef<number | null>(null)
  const endTimerRef = useRef<number | null>(null)

  useEffect(() => {
    const isDark = theme === 'dark'
    document.documentElement.classList.toggle('dark', isDark)
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) {
      meta.setAttribute('content', isDark ? '#070b12' : '#f6f8fb')
    }
    try {
      localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      /* storage unavailable — theme still applies for this session */
    }
  }, [theme])

  useEffect(() => {
    document.documentElement.classList.toggle('theme-glitching', glitching)
    return () => {
      document.documentElement.classList.remove('theme-glitching')
    }
  }, [glitching])

  useEffect(() => {
    return () => {
      if (swapTimerRef.current) window.clearTimeout(swapTimerRef.current)
      if (endTimerRef.current) window.clearTimeout(endTimerRef.current)
    }
  }, [])

  const toggleTheme = useCallback(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
      return
    }

    if (swapTimerRef.current) window.clearTimeout(swapTimerRef.current)
    if (endTimerRef.current) window.clearTimeout(endTimerRef.current)

    setGlitching(true)

    swapTimerRef.current = window.setTimeout(() => {
      setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
    }, 110)

    endTimerRef.current = window.setTimeout(() => {
      setGlitching(false)
    }, 360)
  }, [])

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
      {glitching && (
        <div className="theme-glitch-overlay" aria-hidden="true">
          <div className="theme-glitch-scanlines" />
          <div className="theme-glitch-slice slice-1" />
          <div className="theme-glitch-slice slice-2" />
          <div className="theme-glitch-slice slice-3" />
        </div>
      )}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  return useContext(ThemeContext)
}
