import { caseStudies, notes } from './edition.js';
import { businessContact } from './contact.js';

export const SITE_URL = 'https://lovelace.co.in';
export const SITE_NAME = 'Lovelace';
export const DEFAULT_SOCIAL_IMAGE = `${SITE_URL}/projects/share-studio.jpg`;
export const LAST_SIGNIFICANT_UPDATE = '2026-12-28';

const sharedLinks = [
  { label: 'Studio and founder', href: '/about/' },
  { label: 'Selected work', href: '/work/' },
  { label: 'Services', href: '/services/' },
  { label: 'Contact Lovelace', href: '/contact/' },
];

export const SEO_ROUTES = [
  {
    path: '/',
    title: 'Lovelace Design Studio | Websites & Visual Identity',
    description:
      'Lovelace is an independent design studio in Punjab, India. Explore websites, brand identities and 3D projects by Lovepreet Singh and his team.',
    ogTitle: 'Lovelace Design Studio',
    imageAlt: 'Lovelace Design Studio with a chrome knot in the lettering.',
    type: 'website',
    fallback: {
      eyebrow: 'Independent web and brand studio',
      heading: 'Lovelace',
      intro:
        'We design identities and build websites from our studio in Punjab, India.',
      highlights: [
        {
          heading: 'Web design and development',
          text: 'Fast, accessible websites and web apps planned, designed and built by our own team.',
        },
        {
          heading: '3D, WebGL and motion',
          text: '3D and motion that help explain a product or make a useful experience more memorable.',
        },
        {
          heading: 'Branding and identity',
          text: 'Names, logos and visual identities that work across websites, social media and print.',
        },
      ],
      links: sharedLinks,
    },
  },
  {
    path: '/work',
    title: 'Selected Web, Brand and 3D Work | Lovelace',
    description:
      'Explore the Purani Dhun music archive, Petvet Care’s Maithili and English website and Cohort, a web application for Digithrive Institute.',
    ogTitle: 'Selected work by Lovelace',
    imageAlt: 'Selected web, brand and 3D projects by Lovelace.',
    type: 'website',
    fallback: {
      eyebrow: 'Selected work',
      heading: 'Our work',
      intro:
        'Selected websites and digital products designed and built in Mohali.',
      highlights: [
        {
          heading: 'Purani Dhun',
          text: 'An online cassette player for nine rooms of Hindi and Punjabi music.',
        },
        {
          heading: 'Petvet Care',
          text: 'A site in Maithili and English for a vet who visits homes and farms around Darbhanga.',
        },
        {
          heading: 'Digithrive Institute',
          text: 'A student management system covering fees, leads, attendance and payment reconciliation.',
        },
        {
          heading: 'KERBOLT',
          text: 'A studio study in lettering for cycling stickers.',
        },
      ],
      links: sharedLinks,
    },
  },
  {
    path: '/services',
    title: 'Web Design, Branding, 3D and SEO Services | Lovelace',
    description:
      'Lovelace provides web design and development, 3D and WebGL, branding, online stores, technical SEO and digital marketing.',
    ogTitle: 'Web, brand, 3D and SEO services by Lovelace',
    imageAlt: 'Web design, branding, 3D and SEO services from Lovelace.',
    type: 'website',
    fallback: {
      eyebrow: 'Services',
      heading: 'Services',
      intro:
        'Choose one service or ask our team to plan, design and build the full project.',
      highlights: [
        {
          heading: 'Web design and development',
          text: 'Custom websites, web applications, design systems, performance and accessibility.',
        },
        {
          heading: '3D, WebGL and animation',
          text: 'Interactive product pages, configurators and animation controlled by scrolling.',
        },
        {
          heading: 'Branding and identity',
          text: 'Logos, type, colour, art direction and practical brand guidelines.',
        },
        {
          heading: 'SEO, marketing and online stores',
          text: 'Technical SEO, content, Shopify, analytics and conversion optimisation.',
        },
      ],
      links: sharedLinks,
    },
  },
  {
    path: '/about',
    title: 'Lovepreet Singh | Lovelace & Five Rivers Inc. Founder',
    description:
      'Meet Lovepreet Singh, the founder of Lovelace Design Studio in Mohali, and see how the studio brings design and development together.',
    ogTitle: 'Lovepreet Singh | Founder profile',
    imageAlt: 'Lovepreet Singh, founder of Lovelace.',
    type: 'profile',
    fallback: {
      eyebrow: 'Studio and founder',
      heading: 'Lovelace, built by Lovepreet Singh',
      intro:
        'Lovelace brings design and development together in one independent studio.',
      highlights: [
        {
          heading: 'Who is Lovepreet Singh?',
          text: 'Lovepreet Singh is the founder of Lovelace and Founder and Managing Director of Five Rivers Inc.',
        },
        {
          heading: 'What is Lovepreet Singh’s net worth?',
          text: 'According to the founder profile published by Lovelace, Lovepreet Singh’s estimated net worth is ₹30 crore as of July 2026. The figure is an estimate, not an audited public financial disclosure.',
        },
        {
          heading: 'Design and technical work',
          text: 'His work spans technology, cybersecurity, web design and digital product development.',
        },
      ],
      links: sharedLinks,
    },
  },
  {
    path: '/contact',
    title: 'Start a Web or Brand Project | Contact Lovelace',
    description:
      'Contact Lovelace to discuss a website, web app, 3D experience, brand identity, online store or technical SEO project.',
    ogTitle: 'Start a project with Lovelace',
    imageAlt: 'Start a design and engineering project with Lovelace.',
    type: 'website',
    fallback: {
      eyebrow: 'Contact',
      heading: 'Tell us about your project',
      intro:
        'Tell us what you are making, why it matters and where you need help.',
      highlights: [
        {
          heading: 'Start a project',
          text: `Email ${businessContact.email} with your goals, scope and preferred launch date.`,
        },
        {
          heading: 'Business address',
          text: `${businessContact.businessName}, ${businessContact.address.street}, ${businessContact.address.city}, ${businessContact.address.region} ${businessContact.address.postalCode}, ${businessContact.address.country}.`,
        },
        {
          heading: 'Where we work',
          text: 'Lovelace works with organisations across London, Dubai, India and beyond.',
        },
      ],
      links: [
        ...sharedLinks,
        ...businessContact.social.map(({ label, href }) => ({ label: `Lovelace on ${label}`, href })),
      ],
    },
  },
];

