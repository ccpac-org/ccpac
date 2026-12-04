export interface UpdateItem {
  id: string;
  tag: string;
  title: string;
  date: string;
  images: string[];
  content: string;
}

export const openingPhysicsUpdate: UpdateItem = {
  id: "intro-to-physics",
  tag: "Opening Session",
  title: "Intro to Physics & Academic Guidelines",
  date: "Date: 06-10-2026",
  images: [
    "/images/soumyanandy1.jpg",
    "/images/soumyanandy2.jpg",
    "/images/soumyanandy3.jpg",
    "/images/soumyanandy4.jpg",
    "/images/soumyanandy5.jpg",
    "/images/soumyanandy6.jpg",
  ],
  content: `With renewed momentum, CCPAC's 2026–2027 session officially began with Soumya Nandy. The opening session was full of curiosity and enthusiasm, precisely the spark that ignites CCPAC.

Drawing on his own journey through physics, Soumya introduced the basics in a simple, approachable way and shared a roadmap for HSC life. One habit that stuck: keeping problems and solutions in separate notebooks, so you genuinely wrestle with a problem before peeking at the answer. He also encouraged self-teaching as a path to new heights.

The thoughtful questions, open discussion, and your willingness to learn made the session truly special. Thank you to everyone who joined, and a special thank you to our instructor for generously sharing his time and wisdom.

The wave function has just undergone initialization.`,
};

export const astronomyWorkshopUpdate: UpdateItem = {
  id: "introductory-astronomy-workshop",
  tag: "Astronomy Workshop",
  title: "Introductory Astronomy & Telescope Solar Observation",
  date: "Date: 09-10-2026",
  images: [
    "/images/telesesh1.jpg",
    "/images/telesesh2.jpg",
    "/images/telesesh3.jpg",
    "/images/telesesh4.jpg",
  ],
  content: `With grand curiosity, CCPAC’s 2026–2027 session has reached its next major orbit.

The 8 October workshop was filled with wonder, scientific inquiry, and incredible energy. Organized by CCPAC and led by EcoAstroBD, the workshop brought together 100+ enthusiastic participants. The session covered foundational concepts in astronomy before stepping into the hands-on world of observational science, giving students an up-close experience with solar observation through a telescope.

Your active engagement and passion for learning made the workshop truly special. A heartfelt thank you to all participants for joining us, and a special note of gratitude to the EcoAstroBD team for sharing their expertise and deep passion for the cosmos.

Our journey through the cosmos has officially begun.

Photo credit: CCPS (Chittagong College Photographic Society)`,
};

export const solarObservationUpdate: UpdateItem = {
  id: "solar-observation",
  tag: "Workshop Recap",
  title: "Solar Observation: Exploring the Sun",
  date: "Date: 09-10-2026",
  images: [
    "/images/televent1.jpg",
    "/images/televent2.jpg",
    "/images/televent3.jpg",
    "/images/televent4.jpg",
    "/images/televent5.jpg",
  ],
  content: `Our last workshop was dedicated to exploring our host star, the Sun. During the Introductory Astronomy & Telescope Solar Observation workshop, we had an amazing time observing it up close. Seeing the Sun through the telescope was an unforgettable experience.

We are deeply grateful to EcoAstroBD for their expert support and guidance. The vast universe awaits, full of secrets yet to be uncovered.

Photo credit: CCPS (Chittagong College Photographic Society)`,
};

export const updatesData: UpdateItem[] = [
  solarObservationUpdate,
  astronomyWorkshopUpdate,
  openingPhysicsUpdate,
  {
    id: "1",
    tag: "Executive Committee Announcement",
    title: "Official Announcement of the Executive Committee 2026-27",
    date: "Date: 19-09-2026",
    images: ["/images/ec2627-1.jpeg", "/images/ec2627-2.jpeg"],
    content: `The dictation of physical laws remains precise in the conversion of energy through processes. As one chapter closes and the wheel keeps turning, the process of shifting begins.
Part of the process, the passion and dedication is being handed over towards the new mindset and leadership of Chittagong College Physics & Astronomy Club.

The Chittagong College Physics & Astronomy Club pulls off the curtains from suspense and officially announces the Executive Committee 2026-27, effective from today. We extend our heartiest congratulations and warmest wishes to all the members, taking charge of their new positions and assignments.

May this new committee soar to greater heights, igniting curiosity and spreading a deeper love for the laws of nature. We hope that this team will carry the club's legacy, identity, and purpose forward with immense responsibility, vision, and leadership.`,
  },
  {
    id: "2",
    tag: "International Achievement",
    title: "Our Raihan shines bright with the Silver Medal at the 67th IMO!",
    date: "Date: 20-07-2026",
    images: ["/images/silver.jpeg"],
    content: `The Chittagong College Physics and Astronomy Club (CCPAC) is filled with immense pride and joy to share that, at the 67th International Mathematical Olympiad (IMO) 2026 held in China, Chittagong College student Md. Raihan Siddiquee has clinched a Silver Medal, scoring 23 out of 42. After earning an Honorable Mention at the 66th IMO in Sunshine Coast, Australia, last year, he has reached new heights of success.`,
  },
  {
    id: "3",
    tag: "Appreciation & Recognition",
    title:
      "Tokens of Honour Conferred upon Honorable Principal, Vice Principal, and Moderator",
    date: "Date: 29-03-2026",
    images: ["/images/h1.jpeg", "/images/h2.jpeg", "/images/h3.jpeg"],
    content: `Today, on behalf of the Executive Panel 2025–26 of Chittagong College Physics & Astronomy Club (CCPAC), tokens of honour were conferred upon Principal Prof. Mohammad Mozahidul Islam Chowdhury, Vice Principal Md. Shawkat Iqbal Faruquee, and Moderator Md. Zahirul Islam in sincere recognition of their unwavering support.`,
  },
  {
    id: "4",
    tag: "College Administration",
    title:
      "Congratulating Md. Shawkat Iqbal Faruquee on his appointment as Vice Principal",
    date: "Date: 11-01-2026",
    images: ["/images/vp.jpeg"],
    content: `Today, Chittagong College Physics & Astronomy Club warmly congratulated Md. Shawkat Iqbal Faruquee on his appointment as the new Vice Principal of Chittagong College.`,
  },
];
