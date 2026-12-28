import { caseStudies } from './edition';
/* ============================================================
   Single source of truth for all Lovelace content.
   Edit copy, services, work and founder details here.
   ============================================================ */

import { businessContact } from './contact.js';

export const site = {
  name: 'Lovelace',
  short: 'Lovelace',
  est: '2024',
  locations: ['London', 'Dubai', 'India'],
  ...businessContact,
};

export const nav = [
  { label: 'Work', to: '/work' },
  { label: 'Studio', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Notes', to: '/notes' },
];

/* ---------- Services ---------- */
export const services = [
  {
    id: 'web',
    title: 'Websites & digital products',
    summary: 'A customer looking for a vet and a registrar checking a fee payment need very different screens. We start with the task, then draw the shortest route through it.',
    scope: 'Website design, development, content management and web apps',
    example: ['Digithrive Institute', '/work/digithrive', 'cohort'],
  },
  {
    id: 'brand',
    title: 'Visual identity',
    summary: 'We try the lettering where it will live. For a cycling brand, that meant finding a wordmark you could still read on a sticker stuck to a frame bag.',
    scope: 'Naming, logos, typography, colour and brand guidelines',
    example: ['KERBOLT', '/work/kerbolt', 'kerbolt'],
  },
  {
    id: '3d',
    title: '3D & motion',
    summary: 'We build scenes you can explore in a browser. For Petvet Care, we put the animals in a courtyard so you could see at a glance that the vet makes house calls.',
    scope: '3D websites, WebGL, product configurators and animation',
    example: ['Petvet Care', '/work/petvet', 'courtyard'],
  },
  {
    id: 'grow',
    title: 'Online shops & search',
    summary: 'We plan how people find a product, compare options and check out on a phone. If you already have a shop, we can review where orders fall through.',
    scope: 'Shopify, technical SEO, analytics and campaign pages',
  },
];

/* ---------- Selected work (Purani Dhun, Petvet Care & Digithrive are real, shipped builds; the rest are samples) ---------- */
const stickerProject = caseStudies.find((study) => study.id === 'kerbolt');
export const projects = [
  {
    id: stickerProject.id,
    index: '01',
    title: stickerProject.name,
    year: '2026',
    category: stickerProject.discipline,
    blurb: stickerProject.intro,
    tags: stickerProject.facts,
    imageAlt: stickerProject.imageAlt,
    note: 'Featured project · 2026',
  },
  {
    id: 'purani-dhun',
    index: '02',
    title: 'Purani Dhun',
    category: 'Web · Generative',
    year: '2026',
    blurb:
      'A listening room for 369 old Hindi and Punjabi records, sorted into nine rooms. There is not one photograph on the site: each song draws its own rangoli, and the rings turn while the record plays.',
    tags: ['Generative SVG', 'Vanilla JS', 'YouTube API', 'Devanagari type'],
    accent: '#00887c',
    visual: 'rangoli',
    live: { label: 'puranidhun.in', href: 'https://puranidhun.in' },
    note: 'Featured build · 2026',
  },
  {
    id: 'petvet',
    index: '03',
    title: 'Petvet Care',
    category: 'Web · 3D',
    year: '2026',
    blurb:
      'A friendly 3D website for a veterinary doctor who makes home visits in Darbhanga. Visitors can explore the animated courtyard and book a visit on WhatsApp.',
    tags: ['React 19', 'Three.js / R3F', '3D', 'Local business'],
    accent: '#FF8A00',
    visual: 'petvet',
    note: 'Featured build · 2026',
  },
  {
    id: 'digithrive',
    index: '04',
    title: 'Digithrive Institute',
    category: 'Web App · CRM',
    year: '2026',
    blurb:
      'A student management system for a digital marketing institute. It brings students, fees, payment plans, leads, attendance and Razorpay reconciliation into one dashboard.',
    tags: ['React 19', 'Web app', 'Fintech UX', 'Dashboards'],
    accent: '#1e37f0',
    visual: 'cohort',
    note: 'Featured build · 2026',
  },
  {
    id: 'meridian',
    index: '05',
    title: 'Meridian Capital',
    category: 'Web · Brand',
    year: '2025',
    blurb: 'A calm, clear website for a wealth management platform that makes complex information easier to understand.',
    tags: ['Design system', 'Next.js', 'Headless CMS'],
    accent: '#1e37f0',
  },
  {
    id: 'kintsugi',
    index: '06',
    title: 'Kintsugi Studio',
    category: '3D · WebGL',
    year: '2025',
    blurb: 'A 3D portfolio where each project comes together as the visitor scrolls.',
    tags: ['Three.js', 'GSAP', 'Motion'],
    accent: '#0e0f12',
  },
  {
    id: 'aster',
    index: '07',
    title: 'Aster Botanics',
    category: 'Online store',
    year: '2024',
    blurb: 'A Shopify store with a strong editorial style and a simpler path from browsing to buying.',
    tags: ['Shopify', 'CRO', 'Brand'],
    accent: '#1e37f0',
  },
  {
    id: 'halcyon',
    index: '08',
    title: 'Halcyon Festival',
    category: 'Web · Identity',
    year: '2024',
    blurb: 'A visual identity and ticketing website built to handle a busy festival launch.',
    tags: ['Identity', 'Web app', 'Animation'],
    accent: '#0e0f12',
  },
  {
    id: 'volt',
    index: '09',
    title: 'Volt Mobility',
    category: 'Web · Product',
    year: '2025',
    blurb: 'A product website for an electric vehicle startup, with clear technical details and considered motion.',
    tags: ['React', 'Motion', 'SEO'],
    accent: '#1e37f0',
  },
  {
    id: 'atlas',
    index: '10',
    title: 'Atlas Labs',
    category: 'Web · 3D',
    year: '2024',
    blurb: 'An interactive product page for a hardware company, rendered in real time with WebGL.',
    tags: ['React Three Fiber', 'Shaders', 'Three.js'],
    accent: '#0e0f12',
  },
];

/* ---------- Process (encodes a real sequence: how Lovelace works) ---------- */
export const process = [
  {
    step: '01',
    title: 'The conversation',
    body: 'Show us how someone uses your site today, or how you handle an enquiry without one. We’ll agree on what needs to change and send you a scope, a fee and a timetable.',
  },
  {
    step: '02',
    title: 'The first sketch',
    body: 'We put your words and images on a few key screens. You can see what comes first, try the navigation and tell us what feels wrong before we build the rest.',
  },
  {
    step: '03',
    title: 'A working version',
    body: 'We send you a private preview. Try it on your phone. Ask a colleague to find a product or book a visit. We use what you both notice to refine the build.',
  },
  {
    step: '04',
    title: 'Launch',
    body: 'We check forms, links, keyboard navigation and load times across devices. Once you approve the site, we publish it and walk you through making updates.',
  },
];

/* ---------- Stats ---------- */
export const stats = [
  { value: 'Top 100', label: 'Ethical hackers worldwide' },
  { value: '3', label: 'Continents · LDN · DXB · IND' },
  { value: '15+', label: 'Cyber cases resolved' },
  { value: '2030', label: 'The long term business goal' },
];

/* ---------- Founder ---------- */
export const founder = {
  name: 'Lovepreet Singh',
  role: 'Founder & Managing Director',
  short: 'Founder',
  photo: import.meta.env.BASE_URL + 'founder.jpg', // resolves at any base (GitHub Pages subfolder or root); place file at public/founder.jpg
  // Pulled from public profiles. Verify or edit before launch.
  bio: [
    'Lovepreet made his first website at ten. His early work in cybersecurity taught him to look closely at what happens behind a screen.',
    'In 2024 he founded Lovelace, a studio where the people drawing the pages also have a hand in how they work. He is also the founder and managing director of Five Rivers Inc.',
  ],
  netWorth: {
    value: '₹30 crore',
    asOf: 'July 2026',
    statement:
      'According to the founder profile published by Lovelace, Lovepreet Singh’s estimated net worth is ₹30 crore as of July 2026.',
    disclosure:
      'The figure is an estimate and is not an audited public financial disclosure.',
  },
  awards: [
    'Microsoft MVP',
    'Fortune 40 Under 40',
    'Guinness World Records',
    'Limca Book of Records',
    'Bharat Yuva Award',
    'Young Achievers Award',
  ],
  quote:
    'A great website should be easy to use, fast to load and dependable. If people notice the technology more than the experience, we have missed the point.',
};

/* ---------- Capabilities marquee ---------- */
export const capabilities = [
  'Web Design', 'WebGL', 'Brand Identity', 'Three.js', 'UI/UX', 'Motion',
  'Shopify', 'SEO', 'Design Systems', 'Frontend', 'Art Direction', 'Performance',
];

/* ---------- Founder "in the room" gallery (About page) ---------- */
export const founderGallery = [
  { src: 'media/g-keynote.jpg', caption: 'SecurityVerse 2025 keynote' },
  { src: 'media/g-boardroom.jpg', caption: 'Boardroom strategy session' },
  { src: 'media/g-government.jpg', caption: 'Government engagement' },
  { src: 'media/g-advisory.jpg', caption: 'One to one advisory' },
  { src: 'media/g-dinner.jpg', caption: 'Partnerships, worldwide' },
  { src: 'media/g-desk.jpg', caption: 'Heads down, building' },
];
