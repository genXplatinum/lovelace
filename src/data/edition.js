export const caseStudies = [
  {
    id: 'kerbolt',
    name: 'KERBOLT',
    discipline: 'Sticker design',
    hero: 'kerbolt',
    imageAlt: 'KERBOLT lettering on glossy yellow and vermilion vinyl stickers',
    headline: 'A sticker for the ride home.',
    intro: 'Two vinyl stickers for a cycling brand. One goes into every rider’s welcome pack, the other marks a night ride.',
    brief: 'A KERBOLT sticker has to be recognisable on a moving bike. We had the width of a frame bag to work with, and two different rides to distinguish.',
    decision: 'We drew the letters wide and kept the gaps tight. Black ink holds the word together on both colours of glossy vinyl. The yellow goes into the kit, the red goes out at night.',
    facts: ['Wordmark adaptation', 'Sticker design', 'Art direction'],
    palette: [
      { name: 'Sun Yellow', use: 'Frame bags and welcome packs', tone: 'yellow' },
      { name: 'Signal Red', use: 'Night rides and limited drops', tone: 'red' },
    ],
  },
  {
    id: 'purani-dhun',
    name: 'Purani Dhun',
    discipline: 'Music platform',
    hero: 'sleeve',
    coverAlt: 'A terracotta record sleeve and a black vinyl record for Purani Dhun',
    image: 'purani-screen',
    imageAlt:
      'The Purani Dhun music player with its rangoli and cassette controls',
    caption:
      'The listening room, with a rangoli drawn for the record on the deck.',
    headline: 'Every record draws a rangoli.',
    intro:
      '369 Hindi and Punjabi records, arranged into nine listening rooms. Each song sets a different pattern in motion.',
    brief:
      'The collection begins in familiar places. A barber’s shop, the back of a bus, a wedding. We wanted finding a song to feel like walking into one of those rooms.',
    decision:
      'Each recording supplies the seed for its own rangoli. The rings turn as the song plays. Cassette-style keys keep the controls familiar, and Devanagari and Roman titles sit together on the deck.',
    facts: ['Generative identity', 'Interaction design', 'Web development'],
    live: 'https://puranidhun.in/',
  },
  {
    id: 'petvet',
    name: 'Petvet Care',
    discipline: '3D website',
    hero: 'field',
    coverAlt: 'Petvet Care booklet and an illustration of the courtyard',
    image: 'petvet-screen',
    imageAlt:
      'Petvet Care’s website with its illustrated Mithila courtyard and home-visit information',
    caption:
      'The courtyard scene and the booking route share the first screen.',
    headline: 'A vet who comes to your courtyard.',
    intro:
      'A home-visit veterinary practice in Darbhanga, Bihar. A scene from a Mithila courtyard leads to a WhatsApp booking.',
    brief:
      'Dr Rajpal Singh travels to the animals he treats. A conventional clinic website would have missed the most important thing about his practice. We started in the courtyard.',
    decision:
      'A low-poly scene introduces the practice. Local language sits beside English, and the visitor can move directly from the introduction to booking a visit on WhatsApp.',
    facts: ['Art direction', '3D web design', 'Development'],
    live: 'https://drpetvet.in/',
  },
  {
    id: 'digithrive',
    name: 'Digithrive Institute',
    discipline: 'Digital product',
    hero: 'cohort',
    coverAlt: 'Cohort’s blue cover beside a student dashboard',
    image: 'digithrive-screen',
    imageAlt:
      'The Cohort student-management dashboard shown with demonstration data',
    caption: 'Cohort, shown with demonstration records.',
    headline: 'One student, one record.',
    intro:
      'Cohort lets the institute track attendance and reconcile payments against the same student record.',
    brief:
      'An enrolment changes more than the class list. It affects fees, payment plans and attendance. The team needed to see the same student across these daily tasks.',
    decision:
      'The dashboard gives an overview, then leads into individual records. Bank-statement reconciliation links incoming payments to enrolments so staff can follow a payment through the system.',
    facts: ['Product design', 'Interface design', 'Web application'],
  },
];
export const notes = [
  {
    id: 'a-pattern-for-every-record',
    title: 'A pattern for every record',
    subject: 'On generative design',
    project: 'purani-dhun',
    body: [
      'The archive had 369 records. Looking for a suitable photograph for every song would have made a second archive, with a different set of choices and permissions. We chose to draw the covers in the browser.',
      'Each recording has an identifier. The drawing uses it to choose a fold, a set of motifs and the direction in which the rings turn. Return to the same song and you see the same arrangement. Change the record and the pattern changes with it.',
      'That small rule keeps the collection recognisable while giving every recording a face of its own.',
    ],
  },
  {
    id: 'a-door-into-the-courtyard',
    title: 'A door into the courtyard',
    subject: 'On designing for place',
    project: 'petvet',
    body: [
      'The first question for a visitor to Petvet Care is a practical one. Will this vet come to my home? The opening scene needed to answer it before anyone read a services list.',
      'We placed the animals in a courtyard and kept the booking action within reach. The setting explains the home visit. The contact route lets someone arrange one, even if they have no interest in exploring the scene.',
    ],
  },
];
export const menu = [
  ['Start here', '/about'],
  ['The brief', '/the-brief'],
  ['Method', '/method'],
  ['Services', '/services'],
  ['Work', '/work'],
  ['Notes', '/notes'],
];
