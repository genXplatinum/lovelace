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
  { label: 'Work', to: '/work/' },
  { label: 'Studio', to: '/about/' },
  { label: 'Services', to: '/services/' },
  { label: 'Notes', to: '/notes/' },
];

/* ---------- Services ---------- */
export const services = [
  {
    id: 'web',
    page: '/services/web-design-mohali/',
    title: 'Websites & digital products',
    summary: 'A customer looking for a vet and a registrar checking a fee payment need very different screens. We start with the task, then draw the shortest route through it.',
    scope: 'Website design, development, content management and web apps',
    example: ['Digithrive Institute', '/work/digithrive/', 'cohort'],
  },
  {
    id: 'brand',
    page: '/services/branding/',
    title: 'Visual identity',
    summary: 'We test a name and its lettering at the sizes people will see them. For KERBOLT, we tried the width of a bike bag.',
    scope: 'Naming, logos, typography, colour and brand guidelines',
    example: ['KERBOLT study', '/work/kerbolt/', 'kerbolt'],
  },
  {
    id: '3d',
    page: '/services/3d-websites/',
    title: '3D & motion',
    summary: 'We build scenes you can explore in a browser. For Petvet Care, a painting opens into a 3D courtyard. The phone number is there before the animals load.',
    scope: '3D websites, WebGL, product configurators and animation',
    example: ['Petvet Care', '/work/petvet/', 'courtyard'],
  },
  {
    id: 'grow',
    page: '/services/shopify/',
    title: 'Online shops & search',
    summary: 'We plan how people find a product, compare options and check out on a phone. If you already have a shop, we can review where orders fall through.',
    scope: 'Shopify, technical SEO, analytics and campaign pages',
  },
  {
    "id": "product-launches",
    "page": "/services/product-launches/",
    "title": "Product launches & configurators",
    "summary": "Show the product in use. Let people try the finishes, compare options and take their choices to a dealer.",
    "scope": "Launch sites, finish selectors and downloadable build sheets",
    "edition": {
      "slug": "varro",
      "product": "Varro S1",
      "cta": "Choose a paint finish",
      "alt": "The orange Varro S1 coupé on a mountain road"
    }
  },
  {
    "id": "art-direction",
    "page": "/services/art-direction/",
    "title": "Art direction & lookbooks",
    "summary": "Plan the images, type and copy for a collection. Give buyers a way to save pieces and bring their shortlist to a fitting.",
    "scope": "Campaign concepts, shoot briefs, lookbooks and appointment flows",
    "edition": {
      "slug": "nayira",
      "product": "Nayira",
      "cta": "Explore the jewellery",
      "alt": "The Bagh emerald ring in a gold and diamond setting"
    }
  },
  {
    "id": "product-finders",
    "page": "/services/product-finders/",
    "title": "Product finders & guided shopping",
    "summary": "Turn the questions your best salesperson asks into a short guide that helps shoppers choose a product, size or sample.",
    "scope": "Shopping quizzes, recommendations, sample sets and cart design",
    "edition": {
      "slug": "lehra",
      "product": "Lehra Parfums",
      "cta": "Find a fragrance",
      "alt": "A woman holding citrus peel beside the Bitter Sun bottle from Lehra"
    }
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
    category: 'Web · Music',
    year: '2026',
    blurb:
      'Nine rooms of old Hindi and Punjabi songs, played on a cassette deck in the browser.',
    tags: ['Music archive', 'Interaction design', 'Web development'],
    accent: '#00887c',
    visual: 'tape',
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
      'A Maithili and English website for a vet in Darbhanga, with an illustrated courtyard, a 3D scene and home visits arranged on WhatsApp.',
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
    body: 'We send you a working preview link to review. Try it on your phone. Ask a colleague to find a product or book a visit. We use what you both notice to refine the build.',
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
