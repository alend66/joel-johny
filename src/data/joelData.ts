export const JOEL_PROFILE = {
  monogram: 'JJ',
  fullName: 'Joel Johny',
  location: 'Thrissur, Kerala',
  locationShort: 'Thrissur',
  email: 'joeljohnypulikkan@gmail.com',
  phone: '7012744820',
  phoneFormatted: '+91 70127 44820',
  linkedin: 'https://www.linkedin.com/in/joeljohnypulikkan',
  linkedinDisplay: 'linkedin.com/in/joeljohnypulikkan',
  github: 'https://github.com/joeljohny2003',
  githubDisplay: 'github.com/joeljohny2003',
  resumePdfPath: '/Joel_Johny_Resume.pdf',
  currentRole: 'MCA Student · Software Developer',
  degreeBadge: 'MCA · B.Sc. CS',
  bioShort:
    'MCA student with a B.Sc. Computer Science background and a strong focus on software development, Python & Django web applications, AI/ML, and emerging technologies — building practical solutions through hands-on projects.',
  resumeSummary:
    'MCA student with a B.Sc. Computer Science background and an interest in software development, web technologies, AI/ML, and emerging technologies. Passionate about learning new technologies, solving problems, and developing practical solutions through hands-on projects.',
  aboutParagraph:
    'Combining an ongoing Master of Computer Applications (MCA) at CCSIT, Dr. John Matthai Centre with a B.Sc. in Computer Science from Sahrdaya College of Advanced Studies — bringing strong OOP, DBMS, Data Structures, and Django full-stack engineering to practical web applications.',
  philosophyTop:
    'Strong computer science fundamentals explain how systems work under the hood.',
  philosophyBottom:
    'Hands-on software engineering turns those foundations into clean, usable products.',
  stats: [
    { value: 'MCA', label: 'CCSIT · THRISSUR' },
    { value: '02', label: 'DJANGO WEB APPS' },
    { value: '05', label: 'CERTIFICATIONS' },
  ],
};

export const CRAFT_PILLARS = [
  {
    id: 'web' as const,
    index: '01',
    shortLabel: '01 — FULL-STACK WEB',
    mobileLabel: '01 WEB',
    eyebrow: 'From database to browser.',
    title: 'FULL-STACK WEB',
    description:
      'Designing and shipping web applications with Python, Django, HTML, and CSS — implementing user authentication, product search, room booking, food ordering, and administrative workflows backed by MySQL and SQLite.',
    pipeline: ['MODEL', 'DFD', 'BUILD', 'TEST', 'SHIP'],
    activeStep: 4,
    tags: ['PYTHON', 'DJANGO', 'HTML', 'CSS', 'MYSQL', 'SQLITE'],
    accentHex: '#ff521b',
    accentSoft: 'rgba(255, 82, 27, 0.28)',
    bgGradient:
      'radial-gradient(ellipse 72% 72% at 22% 48%, rgba(168, 30, 14, 0.34), transparent 64%), radial-gradient(ellipse 62% 62% at 82% 52%, rgba(255, 76, 36, 0.14), transparent 66%), #060508',
    shapeType: 'blueprint' as const,
  },
  {
    id: 'ai' as const,
    index: '02',
    shortLabel: '02 — AI & EMERGING TECH',
    mobileLabel: '02 AI/ML',
    eyebrow: 'Curious about what comes next.',
    title: 'AI & EMERGING',
    description:
      'Exploring AI/ML, Cyber Security, and Blockchain alongside core software engineering — backed by an Advanced Python Internship at ICT Academy and specialized programmes in Cyber Security and Blockchain & Cryptocurrencies.',
    pipeline: ['EXPLORE', 'LEARN', 'PROTOTYPE', 'SOLVE'],
    activeStep: 3,
    tags: ['AI / ML', 'ADVANCED PYTHON', 'CYBER SECURITY', 'BLOCKCHAIN', 'GIT', 'GITHUB'],
    accentHex: '#38bdf8',
    accentSoft: 'rgba(56, 189, 248, 0.28)',
    bgGradient:
      'radial-gradient(ellipse 75% 75% at 22% 45%, rgba(12, 74, 110, 0.44), transparent 64%), radial-gradient(ellipse 65% 65% at 80% 55%, rgba(56, 189, 248, 0.18), transparent 65%), #040814',
    shapeType: 'neural' as const,
  },
  {
    id: 'systems' as const,
    index: '03',
    shortLabel: '03 — CS CORE & DATA',
    mobileLabel: '03 DATA',
    eyebrow: 'Fundamentals that scale.',
    title: 'CS & DATABASE',
    description:
      'Grounded in Object-Oriented Programming, Data Structures, DBMS, and Software Engineering — translating requirements into clean relational schemas and Data Flow Diagrams (DFDs) before writing a single line of code.',
    pipeline: ['ANALYZE', 'SCHEMA', 'CODE', 'REFINE'],
    activeStep: 3,
    tags: ['JAVA', 'SQL', 'OOP', 'DBMS', 'DATA STRUCTURES', 'SOFTWARE ENG'],
    accentHex: '#6366f1',
    accentSoft: 'rgba(99, 102, 241, 0.34)',
    bgGradient:
      'radial-gradient(ellipse 75% 75% at 20% 48%, rgba(44, 42, 138, 0.46), transparent 64%), radial-gradient(ellipse 68% 68% at 82% 52%, rgba(79, 110, 247, 0.2), transparent 65%), #050516',
    shapeType: 'pipeline' as const,
  },
];

