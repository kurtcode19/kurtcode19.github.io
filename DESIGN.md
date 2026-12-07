# Design System — KM.dev Technical Studio

<!-- impeccable:design-schema 1 -->

## Visual World

Minimal, developer-focused portfolio pairing a deep charcoal-navy ground (`#0b0f17`) with elevated dark slate surfaces (`#111827`) and crisp cyan-to-cobalt technical accents (`#38bdf8` / `#0ea5e9 → #2563eb`), plus a clean cool-slate daylight mode (`#f5f8fc`).

## Color Tokens (`src/index.css`)

| Role | Deep Charcoal-Navy (Default) | Cool Slate Light | Usage |
|------|------------------------------|------------------|-------|
| `--ground` | `#0b0f17` | `#f5f8fc` | Primary page canvas |
| `--surface` | `#111827` | `#ffffff` | Project cards, qualification & competition cards, modals |
| `--surface-subtle` | `#0e1420` | `#edf2f8` | Alternate section wash, media frames, tags |
| `--ink` | `#f1f5f9` | `#0f172a` | Primary headings & emphasized copy |
| `--ink-secondary` | `#cbd5e1` | `#334155` | Body copy & descriptions |
| `--ink-muted` | `#94a3b8` | `#52637a` | Metadata, dates, secondary labels |
| `--accent` | `#38bdf8` | `#0284c7` | Active indicators, highlights, metrics, links |
| `--accent-grad` | `135deg #0ea5e9 → #2563eb` | `135deg #0284c7 → #1d4ed8` | Primary CTAs, active filter tabs, `KM.dev` brand mark |

## Typography & Motion

- **Display:** `Bricolage Grotesque` (600, 700), tight tracking (`-0.028em` to `-0.034em`).
- **Body:** `Figtree` (400–700), `16px` base, `1.66`–`1.74` line height, left-aligned for clean scannability.
- **Mono:** `JetBrains Mono` for `KM.dev` monogram, dates, tabular metrics (`tabular-nums`), and technical tags.
- **Motion:** Staggered GSAP `expo.out` entrance on Hero and one-time scroll reveals (`useScrollReveal.ts`), subtle hover transitions, and full `prefers-reduced-motion` support.
