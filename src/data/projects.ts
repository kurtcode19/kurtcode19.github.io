export type ProjectCategory = 'civic' | 'web'
export type ProjectAvailability = 'live' | 'hardware' | 'offline' | 'prototype' | 'local'

export interface ProjectMedia {
  src: string
  alt: string
  caption: string
  label?: string
  fit?: 'cover' | 'contain'
}

export interface ProjectItem {
  id: string
  shortLabel: string
  title: string
  category: ProjectCategory
  categoryLabel: string
  /** Distinguishes capstone / in-development / academic / personal / client work */
  statusLabel: string
  /** Honest deployment / availability state shown as a color-coded badge */
  availability: ProjectAvailability
  availabilityLabel: string
  /** Optional leadership/ownership role displayed prominently on featured projects */
  roleLabel?: string
  featured?: boolean
  tags: string[]
  /** Drop a screenshot in `public/assets/projects/` and set its path here */
  image?: string
  alt: string
  /** Concise, impact- and use-focused highlight shown on the default project card */
  summary?: string
  /** Practical user-facing highlights shown on non-image cards */
  highlights?: string[]
  /** Full technical breakdown shown when opening Project Details */
  description: string
  /** Concrete architectural or engineering decision shown in the detail modal */
  engineeringNote?: string
  /** Signature ambient background tint when focused in the Work Gallery */
  themeTint?: { dark: string; light: string }
  gallery?: ProjectMedia[]
  liveUrl?: string
  repoUrl?: string
}