export const WORK_PROJECTS = [
  {
    number: '01',
    accent: '#818cf8',
    category: 'E-COMMERCE WEB APPLICATION · PYTHON & DJANGO',
    title: 'THRIFT STORE',
    subtitle: 'Second-Hand Marketplace, Product Search & Admin Workflows',
    description:
      'Developed a web-based platform for buying and selling second-hand products. Implemented user registration, product management, product search, and administrative functions — backed by normalized database tables and system workflows designed with database design and DFD concepts.',
    role: 'Full-Stack Developer · Database & DFD Architect',
    stack: ['PYTHON', 'DJANGO', 'HTML', 'CSS', 'SQLITE', 'DFD & DB DESIGN'],
    linkLabel: 'GITHUB / JOELJOHNY2003',
    linkUrl: 'https://github.com/joeljohny2003',
    mockupType: 'thrift' as const,
  },
  {
    number: '02',
    accent: '#38bdf8',
    category: 'HOSPITALITY & FOOD DELIVERY · PYTHON & DJANGO',
    title: 'STAY & DINE',
    subtitle: 'Preference-Based Hotel Room Booking & Food Ordering',
    description:
      'Developed a web application for hotel room booking and food delivery tailored to user preferences. Enabled users to browse hotels, inspect available rooms and facilities, book accommodations, and order food — paired with hotel management features for displaying rooms, amenities, and food services.',
    role: 'Full-Stack Developer · MySQL Backend Engineer',
    stack: ['PYTHON', 'DJANGO', 'MYSQL', 'ROOM BOOKING', 'FOOD DELIVERY', 'HOTEL ADMIN'],
    linkLabel: 'GITHUB / JOELJOHNY2003',
    linkUrl: 'https://github.com/joeljohny2003',
    mockupType: 'staydine' as const,
  },
  {
    number: '03',
    accent: '#22d3ee',
    category: 'INTERNSHIP & EMERGING TECH TRACK · 05 CREDENTIALS',
    title: 'PYTHON, SECURITY & BLOCKCHAIN',
    subtitle: 'ICT Academy · Tecnova Cyber Security · Technova Blockchain',
    description:
      'Expanded practical engineering capability beyond core coursework through an Advanced Python Internship at ICT Academy, Cyber Security training with Tecnova Development and Technologies, and Blockchain & Cryptocurrencies certification at Technova Tech — complemented by Cambridge Business English (B1).',
    role: 'Python Intern & Emerging Tech Explorer',
    stack: ['ADVANCED PYTHON', 'ICT ACADEMY', 'CYBER SECURITY', 'BLOCKCHAIN', 'CAMBRIDGE B1', 'SOFT SKILLS'],
    linkLabel: 'LINKEDIN / JOELJOHNYPULIKKAN',
    linkUrl: 'https://www.linkedin.com/in/joeljohnypulikkan',
    mockupType: 'labs' as const,
  },
  {
    number: '04',
    accent: '#ff521b',
    category: 'ACADEMIC & ENGINEERING FOUNDATION · 2020 — PRESENT',
    title: 'MCA & COMPUTER SCIENCE',
    subtitle: 'CCSIT Dr. John Matthai Centre · Sahrdaya College · St. Thomas H.S.S.',
    description:
      'Progressing from Higher Secondary Education at St. Thomas H.S.S., Thrissur and a B.Sc. in Computer Science at Sahrdaya College of Advanced Studies (2022–2025) into a Master of Computer Applications (MCA) at CCSIT, Dr. John Matthai Centre — sharpening software engineering, web technologies, and AI/ML.',
    role: 'MCA Scholar · B.Sc. Computer Science Graduate',
    stack: ['MCA (2025 — PRESENT)', 'B.SC. CS (2022 — 2025)', 'OOP & DBMS', 'DATA STRUCTURES'],
    linkLabel: 'OPEN PHOTO RESUME',
    linkUrl: '#resume',
    mockupType: 'triptych' as const,
  },
];

