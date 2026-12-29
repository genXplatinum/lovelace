import { caseStudies, notes } from './edition.js';
import { businessContact } from './contact.js';

export const SITE_URL = 'https://lovelace.co.in';
export const SITE_NAME = 'Lovelace Design Studio';
const card = id => SITE_URL + '/share/share-' + id + '.jpg';
export const DEFAULT_SOCIAL_IMAGE = card('studio');

function route(path, name, title, description, art, imageAlt, kind = 'WebPage') {
  return {
    path, name, title, description, socialImage: card(art), imageAlt, kind,
    ogTitle: path === '/' ? SITE_NAME : name + ' | Lovelace',
    type: path.startsWith('/notes/') ? 'article' : 'website',
  };
}

export const SEO_ROUTES = [
  route('/', 'Lovelace', 'Lovelace Design Studio | Web Design & Branding in Mohali',
    'Lovelace is an independent studio in Mohali, Punjab. We design visual identities and build websites, web apps and interactive 3D experiences.',
    'studio', 'Lovelace Design Studio with a chrome knot in place of the letter o.'),
  route('/work', 'Selected work', 'Selected Websites, Apps & Identities | Lovelace',
    'Play a cassette with Purani Dhun, visit the Petvet Care courtyard and see how Digithrive Institute manages student records in Cohort.',
    'work', 'A Purani Dhun cassette beside an illustrated Petvet Care postcard.', 'CollectionPage'),
  route('/services', 'Design and development services', 'Web Design, Brand Identity & 3D Services | Lovelace',
    'Work with Lovelace on a website, visual identity, web application or online shop. See examples of our work in 3D, motion and technical SEO.',
    'services', 'What we make at Lovelace, with the studio’s green chrome sculpture.', 'CollectionPage'),
  route('/about', 'The studio', 'About Lovelace Design Studio & Founder Lovepreet Singh',
    'Meet Lovepreet Singh and the team behind Lovelace. We design and build websites in Mohali for clients across India, London and Dubai.',
    'about', 'The Lovelace team at a meeting table.', 'AboutPage'),
  route('/contact', 'Start a project', 'Contact Lovelace Design Studio | Start a Project',
    'Send a project enquiry to our Mohali studio. Tell us what you would like to make, share a link or ask a question in English, Hindi or Punjabi.',
    'contact', 'Start a project with Lovelace. Email ceo@lovelace.co.in.', 'ContactPage'),
  route('/story', 'Our story', 'How Lovelace Began | Lovepreet Singh’s Story',
    'Lovepreet Singh made his first website at ten. Follow his path from studying commerce to opening Lovelace Design Studio in Mohali in 2024.',
    'story', 'Portrait of Lovepreet Singh, founder of Lovelace Design Studio.', 'AboutPage'),
  route('/the-brief', 'The brief', 'How to Write a Website Design Brief | Lovelace',
    'Three questions to answer before starting a website. Who will use it, what should they be able to do and what materials do you already have?',
    'the-brief', 'Three questions for a website brief on a sheet of paper.'),
  route('/method', 'How we work', 'Our Web Design Process, from Sketch to Launch | Lovelace',
    'See how we agree on a scope and fee, sketch the first screens, share a working preview and check a website before it goes live.',
    'method', 'How we work, with the three loops of the Lovelace studio mark.'),
  route('/notes', 'Studio notes', 'Notes on Web Design & Interaction | Lovelace',
    'Read the design decisions behind our work, from the moving tape in Purani Dhun to the Mithila courtyard on the Petvet Care homepage.',
    'notes', 'The cassette and illustrated courtyard featured in Studio notes.', 'CollectionPage'),
];

const projectCopy = {
  'purani-dhun': ['Purani Dhun | Music Archive Website by Lovelace',
    'How we made a collection of Hindi and Punjabi songs playable in a browser, with nine listening rooms and a cassette that turns as you listen.',
    'A Purani Dhun cassette on a teal background.'],
  petvet: ['Petvet Care | Maithili & English Website by Lovelace',
    'A bilingual website for Dr. Rajpal Singh in Darbhanga. A Mithila courtyard welcomes families, with a direct way to request a home visit.',
    'Petvet Care postcard with a cow, puppy and peacock in a Mithila courtyard.'],
  digithrive: ['Cohort | Student Management Software by Lovelace',
    'See how Cohort helps Digithrive Institute track student attendance and match each fee payment on a bank statement to an enrolment.',
    'The Cohort dashboard for Digithrive Institute.'],
  kerbolt: ['KERBOLT | Cycling Sticker Lettering by Lovelace',
    'A lettering study for two cycling stickers. The width of a bicycle frame bag and two colours of vinyl set the limits for the design.',
    'Yellow and red KERBOLT cycling stickers.'],
};
for (const {id, name} of caseStudies) {
  const [title, description, alt] = projectCopy[id];
  SEO_ROUTES.push(route('/work/' + id, name, title, description, id, alt));
}

