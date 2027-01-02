// These values match the existing studio inbox. Never pass a query string
// through to the inbox or turn a visitor's text into a URL.
export const commissions = {
  'web-design-mohali': {
    type: 'Website',
    cta: 'Discuss a website',
    title: 'Build a new website',
    start: 'Does the vet come to my village? On Petvet Care you can check the area Dr Singh covers and send him your location.',
    cost: 'A page that leads to a phone call costs less than one that handles appointments and deposits. We can quote for those separately.',
    prompt: 'What should a customer know or be able to do on their first visit?',
    example: 'We run a clinic in Ludhiana. People keep calling to ask which areas we cover. We’d like them to check their address and request a home visit.',
  },
  branding: {
    type: 'Visual identity',
    cta: 'Discuss a new identity',
    title: 'Create a visual identity',
    start: 'For a new coffee roaster, we could try the lettering on the smallest bag and the shop sign before settling on a mark. You would get logo files, colours, type choices and a guide to using them.',
    cost: 'Keeping your name narrows the work. Naming, illustrations and a full set of packaging layouts each need their own time. We can quote for the first items you need to print.',
    prompt: 'What do you sell? Where will people see the name or logo first?',
    example: 'We’re opening a coffee shop in April. We have a name and need the sign, cups and takeaway bags to look like they belong together.',
  },
  '3d-websites': {
    type: '3D & motion',
    cta: 'Discuss a 3D feature',
    title: 'Let buyers rotate a product',
    start: 'Which angle would you show a buyer in person? We can start with one product and let them turn it on their phone.',
    cost: 'A usable model saves preparation time. Building one from photographs, animating moving parts or matching several materials changes the fee.',
    prompt: 'What should someone be able to see or move? Mention any photos, drawings or 3D files you already have.',
    example: 'We make folding bicycles. Customers ask how the hinge works. We have drawings and a short video of the fold.',
  },
  shopify: {
    type: 'Online shop',
    cta: 'Discuss your shop',
    title: 'Improve my online shop',
    start: 'For a shop with steady traffic, we can follow one product from search to checkout on a phone. If the size guide is hard to find, that page may be the right place to begin.',
    cost: 'A change to a product page is a smaller job than moving a catalogue. The number of variants, existing apps and fulfilment setup affect a store estimate.',
    prompt: 'Share a shop or product link. Where do shoppers tend to stop or ask for help?',
    example: 'We sell shirts on Shopify. Customers message us for measurements before ordering. Can you look at the fit guide on our product pages?',
  },
  'product-launches': {
    type: 'Product launch',
    cta: 'Plan a product launch',
    title: 'Launch a product',
    start: 'A furniture maker could launch with one chair, three finishes and a request for a quote. The showroom gets the chosen wood and fabric with the customer’s message.',
    cost: 'A finish selector needs fewer rules than a tool that checks stock, adjusts the price or sends a parts list to a dealer. We can separate those items in the estimate.',
    prompt: 'What are you launching, which choices does a buyer make and when do you need it ready?',
    example: 'We’re taking a new chair to a trade fair in March. Buyers should be able to compare fabrics and send their choice to our showroom.',
  },
  'art-direction': {
    type: 'Art direction',
    cta: 'Plan a collection',
    title: 'Show a new collection',
    start: 'For a jeweller, we could pair a close view of each setting with a portrait that shows the scale. A buyer saves a few favourites and asks to see them together in the showroom.',
    cost: 'Working with an existing shoot is one scope. Planning a new shoot, producing print layouts or connecting appointments to a calendar adds work.',
    prompt: 'How many pieces will you show? Tell us what’s photographed and where you want people to see the collection.',
    example: 'We have twelve pieces for our winter collection and a folder of photographs. We’d like stylists to shortlist pieces before a viewing.',
  },
  'product-finders': {
    type: 'Product finder',
    cta: 'Discuss a product finder',
    title: 'Help buyers choose a product',
    start: 'A fragrance counter might begin with the smells someone likes and end with two samples to try. We can turn that conversation into a short guide inside an existing shop.',
    cost: 'A shortlist based on a few answers is a good first version. Live stock, regional catalogues and cart connections change the estimate.',
    prompt: 'Which products do buyers find hard to choose between? What do you usually ask them?',
    example: 'We sell eight blends of tea. People ask which one to try without milk. Could we suggest two sample packs from their answers?',
  },
  'web-application': {
    type: 'Web application',
    cta: 'Discuss a web app',
    title: 'Build a tool for my team',
    start: 'Which detail do you enter twice? In Cohort, staff can match a fee payment to a student and see what’s still due on the same record.',
    cost: 'The estimate depends on who needs access, how many records you have and which systems we need to connect.',
    prompt: 'Which task takes your team too long? Tell us who does it and what they use today.',
    example: 'We track classes in one spreadsheet and fees in another. We need a single place to check a student’s payment history.',
  },
};

