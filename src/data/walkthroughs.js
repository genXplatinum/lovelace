// The first view is part of the rendered page. The other screens load on selection.
export const walkthroughs = {
  petvet: {
    detail: 'Darbhanga, Bihar',
    views: [
      {
        key: 'mobile', label: 'Welcome',
        alt: 'The Petvet Care greeting in Maithili and English, followed by a WhatsApp button and phone number above a Mithila painting.',
        copy: 'Dr Singh visits homes and farms in Darbhanga. The first screen tells you that in Maithili and English. You can call or write to him before you scroll.',
      },
      {
        key: 'area', label: 'Area',
        alt: 'A list of places near Darbhanga and a link to send a village name on WhatsApp.',
        copy: 'What if your village isn’t on the list? Send its name or a nearby landmark to Dr Singh. He can tell you whether he can get there.',
      },
      {
        key: 'visit', label: 'Visit',
        alt: 'Four steps from the first call to a home visit and follow up care.',
        copy: 'The page gives you three things to put in that first message. Which animal needs care, what seems wrong and where you live. Dr Singh calls back to agree a time.',
      },
      {
        key: 'art', label: '3D',
        alt: 'The optional 3D courtyard on Dr Singh’s site, with farm animals, a puppy and a cat.',
        copy: 'Further down, you can open a 3D version of the painted courtyard. We left that choice to you. Someone with a sick animal can get straight to the vet.',
      },
    ],
  },
  'purani-dhun': {
    detail: 'Web player',
    views: [
      {
        key: 'mobile', label: 'Player',
        alt: 'Purani Dhun in the Saloon Classics room, with two reels above a song from Aashiqui.',
        copy: 'You’re waiting for a haircut. A song from Aashiqui comes on. Years later, you remember the barber’s chair more clearly than the title. That’s where Saloon Classics begins.',
      },
      {
        key: 'rooms', label: 'Rooms',
        alt: 'A choice of nine listening rooms including Highway Raat, Bus Safar and Shaadi & Sunday.',
        copy: 'Tap the room name to see nine places and occasions. You can leave the barber’s shop for a bus ride, a wedding or a long drive after dark.',
      },
      {
        key: 'highway', label: 'Night',
        alt: 'The Highway Raat player, with indigo controls and a track from Bombay.',
        copy: 'In Highway Raat, the green light turns indigo and the selection changes. Your thumb still lands on Play in exactly the same place.',
      },
      {
        key: 'library', label: 'Tapes',
        alt: 'The tape list with a search field and filters for mood and decade.',
        copy: 'Remember the film after all? Open Tapes and type its name. The filters also let you narrow the list to a decade or a mood.',
      },
    ],
  },
  misterlove: {
    views: [
      {
        key: 'mobile', label: 'Home',
        alt: 'The MisterLove introduction, links to the writing and the first book cover.',
        copy: 'A returning reader can go straight to the writing. For someone meeting Lovepreet for the first time, the cover just below the introduction offers another way in.',
      },
      {
        key: 'belief', label: 'Belief',
        alt: 'Why I Don’t Believe beside the question “What makes a belief true?”',
        copy: 'What makes a belief true? The question sits below the cover of Why I Don’t Believe. It gives you a way to judge your interest before committing to 28 parts.',
      },
      {
        key: 'power', label: 'Power',
        alt: 'The cover changes to The Architecture of Money when Power is selected.',
        copy: 'Choose Power and you get a different question. Who gives money its power? The cover changes with it, while the other subjects stay within reach.',
      },
      {
        key: 'essay', label: 'Read',
        alt: 'The Architecture of Money with links to the first part and the contents.',
        copy: 'The arrow takes you to The Architecture of Money. Start with part one, or open the contents to pick up where you left off.',
      },
    ],
  },
  digithrive: {
    views: [
      {
        key: 'mobile', label: 'Today',
        alt: 'Cohort demo dashboard showing ₹4,75,000 outstanding across the institute.',
        copy: 'The day starts with ₹4,75,000 in unpaid fees. Follow one ₹5,000 payment through Cohort and watch the total change. All records in this example are fictional.',
      },
      {
        key: 'fees', label: 'Fees',
        alt: 'Fees and payments with a student search, course filter and separate totals for billed and collected fees.',
        copy: 'The fees page puts each student beside their course. Staff can search by name or narrow the list to students who have paid part of the fee.',
      },
      {
        key: 'pay', label: 'Payment',
        alt: 'A ₹5,000 UPI payment being entered against a course with ₹15,500 due.',
        copy: 'Arpita owes ₹15,500 for Digital Marketing Mastery. When she pays ₹5,000 by UPI, the person recording it can check the course and the amount due on the same screen.',
      },
      {
        key: 'balance', label: 'Balance',
        alt: 'The refreshed dashboard with ₹5,89,000 collected and ₹4,70,000 outstanding.',
        copy: 'Arpita now owes ₹10,500. Back on the dashboard, the institute’s outstanding fees have fallen to ₹4,70,000. Nobody has to enter the payment a second time.',
      },
    ],
  },
};
