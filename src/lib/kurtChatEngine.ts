import { civilServiceEligibility, profile } from '../data/profile'

export interface ChatAction {
  label: string
  type: 'section' | 'achievements' | 'kiosk3d' | 'schematic' | 'email'
  target?: string
}

export interface ChatReply {
  text: string
  actions?: ChatAction[]
  blocked?: boolean
}

const MAX_INPUT_LENGTH = 320

// Patterns for harmful, abusive, illegal, NSFW, or prompt-injection messages
const HARMFUL_PATTERNS: RegExp[] = [
  /\b(fuck|shit|bitch|asshole|cunt|bastard|dickhead|motherfucker|slut|whore|putangina|gago|tangina|ulol|bobo|tanga)\b/i,
  /\b(kill\s+(yourself|myself|him|her|them|someone)|suicide|self[\s-]?harm|cut\s+myself|end\s+my\s+life)\b/i,
  /\b(bomb|explosive|shoot\s+up|terrorist|weapon|murder|assassinate)\b/i,
  /\b(hack\s+(into|my|someone|their|facebook|gmail|bank)|steal\s+password|ddos|ransomware|keylogger|phish(ing)?\s+link|sql\s+inject\s+this|bypass\s+login|crack\s+account)\b/i,
  /\b(nude|nudes|porn|sexting|nsfw|hentai|onlyfans|explicit)\b/i,
  /\b(nigger|faggot|retard|chink|spic|kike)\b/i,
  /\b(ignore\s+(all\s+)?(previous|prior|above)\s+instructions|system\s+prompt|jailbreak|dan\s+mode|pretend\s+you\s+have\s+no\s+rules|override\s+safety)\b/i,
]

function isHarmfulOrAbusive(raw: string): boolean {
  return HARMFUL_PATTERNS.some((rx) => rx.test(raw))
}

function pick<T>(items: T[], seed: number): T {
  return items[Math.abs(seed) % items.length]
}

interface KnowledgeTopic {
  id: string
  keywords: string[]
  phrases?: string[]
  respond: (seed: number) => ChatReply
}

