// Long-form case copy loaded only on project detail routes.
export const caseNarratives = {
  'safe-ride': {
    brief: 'A helmet can disappear from view for several frames as a motorcycle passes a camera. An isolated prediction is not enough to tell an operator what happened. Lovepreet Singh built Safe Ride to assess two-way traffic over a defined area of the video.',
    decision: 'The custom-trained YOLO model detects bikes, helmets and riders without helmets. BoT-SORT maintains a unique track ID for each bike. Rather than deciding on the first frame, the system collects votes while the bike is in the detection zone and classifies it when the bike leaves.',
  },
  "purani-dhun": {
    "brief": "A room might hold a hundred songs. We wanted the player to feel as simple as the cassette deck on a windowsill, even with that many tapes to choose from.",
    "decision": "Choose a room and the light changes. Press play and the tape starts moving. As the spool on the left empties, the one on the right fills up. You can see how much of the song is left without reading the time."
  },
  "petvet": {
    "brief": "A family with a sick calf has a problem long before they reach a clinic. How do they get the calf there? Dr Rajpal Singh makes the journey himself. We wanted that to be the first thing a family understood.",
    "decision": "We pictured the place where the visit happens. In a Mithila courtyard, a cow lowers her head to a puppy. The two animals share the picture because Dr Singh looks after both."
  },
  "digithrive": {
    "brief": "An enrolment changes more than the class list. It affects fees, payment plans and attendance. The team needed to see the same student across these daily tasks.",
    "decision": "The dashboard gives an overview, then leads into individual records. Staff can match a payment on a bank statement to an enrolment and check what the student still owes."
  },
  "misterlove": {
    "brief": "Our founder, Lovepreet Singh, writes as MisterLove. His series Why I Don’t Believe runs to 28 parts. A list of titles works if you’re looking for part seven. What do you put on the first page for someone who’s never read him?",
    "decision": "We gave each series a cover of its own. The fine rings on Why I Don’t Believe give way to a set of steps on The Architecture of Money. You can recognise the book you left halfway through."
  },
  "kerbolt": {
    "brief": "How wide can the letters get before a name stops being legible? For this study, we gave ourselves the width of a bicycle frame bag and two colours of vinyl.",
    "decision": "We drew the letters wide and kept the gaps tight. Black ink holds the word together on both colours of glossy vinyl. We imagined the yellow sticker in a welcome pack and the red one on a night ride."
  }
};
