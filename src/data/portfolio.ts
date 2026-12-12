import type {
  CertificationItem,
  EducationItem,
  LanguageItem,
  NavItem,
  ProjectItem,
  SkillGroup,
} from '../types/portfolio';

export const PORTFOLIO_IDENTITY = {
  brandName: 'KANIMOZHI M',
  heroName: 'KANIMOZHI M',
  heroFirstName: 'KANIMOZHI',
  heroInitial: 'M',
  location: 'MADURAI, INDIA',
  role: 'COMPUTER SCIENCE ENGINEERING STUDENT',
  heroIntro:
    'Building across software engineering, web technologies, AI-driven concepts, and visual storytelling — shaped with cinematic restraint and technical curiosity.',
  resumePlaceholderNote:
    'Resume PDF placeholder for Kanimozhi M — ready to link when supplied.',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'HOME', href: '#home' },
  { id: 'about', label: 'ABOUT', href: '#about' },
  { id: 'work', label: 'WORK', href: '#work' },
  { id: 'contact', label: 'CONTACT', href: '#contact' },
];

export const FOOTER_EXPLORE_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#work' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
] as const;

export const ABOUT_CONTENT = {
  kicker: 'SECTION 02 // INTRODUCTION',
  heading: 'MORE THAN JUST CODE.',
  lead: 'A Computer Science Engineering student bridging structured systems with expressive visual craft.',
  paragraphs: [
    'Based in Madurai, India, Kanimozhi M is a Computer Science Engineering student exploring how thoughtful engineering and visual direction meet.',
    'Her interests span software development, modern web technologies, and AI-driven application concepts alongside graphic design, poster composition, branding, and content creation.',
  ],
  focusPillars: [
    'Software Development',
    'Web Technologies',
    'AI-Driven Applications',
    'Graphic Design & Content Creation',
  ],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    index: '01',
    category: 'PROGRAMMING',
    subtitle: 'Core languages & problem solving',
    items: ['C', 'C++', 'Python', 'Java', 'JavaScript'],
  },
  {
    id: 'web-development',
    index: '02',
    category: 'WEB DEVELOPMENT',
    subtitle: 'Interfaces & responsive architecture',
    items: ['HTML', 'CSS', 'React (Project Use)', 'Responsive UI Design'],
  },
  {
    id: 'creative',
    index: '03',
    category: 'CREATIVE DESIGN',
    subtitle: 'Visual identity & editorial media',
    items: [
      'Graphic Design',
      'Poster Design',
      'Logo Design',
      'Video Editing',
      'Content Creation',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    title: 'VOX AI',
    subtitle: 'Voice-Native Retail Operating System for MSMEs',
    status: 'Concept',
    description:
      'Designed a voice-enabled retail system concept to simplify billing and inventory workflows for small businesses.',
    architecture:
      'Voice input, backend services, database and web dashboard.',
    technologies: ['Python', 'FastAPI', 'React', 'PostgreSQL'],
    accentColor: '#F18A83',
    moodLabel: 'SYSTEM CONCEPT // RETAIL VOICE WORKFLOW',
  },
  {
    number: '02',
    title: 'ILLORA AI',
    subtitle: 'Enterprise Intelligence Platform',
    status: 'Concept',
    description:
      'Developed a concept for a modular AI platform that turns business data into prioritized recommendations across sales, marketing, finance and demand forecasting.',
    accentColor: '#FFAE62',
    moodLabel: 'PLATFORM CONCEPT // MODULAR INTELLIGENCE',
  },
  {
    number: '03',
    title: 'PIXWALL',
    subtitle: 'Poster E-Commerce Platform',
    status: 'Planned Product',
    description:
      'Planning a responsive storefront for posters and personalized visual products.',
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Supabase'],
    accentColor: '#D77A9D',
    moodLabel: 'PLANNED STOREFRONT // VISUAL COMMERCE',
  },
  {
    number: '04',
    title: 'CREATORS',
    subtitle: 'Digital Services Initiative',
    status: 'In Development',
    description:
      'Developing a digital-services concept covering website and landing-page development, SEO, digital marketing and branding.',
    deliverablesNote:
      'Posters, logos and promotional content created for social media and small businesses.',
    accentColor: '#FFD078',
    moodLabel: 'IN DEVELOPMENT // DIGITAL & CREATIVE STUDIO',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'be-cse',
    degree: 'B.E. Computer Science and Engineering',
    institution: 'Sethu Institute of Technology',
    status: 'Second year completed',
    level: 'UNDERGRADUATE',
  },
  {
    id: 'hsc',
    degree: 'Higher Secondary Education',
    institution: 'OCPM Girls Higher Secondary School, Madurai',
    status: 'Completed',
    level: 'HIGHER SECONDARY',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'tnwise-2025',
    index: '01',
    title: 'TNWISE 2025',
    subtitle: 'Certificate of Appreciation',
    organization: 'TANCAM / Rajalakshmi Engineering College',
    recognition:
      'Participation in TNWISE 2025 Hackathon under the theme Smart Assistive Technology.',
    date: '11 April 2025',
    image: '/images/certificates/tnwise-2025.webp',
    alt: 'Authentic TNWISE 2025 Certificate of Appreciation awarded to Kanimozhi M by TANCAM and Rajalakshmi Engineering College on 11 April 2025',
  },
  {
    id: 'edii-student-innovator',
    index: '02',
    title: 'STUDENT INNOVATOR',
    subtitle: 'Certificate of Appreciation',
    organization:
      'Entrepreneurship Development and Innovation Institute (EDII-TN)',
    recognition: 'Nimirndhu Nil Hackathon – Regional Level Bootcamp.',
    location: 'Madurai',
    date: '24 July 2026',
    image: '/images/certificates/edii-student-innovator.webp',
    alt: 'Authentic EDII-TN Student Innovator Certificate of Appreciation awarded to Kanimozhi M for Nimirndhu Nil Hackathon in Madurai dated 24 July 2026',
  },
  {
    id: 'science-day-2025',
    index: '03',
    title: 'SCIENCE DAY 2025',
    subtitle: 'Project Expo Recognition',
    organization: 'Sethu Institute of Technology',
    recognition: 'Lock Project Prize.',
    date: '28 September 2025',
    image: '/images/certificates/science-day-2025.webp',
    alt: 'Authentic Science Day 2025 Project Expo Lock Project Prize Certificate awarded to M. Kanimozhi by Sethu Institute of Technology on 28 September 2025',
  },
];

export const PERSONAL_DETAILS = {
  location: 'Madurai, India',
  languages: [
    {
      name: 'Tamil',
      proficiency: 'Highly Proficient',
      scriptSample: 'தமிழ்',
    },
    {
      name: 'English',
      proficiency: 'Highly Proficient',
      scriptSample: 'EN',
    },
  ] satisfies LanguageItem[],
  editorialNote:
    'Rooted in Madurai with an eye for sunset-lit frames, bold poster typography, and ideas that translate technical concepts into clear human experiences.',
};

export const CONTACT_INFO = {
  heading: "LET'S CREATE SOMETHING.",
  ctaText: "Have a project or opportunity? Let's connect.",
  phoneDisplay: '+91 88258 18646',
  phoneHref: 'tel:+918825818646',
  email: 'kkanimozhi927@gmail.com',
  emailHref: 'mailto:kkanimozhi927@gmail.com',
  instagramStatus: 'Instagram link will be added once URL is provided.',
};