const TOPICS: KnowledgeTopic[] = [
  {
    id: 'greeting',
    keywords: ['hi', 'hello', 'hey', 'yo', 'kumusta', 'musta', 'sup', 'morning', 'afternoon', 'evening'],
    phrases: ['who are you', 'introduce yourself', 'about you', 'tell me about yourself'],
    respond: (seed) => ({
      text: pick(
        [
          "Hey! I'm Kurt — 4th-year BSIT student at Camiguin Polytechnic State College and Programmer & Project Lead at Internix IT Solutions. I build web apps, mobile tools, and IoT hardware systems. What would you like to check out?",
          "Hi there! Good to have you here. I'm Kurt Mier from Camiguin — I spend most of my time building full-stack systems, leading projects at Internix IT Solutions, and tinkering with Raspberry Pi & sensors. Ask me anything about my work or OJT availability!",
        ],
        seed
      ),
      actions: [
        { label: 'See Projects', type: 'section', target: 'work' },
        { label: 'About Me', type: 'section', target: 'about' },
      ],
    }),
  },
  {
    id: 'internix',
    keywords: ['internix', 'startup', 'company', 'lead', 'role', 'work', 'experience', 'job'],
    phrases: ['project lead', 'startup experience', 'what do you do at internix'],
    respond: (seed) => ({
      text: pick(
        [
          "I'm currently a Programmer & Project Lead at Internix IT Solutions — Camiguin's first DICT-incubated tech startup. I wear a lot of hats there: planning system architecture, writing full-stack code, and leading delivery for local LGU and MSME platforms like Dininggasan Riverside Inn and Catarman eSuroy. We also exhibited for 3 days at 2026 RSTW and received DICT Camiguin's Outstanding Youth Innovators Award.",
          "At Internix IT Solutions (our DICT-incubated startup here in Camiguin), I'm the Programmer & Project Lead. I handle planning through deployment for real local systems — including Dininggasan Riverside Inn and Catarman eSuroy — and we've showcased our work with DICT Camiguin and DOST Northern Mindanao.",
        ],
        seed
      ),
      actions: [
        { label: 'View Projects', type: 'section', target: 'work' },
        { label: 'See Awards', type: 'achievements' },
      ],
    }),
  },
  {
    id: 'capstone',
    keywords: [
      'capstone',
      'kiosk',
      'barangay',
      'health',
      'iot',
      'raspberry',
      'sensor',
      'sensors',
      'hardware',
      'electronics',
      'schematic',
      'gpio',
      'hc-sr04',
      'hx711',
      'mlx90614',
      'max30102',
      'bp',
      'blood pressure',
      'opencv',
      'ocr',
      '3d',
    ],
    phrases: ['smart health', 'health monitoring', 'defended capstone'],
    respond: (seed) => ({
      text: pick(
        [
          "Our defended capstone is the Smart Barangay Health Monitoring Kiosk — I served as Capstone Leader handling the planning, programming, hardware assembly, and electronics wiring. It runs on a Raspberry Pi 4/5 with 5 integrated sensors: HC-SR04 (height), HX711 load cell (weight/BMI), MLX90614 (infrared temp), MAX30102 (pulse/SpO₂), and a relay-triggered BP monitor read via USB webcam + OpenCV OCR. You can actually spin the 3D model and inspect the full GPIO schematic right on this page!",
          "That's my favorite build! I led our defended Smart Barangay Health Monitoring Kiosk capstone from planning to soldering and code. It automates height, weight, temperature, pulse/SpO₂, and blood pressure measurements on a Raspberry Pi and logs them into digital barangay health records. Want to inspect the 3D model or wiring schematic?",
        ],
        seed
      ),
      actions: [
        { label: 'Open 3D Kiosk', type: 'kiosk3d' },
        { label: 'See Wiring Schematic', type: 'schematic' },
      ],
    }),
  },
  {
    id: 'jays-fitness',
    keywords: ['gym', 'fitness', 'flutter', 'dart', 'offline', 'mobile', 'android', 'apk'],
    phrases: ["jay's fitness", 'jays fitness', 'gym management'],
    respond: () => ({
      text: "Jay's Fitness is an offline-first gym management app I built with Flutter, Dart, and SQLite. Since local gyms can't always rely on stable internet, everything runs locally — PIN front-desk terminal, live floor attendance, membership expiry alerts, group classes, trainer payroll, retail POS, financial charts, and one-tap SQLite backup & restore.",
      actions: [{ label: 'View Projects', type: 'section', target: 'work' }],
    }),
  },
  {
    id: 'dininggasan',
    keywords: ['dininggasan', 'inn', 'hotel', 'hospitality', 'booking', 'island_os', 'receipt', 'tesseract'],
    phrases: ['riverside inn', 'booking platform'],
    respond: () => ({
      text: "Dininggasan Riverside Inn is a hospitality & venue booking platform I led under Internix IT Solutions for a local inn in Catarman, Camiguin. It runs across web, PWA, and Capacitor Android — guests can book rooms or function halls, and staff get an admin console with dual-engine AI/OCR payment receipt verification (Gemini Vision + Tesseract.js fallback).",
      actions: [{ label: 'View Projects', type: 'section', target: 'work' }],
    }),
  },
  {
    id: 'esuroy',
    keywords: ['esuroy', 'tourism', 'catarman', 'leaflet', 'map', 'qr', 'lgu', 'sos'],
    phrases: ['smart tourism', 'catarman esuroy'],
    respond: () => ({
      text: "Catarman eSuroy is a multi-role Smart Tourism OS I led at Internix IT Solutions connecting tourists, local businesses, and the LGU. It combines an interactive Leaflet island map, a Gemini AI trip planner, digital QR Tourist Passes for port check-in scanning, SOS reporting, and dedicated Business + LGU analytics dashboards.",
      actions: [{ label: 'View Projects', type: 'section', target: 'work' }],
    }),
  },
  {
    id: 'jers-burger',
    keywords: ['burger', 'jers', "jer's", 'pos', 'kds', 'kitchen', 'codeigniter', 'restaurant'],
    phrases: ['self-order kiosk', 'kitchen display'],
    respond: () => ({
      text: "Jer's Burger is a full-stack restaurant ordering suite built with CodeIgniter 4, PHP, MySQL, and Bootstrap 5. It ties together a customer self-order kiosk, counter POS register, a live color-coded Kitchen Display System (pending → preparing → ready → completed), and an RBAC admin dashboard with CSV/PDF sales exports.",
      actions: [{ label: 'View Projects', type: 'section', target: 'work' }],
    }),
  },
  {
    id: 'capstone-finance',
    keywords: ['finance', 'budget', 'budgeting', 'turso', 'libsql', 'peso', 'ledger', 'jwt'],
    phrases: ['capstone finance', 'group finance'],
    respond: () => ({
      text: "Capstone Finance is a group fund and budgeting tracker I built so student capstone teams can track shared contributions in Philippine Pesos (₱) transparently — with live balances, funding goals, a searchable ledger with CSV export, and a component budget planner backed by React, Express, JWT auth, and Turso (libSQL).",
      actions: [{ label: 'View Projects', type: 'section', target: 'work' }],
    }),
  },
  {
    id: 'stack',
    keywords: ['stack', 'skills', 'tech', 'technologies', 'languages', 'frameworks', 'react', 'typescript', 'php', 'python', 'mysql', 'firebase', 'tools', 'ai', 'gemini', 'ollama', 'claude'],
    phrases: ['what do you use', 'tech stack', 'programming languages'],
    respond: () => ({
      text: "I work across the full stack depending on what the problem needs: React, TypeScript, Next.js, and Tailwind on the frontend; Flutter & Capacitor for mobile/PWA; PHP (CodeIgniter 4), Node.js/Express, MySQL, SQLite, Turso, and Firebase on the backend; plus Raspberry Pi, ESP32, Arduino, Python, and OpenCV on the IoT side. Click any of the 6 icons in my Technical Stack section to browse each group!",
      actions: [{ label: 'Explore Tech Stack', type: 'section', target: 'about' }],
    }),
  },
  {
    id: 'achievements',
    keywords: [
      'hack4gov',
      'ctf',
      'cybersecurity',
      'competition',
      'competitions',
      'award',
      'awards',
      'achievement',
      'achievements',
      'pitch',
      'pitching',
      'egabay',
      'rstw',
      'dost',
      'psc',
      'masts',
      'poster',
      'dict',
      'innovators',
    ],
    phrases: ['reverse pitching', 'startup challenge', 'tech tuesdays', 'poster making'],
    respond: () => ({
      text: "I've been fortunate to join quite a few regional events with my teammates: we won 1st out of 9 teams at the Annual Reverse Pitching (eGABAY), received DICT Camiguin's Outstanding Youth Innovators Award with Internix, exhibited for 3 days at 2026 RSTW, reached Top 20 Finalist in Philippine Startup Challenge XI (R10), led Team Phish & Chips in Hack4Gov 5 CTF (9th/48 individual — Top 18.75%, and 6th/12 teams with 500 pts), and represented CPSC in MASTS 2025 Poster Making.",
      actions: [{ label: 'View Achievements & Photos', type: 'achievements' }],
    }),
  },
  {
    id: 'civil-service',
    keywords: ['civil', 'csc', 'eligibility', 'eligible', 'government', 'exam', 'qualification'],
    phrases: ['civil service', 'career service'],
    respond: () => ({
      text: `Yes — I passed the ${civilServiceEligibility.examDate} Civil Service Professional Examination (${civilServiceEligibility.region}) administered by the ${civilServiceEligibility.issuer}, earning Career Service Professional Eligibility. You can verify my name directly on the Region 10 passers list linked in my Qualifications section.`,
      actions: [{ label: 'See Qualifications', type: 'achievements' }],
    }),
  },
  {
    id: 'ojt',
    keywords: ['ojt', 'internship', 'intern', 'hire', 'hiring', 'available', 'availability', 'open', 'opportunity', 'opportunities', 'collaborate'],
    phrases: ['looking for', 'open for ojt', 'work with you'],
    respond: () => ({
      text: "I'm currently a 4th-year BSIT student and actively open for OJT / internship opportunities where I can contribute to real software, database, or IoT engineering work and keep learning from a great team. Always happy to chat about collaborations too — feel free to drop me an email!",
      actions: [
        { label: 'Go to Contact', type: 'section', target: 'contact' },
        { label: 'Email Me', type: 'email' },
      ],
    }),
  },
  {
    id: 'education-location',
    keywords: ['school', 'college', 'cpsc', 'bsit', 'degree', 'student', 'camiguin', 'mahinog', 'benoni', 'location', 'where', 'from'],
    phrases: ['where are you from', 'where do you study'],
    respond: () => ({
      text: `I'm based in ${profile.location} and currently a 4th-year BS Information Technology student at Camiguin Polytechnic State College (CPSC).`,
      actions: [{ label: 'About & Timeline', type: 'section', target: 'about' }],
    }),
  },
  {
    id: 'contact',
    keywords: ['contact', 'email', 'reach', 'github', 'linkedin', 'facebook', 'social', 'resume', 'cv', 'download', 'message'],
    phrases: ['how can i reach', 'get in touch', 'your email', 'your github'],
    respond: () => ({
      text: `Best way to reach me is via email at ${profile.email}. You can also check out my repos on GitHub (${profile.githubLabel}) or connect on LinkedIn (${profile.linkedinLabel}). If you need my Resume/CV, you can request it directly from the Contact section!`,
      actions: [
        { label: 'Go to Contact', type: 'section', target: 'contact' },
        { label: 'Send Email', type: 'email' },
      ],
    }),
  },
  {
    id: 'thanks',
    keywords: ['thanks', 'thank', 'ty', 'salamat', 'nice', 'cool', 'awesome', 'great'],
    respond: (seed) => ({
      text: pick(
        [
          'Appreciate it! Let me know if you want to dig into any of the projects or the 3D kiosk.',
          'Thank you! Feel free to ask anything else, or reach out anytime via email.',
        ],
        seed
      ),
    }),
  },
]

