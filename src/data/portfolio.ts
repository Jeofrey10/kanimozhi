import creatorsArt from '../assets/projects/creators-scene.webp';
import illoraArt from '../assets/projects/illora-ai-scene.webp';
import pixwallArt from '../assets/projects/pixwall-scene.webp';
import voxArt from '../assets/projects/vox-ai-scene.webp';
import type {
  CertificationItem,
  EducationItem,
  NavItem,
  ProjectItem,
  SkillGroup,
} from '../types/portfolio';

export const IDENTITY = {
  name: 'Kanimozhi M',
  firstName: 'Kanimozhi',
  tamilName: 'கனிமொழி',
  intro:
    'I’m a computer science engineering student in Madurai, India. I build software, web and AI concepts, and design the posters, logos and brands that go with them.',
};

export const CONTACT = {
  email: 'kkanimozhi927@gmail.com',
  phoneDisplay: '+91 88258 18646',
  phoneHref: 'tel:+918825818646',
  /** Put the PDF in /public and set e.g. '/resume.pdf'. While empty, the hero button requests it by email. */
  resumeUrl: '',
  /** Set the full profile URL to show the Instagram link in the contact section. */
  instagramUrl: '',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills', wideOnly: true },
  { id: 'certificates', label: 'Certificates', wideOnly: true },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT = {
  heading: 'More than just code.',
  paragraphs: [
    'I’m interested in where careful engineering and visual direction meet. That covers software development, modern web technologies and AI-driven applications, alongside graphic design, poster composition, branding and content creation.',
    'I’m rooted in Madurai, with an eye for sunset-lit frames, bold poster typography, and ideas that turn technical concepts into clear human experiences.',
  ],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    category: 'Programming',
    items: ['C', 'C++', 'Python', 'Java', 'JavaScript'],
  },
  {
    id: 'web-development',
    category: 'Web development',
    items: ['HTML', 'CSS', 'React (project use)', 'Responsive UI design'],
  },
  {
    id: 'creative',
    category: 'Creative design',
    items: [
      'Graphic design',
      'Poster design',
      'Logo design',
      'Video editing',
      'Content creation',
    ],
  },
  {
    id: 'languages',
    category: 'Languages, both highly proficient',
    items: ['Tamil', 'English'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'vox-ai',
    title: 'Vox AI',
    subtitle: 'Voice-native retail operating system for MSMEs',
    status: 'Concept',
    description:
      'A voice-enabled retail system concept that simplifies billing and inventory for small businesses. Voice input feeds backend services, a database and a web dashboard.',
    technologies: ['Python', 'FastAPI', 'React', 'PostgreSQL'],
    image: voxArt,
    alt: 'Illustration of a shopkeeper at a counter speaking to a voice billing terminal at sunset',
  },
  {
    id: 'illora-ai',
    title: 'Illora AI',
    subtitle: 'Enterprise intelligence platform',
    status: 'Concept',
    description:
      'A concept for a modular AI platform that turns business data into prioritized recommendations across sales, marketing, finance and demand forecasting.',
    image: illoraArt,
    alt: 'Illustration of a person studying translucent forecasting charts above a city at dusk',
  },
  {
    id: 'pixwall',
    title: 'Pixwall',
    subtitle: 'Poster e-commerce platform',
    status: 'Planned product',
    description:
      'A responsive storefront for posters and personalized visual products.',
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Supabase'],
    image: pixwallArt,
    alt: 'Illustration of a sunlit studio wall covered in framed abstract sunset posters',
  },
  {
    id: 'creators',
    title: 'Creators',
    subtitle: 'Digital services initiative',
    status: 'In development',
    description:
      'A digital-services concept covering websites and landing pages, SEO, digital marketing and branding.',
    note: 'Includes posters, logos and promotional content made for social media and small businesses.',
    image: creatorsArt,
    alt: 'Illustration of two designers working at monitors in a studio with a cinema camera and softboxes',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'be-cse',
    degree: 'B.E. Computer Science and Engineering',
    institution: 'Sethu Institute of Technology',
    status: 'Second year completed',
  },
  {
    id: 'hsc',
    degree: 'Higher secondary education',
    institution: 'OCPM Girls Higher Secondary School, Madurai',
    status: 'Completed',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'tnwise-2025',
    title: 'TNWISE 2025',
    subtitle: 'Certificate of Appreciation',
    organization: 'TANCAM / Rajalakshmi Engineering College',
    recognition:
      'Participation in the TNWISE 2025 Hackathon under the theme Smart Assistive Technology.',
    date: '11 April 2025',
    image: '/images/certificates/tnwise-2025.webp',
    alt: 'TNWISE 2025 Certificate of Appreciation awarded to Kanimozhi M by TANCAM and Rajalakshmi Engineering College on 11 April 2025',
  },
  {
    id: 'edii-student-innovator',
    title: 'Student Innovator',
    subtitle: 'Certificate of Appreciation',
    organization:
      'Entrepreneurship Development and Innovation Institute (EDII-TN)',
    recognition: 'Nimirndhu Nil Hackathon, regional level bootcamp.',
    location: 'Madurai',
    date: '24 July 2026',
    image: '/images/certificates/edii-student-innovator.webp',
    alt: 'EDII-TN Student Innovator Certificate of Appreciation awarded to Kanimozhi M for the Nimirndhu Nil Hackathon in Madurai, dated 24 July 2026',
  },
  {
    id: 'science-day-2025',
    title: 'Science Day 2025',
    subtitle: 'Project Expo Recognition',
    organization: 'Sethu Institute of Technology',
    recognition: 'Lock Project Prize.',
    date: '28 September 2025',
    image: '/images/certificates/science-day-2025.webp',
    alt: 'Science Day 2025 Project Expo Lock Project Prize certificate awarded to M. Kanimozhi by Sethu Institute of Technology on 28 September 2025',
  },
];