export const projects: ProjectItem[] = [
  {
    id: 'smart-barangay-health-kiosk',
    shortLabel: 'Health Kiosk',
    title: 'Smart Barangay Health Monitoring Kiosk',
    category: 'civic',
    categoryLabel: 'IoT & Healthcare Technology',
    statusLabel: 'Defended Capstone',
    availability: 'hardware',
    availabilityLabel: 'Hardware + Local Web',
    roleLabel: 'Capstone Leader — System Planning, Programming, Hardware & Electronics',
    featured: true,
    tags: ['Raspberry Pi', 'Python', 'ESP32', 'OpenCV / OCR', 'SQLite', 'IoT'],
    image: '/assets/capstone/kiosk-parameters.jpg',
    alt: 'Smart Barangay Health Monitoring Kiosk parameters diagram showing Height, Temperature, Pulse/SpO2, BP Cuff, and Weight sensors',
    summary:
      'An IoT-powered healthcare kiosk built for barangay health units and RHU Mahinog to automate basic vital-sign checks and organize digital patient records in one self-service unit.',
    highlights: [
      '5 Automated Vitals — Height, weight/BMI, temperature, pulse/SpO₂, and blood pressure',
      'Raspberry Pi 4/5 + OpenCV OCR — Automated sensor capture & BP cuff display reading',
      'Built for Barangay Health Units / RHU — Dual-role citizen & health worker web records',
    ],
    description:
      'An IoT-based healthcare monitoring kiosk designed to help barangay health units collect, organize, and manage basic health measurements digitally. The system integrates sensors and hardware components for automated height, weight, temperature, and blood pressure monitoring, with a digital record system for tracking health history. It aims to improve accessibility to basic health information and support barangay health workers through organized patient records and monitoring tools.',
    engineeringNote:
      'Isolated the 5V HC-SR04 echo line with a 1kΩ/2kΩ voltage divider to protect Raspberry Pi 3.3V GPIO pins, shared the 3.3V I²C-1 bus cleanly between MLX90614 (0x5A) and MAX30102 (0x57), and used a dry-contact relay + USB OpenCV OCR pipeline to automate a standard cuff monitor without modifying mains power.',
    repoUrl: 'https://github.com/kurtcode19/HealthKiosk',
    gallery: [
      {
        src: '/assets/capstone/kiosk-parameters.jpg',
        alt: 'Smart Barangay Health Monitoring Kiosk parameters diagram showing 1 Height, 2 Temperature, 3 Pulse/SpO2, 4 BP Cuff, and 5 Weight',
        caption: 'Kiosk Parameters — Automated Height, Temperature, Pulse/SpO2, Blood Pressure, and Weight sensors',
        label: 'Parameters',
        fit: 'contain',
      },
      {
        src: '/assets/capstone/kiosk-schematic.jpg',
        alt: 'Raspberry Pi GPIO pin assignments and sensor wiring schematic for the Smart Barangay Health Monitoring Kiosk',
        caption: 'Raspberry Pi & Sensor Integration — GPIO wiring for height, weight, temperature, BP, and camera modules',
        label: 'Schematic',
        fit: 'contain',
      },
      {
        src: '/assets/capstone/kiosk-rhu-2.jpg',
        alt: 'Hardware prototype assembly of the Smart Barangay Health Monitoring Kiosk',
        caption: 'Kiosk Prototype — Full hardware assembly with overhead height sensor and unit enclosure',
        label: 'Prototype',
        fit: 'cover',
      },
      {
        src: '/assets/barangay-health-monitor.jpg',
        alt: 'Barangay Health Monitor dual-role citizen and health worker web portal sign-in screen',
        caption: 'Web Portal — Dual-role sign-in interface for Citizens and Barangay Health Workers',
        label: 'Web Portal',
        fit: 'cover',
      },
    ],
  },
  {
    id: 'jays-fitness-gym',
    shortLabel: "Jay's Fitness",
    title: "Jay's Fitness — Gym Management System",
    category: 'web',
    categoryLabel: 'Mobile Application / Management System',
    statusLabel: 'Mobile System',
    availability: 'offline',
    availabilityLabel: 'Offline Android App',
    tags: ['Flutter', 'Dart', 'SQLite', 'Provider', 'fl_chart', 'Offline-First', 'Mobile App'],
    image: '/assets/projects/jays-fitness/hero-showcase.jpg',
    alt: "Jay's Fitness Gym Management System mobile front-desk and operations platform",
    themeTint: { dark: '#171410', light: '#f4f0e8' },
    gallery: [
      {
        src: '/assets/projects/jays-fitness/hero-showcase.jpg',
        alt: "Jay's Fitness UI Showcase — PIN Terminal, Front-Desk Dashboard, and Memberships",
        caption: 'Front-Desk Command Center — PIN terminal, daily revenue, and memberships',
      },
      {
        src: '/assets/projects/jays-fitness/onboarding-security.jpg',
        alt: "Jay's Fitness onboarding security setup and matte graphite PIN terminal",
        caption: 'Onboarding & Security — Matte-graphite PIN access terminal',
      },
      {
        src: '/assets/projects/jays-fitness/operations-finance.jpg',
        alt: "Jay's Fitness floor attendance and financial analytics reports",
        caption: 'Floor Attendance & Analytics — Live check-ins and period-filtered financial charts',
      },
    ],
    summary:
      'An offline-ready mobile app that helps local gyms run daily front-desk operations without relying on constant internet. Streamlines member check-ins, expiry alerts, class schedules, trainer payroll, retail sales, and daily revenue tracking in one place.',
    description:
      'An offline-first mobile front-desk and operations platform built with Flutter and SQLite for managing daily gym operations. Features a matte-graphite PIN access terminal, a command-center dashboard with real-time daily revenue and live on-floor attendance tracking, member and membership lifecycle management with expiry alerts, recurring group class scheduling, personal training packages and automated trainer payroll, a multi-item retail POS with inventory tracking, interactive financial analytics charts, and one-tap local SQLite backup and restore.',
    engineeringNote:
      'Designed 100% offline-first on local SQLite with one-tap database export/restore so gym front-desk check-ins, POS transactions, and payroll never stall during local internet outages.',
    highlights: [
      'Works fully offline with one-tap local database backup and restore',
      'Tracks live on-floor attendance, membership expiries, and group classes',
      'Includes retail POS inventory and automated trainer payroll calculation',
    ],
    repoUrl: 'https://github.com/kurtcode19/Gym',
  },
  {
    id: 'finez',
    shortLabel: 'FinEz',
    title: 'FinEz — Student Wallet & Shared Funds Tracker',
    category: 'web',
    categoryLabel: 'Personal & Shared Finance Web App',
    statusLabel: 'Full-Stack Web App',
    availability: 'live',
    availabilityLabel: 'Live Online',
    tags: [
      'React 19',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'Turso (libSQL)',
      'Recharts',
      'Vercel',
      'JWT Auth',
    ],
    image: '/assets/projects/finez/01-landing-auth.png',
    alt: 'FinEz student wallet, allowance pacing, and shared funds web application',
    themeTint: { dark: '#0a1613', light: '#edf6f2' },
    gallery: [
      {
        src: '/assets/projects/finez/01-landing-auth.png',
        alt: 'FinEz botanical pine and champagne landing and sign-in screen',
        caption: 'FinEz Hub — Everyday student allowance pacing, custom PH wallets, and shared funds',
      },
      {
        src: '/assets/projects/finez/02-wallet-overview.png',
        alt: 'FinEz My Wallet overview showing daily safe-to-spend, allowance runway, and custom PH wallets',
        caption: 'My Wallet Overview — Daily safe-to-spend, allowance runway, and Cash/GCash/Maya/Bank/GoTyme cards with 1-tap Sync',
      },
      {
        src: '/assets/projects/finez/03-shared-funds.png',
        alt: 'FinEz Shared Student Funds workspace with balance, funding goal progress, member contributions, and trend chart',
        caption: 'Shared Student Funds — Multi-tenant dorm/org/project treasury with treasurer review and contribution analytics',
      },
    ],
    summary:
      'An effortless student wallet, allowance pacing, and shared funds tracker in Philippine Pesos (₱). Combines customizable PH wallets (Cash, GCash, Maya, GoTyme, SeaBank, BPI, BDO) and daily safe-to-spend pacing with multi-tenant shared funds for dorm bills, org dues, barkada trips, and group projects.',
    description:
      'A full-stack personal and group finance web application built for everyday student money in Philippine Pesos (₱), deployed on Vercel with an Express serverless API and Turso (libSQL). Supports unlimited customizable wallets with bespoke PH brand badges, 1-tap balance reconciliation, client-side SMS/email receipt parsing and CSV import, a personal revocable phone webhook for iPhone Shortcuts and Android MacroDroid, savings pockets, and automatic daily safe-to-spend pacing (Asia/Manila). Multi-tenant Shared Student Funds add 6-character invite codes, Equal Goal Share or Fixed Dues splitting, atomic wallet-to-fund transfers with treasurer verification, planned buys tracking, and formula-safe CSV exports.',
    engineeringNote:
      'Enforced exact integer centavo arithmetic, atomic wallet-to-fund transfers with automatic refunds on rejected contributions, and security-hardened sessions (async scrypt hashing, timing-equalized login, HS256 HTTP-only JWT cookies with token_version revocation, same-origin CSRF checks, and CSP headers) over Turso (libSQL) at $0 Vercel Hobby hosting cost.',
    highlights: [
      'Customizable PH wallets (Cash, GCash, Maya, GoTyme, SeaBank, BPI, BDO) with 1-tap balance sync',
      'Smart SMS/email receipt paste, CSV bulk import, and revocable phone auto-capture webhook',
      'Daily safe-to-spend pacing synced with savings pockets and shared dorm, org, or project dues',
    ],
    liveUrl: 'https://capstone-finance.vercel.app',
    repoUrl: 'https://github.com/kurtcode19/Capstone_Finance',
  },
  {
    id: 'dininggasan-riverside-inn',
    shortLabel: 'Dininggasan Inn',
    title: 'Dininggasan Riverside Inn — Smart Hospitality & Booking Platform',
    category: 'web',
    categoryLabel: 'Hospitality & Booking Platform',
    statusLabel: 'Startup Build · Web, PWA & Android',
    availability: 'live',
    availabilityLabel: 'Live Online',
    roleLabel: 'Project Lead — Internix IT Solutions',
    tags: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Firebase',
      'Firestore',
      'Gemini Vision',
      'Tesseract.js',
      'OCR',
      'Capacitor',
      'PWA',
    ],
    image: '/assets/projects/dininggasan/01-home-hero.png',
    alt: 'Dininggasan Riverside Inn smart hospitality and booking platform',
    themeTint: { dark: '#0b1819', light: '#ecf6f6' },
    gallery: [
      {
        src: '/assets/projects/dininggasan/01-home-hero.png',
        alt: 'Dininggasan Riverside Inn landing hero interface',
        caption: 'Riverside Inn Hero — Direct online room & venue booking storefront',
      },
      {
        src: '/assets/projects/dininggasan/02-rooms-and-rates.png',
        alt: 'Dininggasan Riverside Inn rooms and live availability rates',
        caption: 'Rooms & Live Availability — Real-time room rates and occupancy view',
      },
      {
        src: '/assets/projects/dininggasan/04-room-booking-modal.png',
        alt: 'Dininggasan bulk room booking and downpayment selector modal',
        caption: 'Booking Flow — Bulk multi-room booking & flexible downpayment selector',
      },
      {
        src: '/assets/projects/dininggasan/05-function-room-booking.png',
        alt: 'Dininggasan function room session calendar and add-ons',
        caption: 'Function Room — Morning/night venue sessions with optional add-ons',
      },
    ],
    summary:
      'A complete online booking and property management platform for a local inn in Catarman, Camiguin. Lets guests reserve rooms and function halls easily while helping staff verify payment receipts faster, manage room availability, and handle walk-ins in one place.',
    description:
      'An end-to-end hospitality, venue booking, and property management platform built for Dininggasan Riverside Inn in Catarman, Camiguin, delivered across web, PWA, and Capacitor Android. Supports real-time room availability and bulk multi-room bookings, function room session reservations with optional add-ons, flexible downpayment policies, and dual-engine AI/OCR payment receipt verification using Gemini Vision with a Tesseract.js fallback. Includes an allowlist-secured admin console for live rate management, room status grids, receipt verification, walk-in bookings, and CSV exports.',
    engineeringNote:
      'Implemented a dual-engine receipt verification pipeline (Gemini Vision primary with client-side Tesseract.js fallback) and allowlist-gated admin routes so booking verification stays resilient even if an AI API call fails.',
    highlights: [
      'Real-time room availability, bulk bookings, and function hall reservations',
      'Faster payment verification with automated AI and OCR receipt scanning',
      'Staff admin console for live rates, walk-ins, room status, and CSV reports',
    ],
    liveUrl: 'https://island-os.onrender.com/',
    repoUrl: 'https://github.com/kurtcode19/island_os',
  },
  {
    id: 'catarman-esuroy',
    shortLabel: 'Catarman eSuroy',
    title: 'Catarman eSuroy — Smart Tourism OS',
    category: 'civic',
    categoryLabel: 'Civic Tech & Smart Tourism',
    statusLabel: 'Multi-Role Civic Platform',
    availability: 'prototype',
    availabilityLabel: 'Startup Prototype',
    roleLabel: 'Project Lead — Internix IT Solutions',
    tags: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Firebase',
      'Firestore',
      'Gemini AI',
      'Leaflet',
      'QR Code',
      'Capacitor',
      'PWA',
    ],
    image: '/assets/projects/esuroy/01-home.png',
    alt: 'Catarman eSuroy multi-role smart tourism operating system',
    themeTint: { dark: '#0a1914', light: '#ecf6f2' },
    gallery: [
      {
        src: '/assets/projects/esuroy/01-home.png',
        alt: 'Catarman eSuroy Smart Tourism OS home hero over Sunken Cemetery',
        caption: 'eSuroy Home — Curated Camiguin tourism portal with quick navigation and SOS access',
      },
      {
        src: '/assets/projects/esuroy/02-stay.png',
        alt: 'Catarman eSuroy island stays and accommodations directory',
        caption: 'Island Stays — Searchable accommodations directory with live ratings and filters',
      },
      {
        src: '/assets/projects/esuroy/03-planner.png',
        alt: 'Catarman eSuroy Gemini AI Travel Planner interface',
        caption: 'Gemini AI Trip Planner — Custom day-by-day Camiguin itinerary concierge',
      },
    ],
    summary:
      'A unified digital tourism platform connecting visitors, local businesses, and the municipality of Catarman, Camiguin. Makes trip planning, bookings, and island navigation easier for tourists while giving local operators and the LGU tools for port check-ins, safety reporting, and analytics.',
    description:
      'A multi-role smart tourism operating system for Catarman, Camiguin serving tourists, local businesses, and the local government unit (LGU) across web, PWA, and Capacitor Android. Features accommodation, transport, and rental bookings, an interactive Leaflet island map with marker clustering, a Gemini-powered AI trip planner, digital QR Tourist Passes with port check-in scanning, and SOS incident reporting. Includes dedicated Business and LGU dashboards for analytics, inventory, tourist registry, port operations, safety monitoring, and settlements.',
    engineeringNote:
      'Structured role-scoped Firestore views across Tourist, Business, and LGU portals from a single React + Capacitor codebase to ship web, PWA, and Android builds without duplicating business logic.',
    highlights: [
      'Interactive island map, trip planner, and accommodation or rental bookings',
      'Digital QR Tourist Passes with port check-in scanning and SOS reporting',
      'Dedicated Business and LGU dashboards for registry, safety, and analytics',
    ],
    repoUrl: 'https://github.com/kurtcode19/esuroy',
  },
  {
    id: 'jers-burger',
    shortLabel: "Jer's Burger",
    title: "Jer's Burger — Self-Order Kiosk, POS & Kitchen Operations Suite",
    category: 'web',
    categoryLabel: 'Web Application / POS System',
    statusLabel: 'Full-Stack POS & KDS',
    availability: 'local',
    availabilityLabel: 'Local / Self-Hosted',
    tags: ['PHP', 'CodeIgniter 4', 'MySQL', 'Bootstrap 5', 'JavaScript', 'Chart.js', 'RBAC', 'POS', 'KDS'],
    image: '/assets/projects/jers-burger/01-customer-kiosk.png',
    alt: "Jer's Burger self-order kiosk, counter POS, and Kitchen Display System",
    themeTint: { dark: '#1a1110', light: '#faf1ef' },
    gallery: [
      {
        src: '/assets/projects/jers-burger/01-customer-kiosk.png',
        alt: "Jer's Burger 3-column customer self-order kiosk",
        caption: 'Self-Order Kiosk — 3-column category rail, menu grid, and persistent order tray',
      },
      {
        src: '/assets/projects/jers-burger/03-operations-dashboard.png',
        alt: "Jer's Burger Store Command Dashboard with shift KPIs",
        caption: 'Store Command Dashboard — Real-time sales, order volume, and prep KPIs',
      },
      {
        src: '/assets/projects/jers-burger/04-pos-register.png',
        alt: "Jer's Burger counter POS register",
        caption: 'Counter POS Register — Fast walk-in ordering connected straight to the kitchen',
      },
      {
        src: '/assets/projects/jers-burger/05-kitchen-queue.png',
        alt: "Jer's Burger color-coded Kitchen Display System queue",
        caption: 'Kitchen Display System — Color-coded live fulfillment workflow',
      },
      {
        src: '/assets/projects/jers-burger/07-sales-reports.png',
        alt: "Jer's Burger date-filtered sales analytics and CSV/PDF export",
        caption: 'Sales Reports — Interactive revenue trends with CSV and PDF exports',
      },
    ],
    summary:
      'An all-in-one restaurant ordering and kitchen workflow system designed to speed up counter service and reduce order errors. Connects a customer self-order screen directly to the cashier register, live kitchen queue, and daily sales reports for store managers.',
    description:
      'A full-stack quick-service restaurant ordering, counter POS, Kitchen Display System (KDS), and store operations suite built with CodeIgniter 4, Bootstrap 5, and MySQL. Features a 3-column customer self-order kiosk with Dine-In/Take-Out switching, live search, and transactional server-validated checkout, paired with a counter POS register and a color-coded Kitchen Display queue for live order fulfillment (pending → preparing → ready → completed). Includes a role-based admin portal with a real-time Store Command dashboard, menu/category CRUD with live kiosk availability toggles, staff account management, and date-filtered sales analytics with CSV/PDF exports.',
    engineeringNote:
      'Enforced server-side transactional checkout and RBAC state transitions in CodeIgniter 4 + MySQL so kiosk orders, cashier totals, and kitchen queue statuses stay atomic under concurrent rush-hour orders.',
    highlights: [
      'Customer self-order screen with Dine-In/Take-Out switching and live search',
      'Connected counter POS register and color-coded live Kitchen Display queue',
      'Role-based store dashboard with instant menu availability and sales exports',
    ],
    repoUrl: 'https://github.com/kurtcode19/Jer-s-Burger',
  },
]
