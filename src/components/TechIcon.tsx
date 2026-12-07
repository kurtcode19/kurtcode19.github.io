import {
  siArduino,
  siBootstrap,
  siCapacitor,
  siChartdotjs,
  siClaude,
  siCodeigniter,
  siCss,
  siDart,
  siDeepseek,
  siEspressif,
  siExpress,
  siFirebase,
  siFlutter,
  siGithub,
  siGooglegemini,
  siHtml5,
  siJavascript,
  siJsonwebtokens,
  siLeaflet,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siOllama,
  siOpencv,
  siPhp,
  siPwa,
  siPython,
  siRaspberrypi,
  siReact,
  siSqlite,
  siTailwindcss,
  siTurso,
  siTypescript,
  siXampp,
  type SimpleIcon,
} from 'simple-icons'

interface IconSpec {
  icon: SimpleIcon
  /** Use currentColor for near-black logos so they stay legible in both light and dark modes */
  monochrome?: boolean
  colorOverride?: string
}

const BRAND_ICONS: Record<string, IconSpec> = {
  React: { icon: siReact },
  TypeScript: { icon: siTypescript },
  'Next.js': { icon: siNextdotjs, monochrome: true },
  'Tailwind CSS': { icon: siTailwindcss },
  JavaScript: { icon: siJavascript },
  'Bootstrap 5': { icon: siBootstrap },
  HTML: { icon: siHtml5 },
  CSS: { icon: siCss },
  Leaflet: { icon: siLeaflet },
  'Chart.js': { icon: siChartdotjs },
  Flutter: { icon: siFlutter, colorOverride: '#38bdf8' },
  Dart: { icon: siDart, colorOverride: '#29b6f6' },
  Capacitor: { icon: siCapacitor },
  PWA: { icon: siPwa, colorOverride: '#7c3aed' },
  PHP: { icon: siPhp },
  'CodeIgniter 4': { icon: siCodeigniter },
  'Node.js': { icon: siNodedotjs },
  Express: { icon: siExpress, monochrome: true },
  MySQL: { icon: siMysql },
  SQLite: { icon: siSqlite, colorOverride: '#38bdf8' },
  'Turso (libSQL)': { icon: siTurso },
  'Firebase / Firestore': { icon: siFirebase },
  'JWT Auth': { icon: siJsonwebtokens, colorOverride: '#ec4899' },
  'Raspberry Pi': { icon: siRaspberrypi, colorOverride: '#e11d48' },
  ESP32: { icon: siEspressif, colorOverride: '#ef4444' },
  Arduino: { icon: siArduino },
  Python: { icon: siPython },
  OpenCV: { icon: siOpencv },
  Gemini: { icon: siGooglegemini },
  'Gemini Vision': { icon: siGooglegemini },
  Ollama: { icon: siOllama, monochrome: true },
  Claude: { icon: siClaude },
  DeepSeek: { icon: siDeepseek },
  GitHub: { icon: siGithub, monochrome: true },
  XAMPP: { icon: siXampp },
}

export default function TechIcon({ name, size = 15 }: { name: string; size?: number }) {
  const entry = BRAND_ICONS[name]

  if (entry) {
    const fill = entry.monochrome ? 'currentColor' : entry.colorOverride ?? `#${entry.icon.hex}`
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill={fill}
        aria-hidden="true"
        className="tech-brand-svg"
      >
        <path d={entry.icon.path} />
      </svg>
    )
  }

  // Crisp custom icons for technologies not in simple-icons
  switch (name) {
    case 'VS Code':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="#007ACC" aria-hidden="true" className="tech-brand-svg">
          <path d="M17.5 2L7.7 11.2 3.8 8.3 2 9.4v5.2l1.8 1.1 3.9-2.9L17.5 22l4.5-2.1V4.1L17.5 2zm0 4.4v11.2L10.9 12l6.6-5.6z" />
        </svg>
      )
    case 'Recharts':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="tech-brand-svg">
          <path d="M3 20h18M6 16v-5M11 16V7M16 16v-8M21 16v-3" />
        </svg>
      )
    case 'Provider':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="tech-brand-svg">
          <circle cx="12" cy="5" r="2.5" />
          <circle cx="6" cy="18" r="2.5" />
          <circle cx="18" cy="18" r="2.5" />
          <path d="M10.8 7.2 7.2 15.8M13.2 7.2l3.6 8.6" />
        </svg>
      )
    case 'Sensor Integration':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="tech-brand-svg">
          <circle cx="12" cy="12" r="2.5" />
          <path d="M7.5 7.5a6.5 6.5 0 0 0 0 9M16.5 7.5a6.5 6.5 0 0 1 0 9M4.5 4.5a10.5 10.5 0 0 0 0 15M19.5 4.5a10.5 10.5 0 0 1 0 15" />
        </svg>
      )
    case 'OCR':
    case 'Tesseract.js':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="tech-brand-svg">
          <path d="M4 7V5a1 1 0 0 1 1-1h2M17 4h2a1 1 0 0 1 1 1v2M20 17v2a1 1 0 0 1-1 1h-2M7 20H5a1 1 0 0 1-1-1v-2" />
          <path d="M8 9h8M8 12h6M8 15h4" />
        </svg>
      )
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="tech-brand-svg">
          <path d="M12 3l2.2 6.2L20 12l-5.8 2.8L12 21l-2.2-6.2L4 12l5.8-2.8Z" />
        </svg>
      )
  }
}