export const STACK_TOOLBOXES = [
  {
    id: 'languages',
    label: 'LANGUAGES & FRAMEWORK',
    dotColor: '#ff521b',
    items: ['PYTHON', 'JAVA', 'SQL', 'HTML', 'CSS', 'DJANGO'],
  },
  {
    id: 'databases',
    label: 'DATABASES & TOOLS',
    dotColor: '#38bdf8',
    items: ['MYSQL', 'SQLITE', 'GIT', 'GITHUB', 'VS CODE', 'MS OFFICE'],
  },
  {
    id: 'concepts',
    label: 'CS CORE & INTERESTS',
    dotColor: '#818cf8',
    items: [
      'OOP',
      'DBMS',
      'DATA STRUCTURES',
      'SOFTWARE ENGINEERING',
      'DFD & DB DESIGN',
      'WEB DEVELOPMENT',
      'AI / ML',
      'EMERGING TECH',
    ],
  },
];

export const CAROUSEL_TECH = [
  { id: 'python', name: 'PYTHON', category: 'languages', color: '#38bdf8' },
  { id: 'django', name: 'DJANGO', category: 'languages', color: '#34d399' },
  { id: 'java', name: 'JAVA', category: 'languages', color: '#ff521b' },
  { id: 'sql', name: 'SQL', category: 'languages', color: '#60a5fa' },
  { id: 'html', name: 'HTML5', category: 'languages', color: '#fb923c' },
  { id: 'css', name: 'CSS3', category: 'languages', color: '#22d3ee' },
  { id: 'mysql', name: 'MYSQL', category: 'databases', color: '#38bdf8' },
  { id: 'sqlite', name: 'SQLITE', category: 'databases', color: '#818cf8' },
  { id: 'git', name: 'GIT', category: 'databases', color: '#f87171' },
  { id: 'github', name: 'GITHUB', category: 'databases', color: '#e2e8f0' },
  { id: 'vscode', name: 'VS CODE', category: 'databases', color: '#60a5fa' },
  { id: 'oop', name: 'OOP & DSA', category: 'concepts', color: '#a855f7' },
  { id: 'dbms', name: 'DBMS & DFD', category: 'concepts', color: '#fbbf24' },
  { id: 'aiml', name: 'AI / ML', category: 'concepts', color: '#f472b6' },
];

export const EDUCATION_TIMELINE = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'CCSIT, Dr. John Matthai Centre',
    location: 'Thrissur, Kerala',
    period: '2025 – Present',
    badge: 'PURSUING',
    highlight: true,
  },
  {
    degree: 'B.Sc. Computer Science',
    institution: 'Sahrdaya College of Advanced Studies',
    location: 'Kodakara, Kerala',
    period: '2022 – 2025',
    badge: 'GRADUATED',
    highlight: false,
  },
  {
    degree: 'Higher Secondary Education',
    institution: 'St. Thomas H.S.S.',
    location: 'Thrissur, Kerala',
    period: '2020 – 2022',
    badge: 'COMPLETED',
    highlight: false,
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Advanced Python Internship',
    issuer: 'ICT Academy',
    year: 'Internship',
    focus: 'Applied Python development, problem solving & hands-on project implementation',
  },
  {
    title: 'Cyber Security Programme',
    issuer: 'Tecnova Development and Technologies',
    year: 'Certified',
    focus: 'Core security concepts, safe application practices & threat awareness',
  },
  {
    title: 'Blockchain and Cryptocurrencies',
    issuer: 'Technova Tech',
    year: 'Certified',
    focus: 'Distributed ledgers, decentralized fundamentals & emerging web tech',
  },
  {
    title: 'Business English Preliminary (B1)',
    issuer: 'Cambridge English',
    year: 'B1 Level',
    focus: 'Professional communication, technical documentation & workplace fluency',
  },
  {
    title: 'Soft Skills & Employability Skills Programme',
    issuer: 'Sahrdaya College of Advanced Studies',
    year: 'Completed',
    focus: 'Team collaboration, adaptability, communication & career readiness',
  },
];

export const STRENGTHS = ['Problem Solving', 'Quick Learning', 'Teamwork', 'Adaptability'];

export const INTERESTS = [
  'Software Development',
  'Web Development',
  'AI / ML',
  'Emerging Technologies',
];

export const SPOKEN_LANGUAGES = ['English', 'Malayalam', 'Hindi'];

export type WorkProject = (typeof WORK_PROJECTS)[number];

export const PERSONAL_DETAILS = {
  strengths: STRENGTHS,
  interests: INTERESTS,
  languages: SPOKEN_LANGUAGES,
  location: 'Thrissur, Kerala',
};
