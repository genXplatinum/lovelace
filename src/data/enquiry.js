// These values match the existing studio inbox. Never pass a query string
// through to the inbox or turn a visitor's text into a URL.
export const commissions = {
  'web-design-mohali': {
    type: 'Website',
    cta: 'Discuss a website',
    title: 'A site that gets enquiries',
    start: 'For a clinic, we might start with the treatments, the area covered and a booking request that reaches reception. If the team already uses a calendar, we can look at connecting it.',
    cost: 'A booking request takes less work than live availability, deposits and reminders. Tell us how you handle appointments now so we can price the right version.',
    prompt: 'Send your site address if you have one. What should a visitor be able to do more easily?',
    example: 'We run a clinic in Ludhiana. People keep calling to ask which areas we cover. We’d like them to check their address and request a home visit.',
  },
  branding: {
    type: 'Visual identity',
    cta: 'Discuss a new identity',
    title: 'A name and a visual identity',
    start: 'For a new coffee roaster, we could try the lettering on the smallest bag and the shop sign before settling on a mark. You would get logo files, colours, type choices and a guide to using them.',
    cost: 'Keeping your name narrows the work. Naming, illustrations and a full set of packaging layouts each need their own time. We can quote for the first items you need to print.',
    prompt: 'What do you sell? Where will people see the name or logo first?',
    example: 'We’re opening a coffee shop in April. We have a name and need the sign, cups and takeaway bags to look like they belong together.',
  },
  '3d-websites': {
    type: '3D & motion',
    cta: 'Discuss a 3D feature',
    title: 'A product people can turn in their hands',
    start: 'Start with one object. A buyer can turn it, look underneath or pull the parts apart. On a phone that cannot render the live scene, a sequence of still views can show the same angles.',
    cost: 'A usable model saves preparation time. Building one from photographs, animating moving parts or matching several materials changes the fee.',
    prompt: 'What should someone be able to see or move? Mention any photos, drawings or 3D files you already have.',
    example: 'We make folding bicycles. Customers ask how the hinge works. We have drawings and a short video of the fold.',
  },
  shopify: {
    type: 'Online shop',
    cta: 'Discuss your shop',
    title: 'An easier way to buy online',
    start: 'For a shop with steady traffic, we can follow one product from search to checkout on a phone. If the size guide is hard to find, that page may be the right place to begin.',
    cost: 'A change to a product page is a smaller job than moving a catalogue. The number of variants, existing apps and fulfilment setup affect a store estimate.',
    prompt: 'Share a shop or product link. Where do shoppers tend to stop or ask for help?',
    example: 'We sell shirts on Shopify. Customers message us for measurements before ordering. Can you look at the fit guide on our product pages?',
  },
  'product-launches': {
    type: 'Product launch',
    cta: 'Plan a product launch',
    title: 'A launch page with product options',
    start: 'A furniture maker could launch with one chair, three finishes and a request for a quote. The showroom gets the chosen wood and fabric with the customer’s message.',
    cost: 'A finish selector needs fewer rules than a tool that checks stock, adjusts the price or sends a parts list to a dealer. We can separate those items in the estimate.',
    prompt: 'What are you launching, which choices does a buyer make and when do you need it ready?',
    example: 'We’re taking a new chair to a trade fair in March. Buyers should be able to compare fabrics and send their choice to our showroom.',
  },
  'art-direction': {
    type: 'Art direction',
    cta: 'Plan a collection',
    title: 'A collection that leads to a viewing',
    start: 'For a jeweller, we could pair a close view of each setting with a portrait that shows the scale. A buyer saves a few favourites and asks to see them together in the showroom.',
    cost: 'Working with an existing shoot is one scope. Planning a new shoot, producing print layouts or connecting appointments to a calendar adds work.',
    prompt: 'How many pieces will you show? Tell us what’s photographed and where you want people to see the collection.',
    example: 'We have twelve pieces for our winter collection and a folder of photographs. We’d like stylists to shortlist pieces before a viewing.',
  },
  'product-finders': {
    type: 'Product finder',
    cta: 'Discuss a product finder',
    title: 'Help choosing the right product',
    start: 'A fragrance counter might begin with the smells someone likes and end with two samples to try. We can turn that conversation into a short guide inside an existing shop.',
    cost: 'A shortlist based on a few answers is a good first version. Live stock, regional catalogues and cart connections change the estimate.',
    prompt: 'Which products do buyers find hard to choose between? What do you usually ask them?',
    example: 'We sell eight blends of tea. People ask which one to try without milk. Could we suggest two sample packs from their answers?',
  },
  'web-application': {
    type: 'Web application',
    cta: 'Discuss a web app',
    title: 'A tool for your team',
    start: 'For an institute, a first version might let staff find a student, check what they owe and record a payment. We can map that task before planning the rest of the dashboard.',
    cost: 'The number of staff roles, records to bring across and systems to connect affects the build. A sample with all personal details removed helps us estimate it.',
    prompt: 'Which task takes your team too long? Tell us who does it and what they use today.',
    example: 'We track classes in one spreadsheet and fees in another. We need a single place to check a student’s payment history.',
  },
};

export const caseEnquiries = {
  'purani-dhun': ['web-design-mohali', 'What would you like people to find in your catalogue?', 'Tell us what you collect and how people look for it today. A few examples will help us plan the search.'],
  petvet: ['3d-websites', 'Could a visitor explore your space before they arrive?', 'Send a photograph or a link and tell us which part of the place you want them to remember.'],
  digithrive: ['web-application', 'Which spreadsheet does your team open every morning?', 'Describe one task your staff repeat. We can work out what a first version of the tool needs to do.'],
  misterlove: ['web-design-mohali', 'What would you like people to read first?', 'Send us a few pieces of your writing and tell us who reads them. We can plan the first page together.'],
  kerbolt: ['branding', 'Where will your logo have to earn its place?', 'A photo of a bag, a label or a shopfront gives us a useful first brief.'],
};

export const enquiryFor = id => '/contact/?service=' + id;