const noteCopy = {
  'a-pattern-for-every-record': ['How Much Tape Is Left? | Purani Dhun Design Notes',
    'How a cassette’s two reels became a way to see how much of a song remains in the Purani Dhun music archive.',
    'tape-note', 'A Purani Dhun cassette next to the question “How much tape is left?”'],
  'a-door-into-the-courtyard': ['A Door into the Courtyard | Petvet Care Design Notes',
    'Why the first thing you see on a vet’s website in Darbhanga is a Mithila courtyard, and what it tells families about booking a home visit.',
    'courtyard-note', 'A Mithila courtyard on a Petvet Care postcard.'],
};
for (const {id, title} of notes) {
  SEO_ROUTES.push(route('/notes/' + id, title, ...noteCopy[id]));
}

export const NOT_FOUND_SEO = {
  ...route('/404', 'Page not found', 'Page Not Found | Lovelace', 'The requested page could not be found.',
    'studio', 'Lovelace Design Studio.'),
  noindex: true,
};

export function normalizeSeoPath(pathname = '/') {
  const path = pathname.split(/[?#]/, 1)[0] || '/';
  return '/' + path.replace(/^\/+|\/+$/g, '');
}

export function getSeoForPath(pathname) {
  const path = normalizeSeoPath(pathname);
  return SEO_ROUTES.find(page => page.path === path) ?? NOT_FOUND_SEO;
}

export function canonicalForPath(pathname) {
  const path = normalizeSeoPath(pathname);
  return SITE_URL + path + (path === '/' ? '' : '/');
}

const ref = id => ({ '@id': id });
const home = SITE_URL + '/';
const studio = ref(home + '#organization');
const website = ref(home + '#website');
const founder = ref(home + 'about/#lovepreet-singh');
const contact = {
  '@type': 'ContactPoint', contactType: 'project enquiries', url: home + 'contact/',
  email: businessContact.email, availableLanguage: ['English', 'Hindi', 'Punjabi'],
};
const address = businessContact.address;
const brand = {
  '@type': 'Organization', ...studio, url: home, name: SITE_NAME, alternateName: 'Lovelace',
  legalName: businessContact.businessName, logo: { '@type': 'ImageObject', url: home + 'logo.png', width: 512, height: 512 },
  image: DEFAULT_SOCIAL_IMAGE, email: businessContact.email, contactPoint: contact, founder, foundingDate: '2024',
  address: {
    '@type': 'PostalAddress', streetAddress: address.street, addressLocality: address.city,
    addressRegion: address.region, postalCode: address.postalCode, addressCountry: address.countryCode,
  },
};
const person = {
  '@type': 'Person', ...founder, name: 'Lovepreet Singh', url: home + 'about/',
  image: home + 'projects/studio-portrait.webp', jobTitle: 'Founder & Managing Director', worksFor: studio,
  sameAs: ['https://misterlove.in/', ...businessContact.social.map(item => item.href)],
};
const itemList = items => ({
  '@type': 'ItemList', itemListElement: items.map((item, index) => ({'@type':'ListItem', position:index + 1, item})),
});

export function structuredDataForPath(pathname) {
  const page = getSeoForPath(pathname);
  if (page.noindex) return {'@context':'https://schema.org','@graph':[]};
  const url = canonicalForPath(page.path);
  const image = {'@type':'ImageObject', url:page.socialImage, width:1200, height:630, caption:page.imageAlt};
  const current = {
    '@type': page.kind, '@id': url + '#webpage', url, name: page.title, description: page.description,
    inLanguage: 'en-GB', isPartOf: website, publisher: studio, primaryImageOfPage: image,
  };
  const graph = [
    {'@type':'WebSite', ...website, url:home, name:SITE_NAME, alternateName:'Lovelace', inLanguage:'en-GB', publisher:studio},
    brand, person, current,
  ];
  if (page.path !== '/') {
    const parent = page.path.slice(0, page.path.lastIndexOf('/'));
    const trail = [getSeoForPath('/'), ...(parent ? [getSeoForPath(parent)] : []), page];
    current.breadcrumb = ref(url + '#breadcrumb');
    graph.push({'@type':'BreadcrumbList', ...current.breadcrumb, itemListElement:trail.map((entry,i) => ({
      '@type':'ListItem', position:i+1, name:entry.name, item:canonicalForPath(entry.path),
    }))});
  }
  if (page.path === '/about' || page.path === '/story') current.about = [studio, founder];
  if (page.path === '/contact') current.mainEntity = contact;
  if (page.path === '/services') {
    current.mainEntity = itemList(['Websites & digital products','Visual identity','3D & motion','Online shops & search']
      .map(name => ({'@type':'Service', name, provider:studio})));
  }
  if (page.path === '/work' || page.path === '/notes') {
    current.mainEntity = itemList(SEO_ROUTES.filter(p => p.path.startsWith(page.path+'/')).map(p => ({
      '@type':p.type === 'article' ? 'Article' : 'CreativeWork', name:p.name, url:canonicalForPath(p.path),
      image:p.socialImage, creator:studio,
    })));
  }
  if (page.path.startsWith('/work/') || page.type === 'article') {
    current.mainEntity = {
      '@type': page.type === 'article' ? 'Article' : 'CreativeWork', name:page.name, url,
      ...(page.type === 'article' ? {headline:page.name, author:studio} : {creator:studio}),
      description:page.description, image, publisher:studio, mainEntityOfPage:ref(current['@id']),
    };
  }
  return {'@context':'https://schema.org','@graph':graph};
}