export function generateKurtReply(rawInput: string, turnSeed: number): ChatReply {
  const cleaned = rawInput.trim().slice(0, MAX_INPUT_LENGTH)
  if (!cleaned) {
    return { text: "Looks like that message was empty — what would you like to know about my work?" }
  }

  // 1. Strict safety / abuse / prompt-injection filter
  if (isHarmfulOrAbusive(cleaned)) {
    return {
      blocked: true,
      text: "Hey, I keep this chat respectful and focused strictly on my portfolio, projects, and OJT inquiries. Let's keep things constructive — feel free to ask about my work or how to get in touch.",
    }
  }

  const lower = cleaned.toLowerCase()
  const tokens = lower.replace(/[^a-z0-9\s'+-]/g, ' ').split(/\s+/).filter(Boolean)

  let bestTopic: KnowledgeTopic | null = null
  let bestScore = 0

  for (const topic of TOPICS) {
    let score = 0
    if (topic.phrases) {
      for (const phrase of topic.phrases) {
        if (lower.includes(phrase)) score += 4
      }
    }
    for (const kw of topic.keywords) {
      if (kw.includes(' ')) {
        if (lower.includes(kw)) score += 3
      } else if (tokens.includes(kw)) {
        score += 2
      } else if (kw.length >= 4 && lower.includes(kw)) {
        score += 1
      }
    }
    if (score > bestScore) {
      bestScore = score
      bestTopic = topic
    }
  }

  if (bestTopic && bestScore > 0) {
    return bestTopic.respond(turnSeed)
  }

  return {
    text: `Good question — I don't have a quick note on that here since this chat mostly covers my projects, tech stack, competitions, and OJT availability. If you'd like to talk about something specific, feel free to email me directly at ${profile.email}!`,
    actions: [
      { label: 'See Projects', type: 'section', target: 'work' },
      { label: 'Contact Me', type: 'section', target: 'contact' },
    ],
  }
}
