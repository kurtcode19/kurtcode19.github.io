# Design System — KM.dev Editorial Swiss Studio

## Visual Direction

Calm, editorial UI/UX designer-developer portfolio pairing an **Architectural Stone** light default (`#F7F7F5`) and crisp paper frames (`#FFFFFF`) with a single disciplined **Studio Cobalt** accent (`#1E4ED8`), alongside a balanced **Studio Graphite** dark mode (`#0F1114`). Restraint, hairline grids, and typographic clarity frame the portfolio's single bold centerpiece: the interactive 3D Smart Barangay Health Monitoring Kiosk.

## Color Tokens (`src/index.css`)

| Token | Architectural Stone (Light Default) | Studio Graphite (Dark) | Role |
|---|---|---|---|
| `--bg-canvas` | `#F7F7F5` | `#0F1114` | Primary page canvas |
| `--bg-surface` | `#FFFFFF` | `#16191E` | Project cards, flagship showcase, modals |
| `--bg-subtle` | `#EFEFED` | `#1D2128` | Media frames, tags, callout wells |
| `--ink-primary` | `#121316` | `#F2F4F7` | Primary headings & emphasized copy |
| `--ink-secondary` | `#4A505A` | `#B4BCC8` | Body prose & descriptions |
| `--ink-muted` | `#59606D` | `#8C95A4` | Dates, categories, secondary metadata |
| `--line` | `rgba(18, 19, 22, 0.10)` | `rgba(242, 244, 247, 0.10)` | Hairline borders & ledger rules |
| `--line-strong` | `rgba(18, 19, 22, 0.18)` | `rgba(242, 244, 247, 0.18)` | Control & card outlines |
| `--accent` | `#1E4ED8` | `#6B96FF` | Primary actions, active underline, focus rings |
| `--live` | `#15803D` | `#34D399` | Live availability & deployed status dots |

## Typography, Radii & Motion

- **Display & Body:** `Instrument Sans` (`400, 500, 600, 700`), `16px` base, `1.65` line height, tight display tracking (`-0.024em` to `-0.032em`), sentence case across all UI labels.
- **Technical Mono:** `IBM Plex Mono` (`400, 500`) reserved strictly for tabular dates, counts, and Raspberry Pi GPIO hardware pin specs.
- **Border Radius Scale:** `--radius-sm: 6px`, `--radius-md: 10px`, `--radius-lg: 14px`.
- **Motion:** Native smooth scrolling, one calm mount settle on the Hero, purposeful user-triggered transitions only, and full `prefers-reduced-motion` support.