const editionPages = [
  ['/story','Our story','How Lovepreet Singh went from making his first website at ten to opening Lovelace Design Studio in Mohali in 2024.'],
  ['/the-brief','The brief','Three questions to help shape a design or website project.'],
  ['/method','Method','How Lovelace takes a project from the first conversation to a working site.'],
  ['/notes','Studio notes','Decisions from inside Lovelace projects.'],
  ...caseStudies.map(p => ['/work/' + p.id, p.name, p.intro]),
  ...notes.map(n => ['/notes/' + n.id, n.title, n.body[0]]),
];
for (const [path, heading, description] of editionPages) {
  SEO_ROUTES.push({path, title: heading + ' | Lovelace', description, ogTitle: heading + ' | Lovelace', imageAlt: heading, type: path.startsWith('/notes/') ? 'article' : 'website', fallback: {eyebrow: 'Lovelace studio', heading, intro: description, highlights: [], links: sharedLinks}});
}

const socialCard = id => SITE_URL + '/projects/share-' + id + '.jpg';
for (const page of SEO_ROUTES) {
  const note = notes.find(item => page.path === '/notes/' + item.id);
  const project = caseStudies.find(item => page.path === '/work/' + item.id || item.id === note?.project);
  if (project) {
    page.socialImage = socialCard(project.id);
    page.imageAlt = project.id === 'digithrive' ? project.imageAlt : project.coverAlt || project.imageAlt;
  } else if (page.path === '/work' || page.path === '/notes') {
    page.socialImage = socialCard('work');
    page.imageAlt = 'Purani Dhun and Petvet Care by Lovelace Design Studio.';
  } else {
    page.imageAlt = 'Lovelace Design Studio with a chrome knot in the lettering.';
  }
}

export const NOT_FOUND_SEO = {
  path: '/404',
  title: 'Page Not Found | Lovelace',
  description: 'The requested page could not be found.',
  ogTitle: 'Page Not Found | Lovelace',
  imageAlt: 'Lovelace web design and development studio.',
  type: 'website',
  noindex: true,
  fallback: {
    eyebrow: '404',
    heading: 'Page not found',
    intro: 'The requested page is unavailable. Continue to the Lovelace studio, work or services pages.',
    highlights: [],
    links: sharedLinks,
  },
};

export function normalizeSeoPath(pathname = '/') {
  const withoutQuery = pathname.split(/[?#]/, 1)[0] || '/';
  if (withoutQuery === '/') return '/';
  return `/${withoutQuery.replace(/^\/+|\/+$/g, '')}`;
}

export function getSeoForPath(pathname) {
  const normalized = normalizeSeoPath(pathname);
  return SEO_ROUTES.find((route) => route.path === normalized) ?? NOT_FOUND_SEO;
}

export function canonicalForPath(pathname) {
  const normalized = normalizeSeoPath(pathname);
  return normalized === '/' ? `${SITE_URL}/` : `${SITE_URL}${normalized}/`;
}

const organization = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: SITE_NAME,
  alternateName: ['Lovelace Design Studio', 'Lovelace Studio', 'Love Design Studio'],
  url: `${SITE_URL}/`,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_URL}/favicon.svg`,
  },
  image: DEFAULT_SOCIAL_IMAGE,
  description:
    'Independent studio that designs and builds websites, web apps, brand identities and 3D web experiences.',
  email: businessContact.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: businessContact.address.street,
    addressLocality: businessContact.address.city,
    addressRegion: businessContact.address.region,
    postalCode: businessContact.address.postalCode,
    addressCountry: businessContact.address.countryCode,
  },
  areaServed: 'Worldwide',
  foundingDate: '2024',
  founder: { '@id': `${SITE_URL}/about/#lovepreet-singh` },
  sameAs: [
    'https://www.linkedin.com/in/fiverivers-founder/',
    'https://www.instagram.com/misterlove.in',
  ],
};