export const caseEnquiries = {
  'safe-ride': {
    service: 'web-application',
    cta: 'Discuss a computer vision project',
    question: 'What should your camera footage help you review?',
    body: 'Tell us what you need to detect, and how a human operator would review flagged events.',
    prompt: 'What should the system detect, and what information does the reviewer need?',
  },
  'purani-dhun': {
    service: 'web-design-mohali',
    question: 'How do people search your collection?',
    body: 'Tell us about something people often look for and the words they use to describe it.',
    prompt: 'What do people remember when they can’t recall a title?',
    example: 'We have a collection of family photographs. People remember the village or the occasion, but rarely the year. Could they browse by place?',
  },
  petvet: {
    service: 'web-design-mohali',
    question: 'Do you visit customers at home?',
    body: 'Tell us where you work and how you arrange a visit today. We’ll start with the questions people ask on that first call.',
    prompt: 'Which areas do you cover, and what do people ask before booking?',
    example: 'We offer physiotherapy at home in Mohali. People phone to check if we cover their sector. Could they look it up and request a visit?',
  },
  'petvet-art': {
    service: '3d-websites',
    prompt: 'What part of your space would you like people to explore?',
    example: 'We run a farm stay. Could visitors look around the courtyard and see which rooms open onto it? We have photos and floor plans.',
  },
  digithrive: {
    service: 'web-application',
    question: 'Which spreadsheet does your team open every morning?',
    body: 'Walk us through one entry, from the person who makes it to the person who checks it.',
    prompt: 'Which entry does your team make in two places?',
  },
  misterlove: {
    service: 'web-design-mohali',
    cta: 'Discuss an editorial site',
    question: 'What would you like people to read first?',
    body: 'Send us a few pieces of your writing and tell us who reads them. We can plan the first page together.',
    prompt: 'Where should someone new to your writing begin?',
    example: 'I write about Indian cinema. Can readers start with a film they know and find all my essays about it?',
  },
  kerbolt: {
    service: 'branding',
    question: 'Where will your logo have to earn its place?',
    body: 'A photo of a bag, a label or a shopfront gives us a useful first brief.',
  },
  'site-review': {
    service: 'web-design-mohali',
    cta: 'Send us a page',
    title: 'Improve an existing site',
    start: 'Send us the page your customers get stuck on. We’ll try the same task on a phone and a computer and show you where we’d start.',
    cost: 'We can quote for that page first. If the problem starts earlier, we’ll explain why before you commit to a bigger change.',
    prompt: 'What’s the page address, and where do people get stuck?',
    example: 'Our menu is at example.com/menu. Customers keep calling to ask about allergens, even though we list them. Can you check how it reads on a phone?',
  },
};

export const enquiryFor = (service, project) =>
  '/contact/?service=' + service + (project ? '&project=' + project : '');

export function enquiryContext(search) {
  const params = new URLSearchParams(search);
  const service = params.get('service');
  if (!Object.hasOwn(commissions, service)) return null;
  const project = params.get('project');
  const context = Object.hasOwn(caseEnquiries, project) && caseEnquiries[project];
  return context?.service === service ? { ...commissions[service], ...context } : commissions[service];
}
