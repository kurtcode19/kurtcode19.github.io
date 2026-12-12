export function scrollToSection(el: HTMLElement | null) {
  if (!el) return
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' })
}

type ActiveListener = (index: number) => void

let sections: HTMLElement[] = []
let activeIndex = 0
let rafId = 0
let listening = false
const listeners = new Set<ActiveListener>()

function measureActive(): number {
  const offset = Math.min(window.innerHeight * 0.34, 280)
  let current = 0
  for (let i = 0; i < sections.length; i++) {
    const rect = sections[i].getBoundingClientRect()
    if (rect.top <= offset) {
      current = i
    }
  }
  return current
}

function flush() {
  rafId = 0
  const next = measureActive()
  if (next !== activeIndex) {
    activeIndex = next
    listeners.forEach((cb) => cb(activeIndex))
  }
}

function onScroll() {
  if (!rafId) rafId = requestAnimationFrame(flush)
}

export function startActiveSectionTracking(ids: string[]) {
  sections = ids
    .map((id) => document.getElementById(id))
    .filter((el): el is HTMLElement => el instanceof HTMLElement)

  if (!listening) {
    window.addEventListener('scroll', onScroll, { passive: true })
    listening = true
  }

  if (rafId) {
    cancelAnimationFrame(rafId)
    rafId = 0
  }
  activeIndex = measureActive()
  listeners.forEach((cb) => cb(activeIndex))
}

export function subscribeActiveSection(cb: ActiveListener): () => void {
  listeners.add(cb)
  cb(activeIndex)
  return () => {
    listeners.delete(cb)
  }
}