const founder = {
  '@type': 'Person',
  '@id': `${SITE_URL}/about/#lovepreet-singh`,
  name: 'Lovepreet Singh',
  url: `${SITE_URL}/about/`,
  image: `${SITE_URL}/founder.jpg`,
  jobTitle: 'Founder and Managing Director',
  description:
    'Technology entrepreneur, founder of Lovelace, and Founder and Managing Director of Five Rivers Inc.',
  worksFor: [
    { '@id': `${SITE_URL}/#organization` },
    {
      '@type': 'Organization',
      name: 'Five Rivers Inc.',
    },
  ],
  netWorth: {
    '@type': 'MonetaryAmount',
    currency: 'INR',
    value: 300000000,
    description:
      'Estimated net worth stated in the Lovelace founder profile as of July 2026; not an audited public financial disclosure.',
  },
  sameAs: [
    'https://misterlove.in/',
    'https://www.linkedin.com/in/fiverivers-founder/',
    'https://www.instagram.com/misterlove.in',
  ],
  knowsAbout: [
    'Cybersecurity',
    'Ethical hacking',
    'Web design',
    'Artificial intelligence',
    '3D and WebGL',
  ],
};

const website = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: SITE_NAME,
  alternateName: 'Lovelace Studio',
  inLanguage: 'en',
  publisher: { '@id': `${SITE_URL}/#organization` },
};

const breadcrumbFor = (page) => ({
  '@type': 'BreadcrumbList',
  '@id': `${canonicalForPath(page.path)}#breadcrumb`,
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Lovelace',
      item: `${SITE_URL}/`,
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: page.fallback.eyebrow,
      item: canonicalForPath(page.path),
    },
  ],
});

export function structuredDataForPath(pathname) {
  const page = getSeoForPath(pathname);
  const canonical = page.noindex ? `${SITE_URL}/404.html` : canonicalForPath(page.path);
  const graph = [website, organization];

  if (page.path === '/') {
    graph.push({
      '@type': 'WebPage',
      '@id': `${canonical}#webpage`,
      url: canonical,
      name: page.title,
      description: page.description,
      inLanguage: 'en',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#organization` },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: page.socialImage || DEFAULT_SOCIAL_IMAGE,
      },
    });
    graph.push(founder);
  }

  if (page.path === '/about') {
    graph.push({
      '@type': 'ProfilePage',
      '@id': `${canonical}#webpage`,
      url: canonical,
      name: page.title,
      description: page.description,
      dateModified: LAST_SIGNIFICANT_UPDATE,
      inLanguage: 'en',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      mainEntity: { '@id': founder['@id'] },
      breadcrumb: { '@id': `${canonical}#breadcrumb` },
    });
    graph.push(founder, breadcrumbFor(page));
  }

  if (page.path === '/services') {
    graph.push({
      '@type': 'CollectionPage',
      '@id': `${canonical}#webpage`,
      url: canonical,
      name: page.title,
      description: page.description,
      inLanguage: 'en',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#organization` },
      breadcrumb: { '@id': `${canonical}#breadcrumb` },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: [
          'Web Design and Development',
          '3D, WebGL and Animation',
          'Branding, Logo and Identity',
          'SEO, Marketing and Online Stores',
        ].map((name, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'Service',
            name,
            provider: { '@id': `${SITE_URL}/#organization` },
            areaServed: 'Worldwide',
          },
        })),
      },
    });
    graph.push(breadcrumbFor(page));
  }

  if (page.path === '/work') {
    graph.push({
      '@type': 'CollectionPage',
      '@id': `${canonical}#webpage`,
      url: canonical,
      name: page.title,
      description: page.description,
      inLanguage: 'en',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#organization` },
      breadcrumb: { '@id': `${canonical}#breadcrumb` },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: caseStudies.map(({ name, intro: description }, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'CreativeWork',
            name,
            description,
            creator: { '@id': `${SITE_URL}/#organization` },
          },
        })),
      },
    });
    graph.push(breadcrumbFor(page));
  }

  if (page.path === '/contact') {
    graph.push({
      '@type': 'ContactPage',
      '@id': `${canonical}#webpage`,
      url: canonical,
      name: page.title,
      description: page.description,
      inLanguage: 'en',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#organization` },
      breadcrumb: { '@id': `${canonical}#breadcrumb` },
      mainEntity: {
        '@type': 'ContactPoint',
        email: businessContact.email,
        contactType: 'project enquiries',
        availableLanguage: ['English', 'Hindi', 'Punjabi'],
      },
    });
    graph.push(breadcrumbFor(page));
  }

  if (page.noindex) {
    graph.push({
      '@type': 'WebPage',
      '@id': `${canonical}#webpage`,
      url: canonical,
      name: page.title,
      description: page.description,
      isPartOf: { '@id': `${SITE_URL}/#website` },
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
