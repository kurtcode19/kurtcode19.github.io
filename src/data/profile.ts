export const profile = {
  fullName: 'Kurt Lynand M. Mier',
  handle: '@kurtcode19',
  brandMark: 'KM.dev',
  role: 'Full-Stack Web, Application & Embedded IoT Developer',
  availability: 'Open for OJT / Internship · BSIT 4th Year',
  location: 'Benoni, Mahinog, Camiguin, Philippines',
  avatar: '/assets/pfp-avatar.jpg',
  portrait: '/assets/pfpenhanced.jpeg',
  copyrightYear: 2026,
  email: 'kurtmier123@gmail.com',
  githubUrl: 'https://github.com/kurtcode19',
  githubLabel: 'github.com/kurtcode19',
  linkedinUrl: 'https://www.linkedin.com/in/kurt-mier-dev',
  linkedinLabel: 'linkedin.com/in/kurt-mier-dev',
  facebookUrl: 'https://www.facebook.com/kurtlynand.mier.7',
  facebookLabel: 'facebook.com/kurtlynand.mier.7',
  /** Optional: paste your Buy Me a Coffee / Ko-fi / tip link here */
  coffeeUrl: '',
  /**
   * Drop your resume PDF in `public/` (e.g. `public/Kurt_Mier_CV.pdf`)
   * and set this to `'/Kurt_Mier_CV.pdf'` to activate one-click download.
   */
  resumeUrl: '/Kurt_Mier_Resume.pdf',
} as const

export const civilServiceEligibility = {
  sectionLabel: 'Professional Qualification',
  title: 'Career Service Professional Eligibility',
  issuer: 'Civil Service Commission (CSC), Philippines',
  qualification: 'Passed the Civil Service Professional Examination',
  examDate: 'March 2026',
  region: 'Region 10 (Northern Mindanao)',
  rating: '',
  certificateImage: '',
  passersListUrl:
    'https://boardexams.ph/list-of-passers/march-2026-civil-service-exam/professional-level/region-10-passers/',
  summary:
    'Successfully passed the March 2026 Civil Service Professional Examination (Region 10) administered by the Civil Service Commission of the Philippines, earning Career Service Professional Eligibility.',
  highlights: [
    { value: 'Passed', label: 'Civil Service Professional Exam (March 2026)' },
    { value: 'Professional', label: 'Career Service Professional Eligibility' },
    { value: 'Region 10', label: 'CSC Northern Mindanao Passers List' },
  ],
  tags: ['Civil Service', 'Professional Eligibility', 'CSC', 'March 2026', 'Region 10'],
} as const

export const certifications = [
  {
    id: 'fcc-responsive-web-design',
    sectionLabel: 'Developer Certification',
    title: 'Responsive Web Design',
    issuer: 'freeCodeCamp.org',
    issuedDate: 'December 6, 2026',
    hours: '~300 Hours',
    verifyUrl: 'https://www.freecodecamp.org/certification/kurtcode19/responsive-web-design-v9',
    pdfUrl: '/assets/certificates/freecodecamp-responsive-web-design.pdf',
    summary:
      'Completed the freeCodeCamp Responsive Web Design Developer Certification (v9), representing approximately 300 hours of hands-on coursework and projects covering semantic HTML5, modern CSS layout systems, accessibility, and responsive interface design.',
    highlights: [
      { value: '~300 hrs', label: 'Verified Developer Coursework' },
      { value: 'Dec 6, 2026', label: 'Certification Earned' },
      { value: 'v9', label: 'freeCodeCamp Curriculum' },
    ],
    tags: ['freeCodeCamp', 'Responsive Web Design', 'HTML5', 'CSS3', 'Flexbox & Grid', 'Accessibility'],
  },
] as const
