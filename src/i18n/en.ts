import type { Dict } from "./pl";

const en: Dict = {
  htmlLang: "en",
  ogLocale: "en_US",
  siteName: "Bielsania Entertainment",
  defaultTitle:
    "Bielsania Entertainment – Polish game studio from Bielsko-Biała",
  defaultDescription:
    "Bielsania Entertainment is an independent game studio from Bielsko-Biała, Poland. We make Turbo Liar: Rust & Fast – a narrative racing game set in the Polish People's Republic.",
  skipLink: "Skip to content",
  common: {
    wishlist: "Add to wishlist",
    moreAboutGame: "More about the game",
    seeGame: "See the game",
    steamPage: (title: string) => `${title} on Steam`,
    eventPage: "Event website ↗",
    inDevelopment: "In development",
    teamPhotoAlt: "The Bielsania team at a Turbo Liar author meeting",
    countrySuffix: /,\s*Poland$/,
  },
  nav: {
    about: "About us",
    games: "Games",
    fairs: "Fairs",
    contact: "Contact",
    home: "Bielsania - home page",
    menu: "Menu",
    mobileMenu: "Mobile menu",
    languageLabel: "Polska wersja",
    languageCode: "PL",
  },
  footer: {
    label: "Footer",
    presskit: "Press kit",
    copyright: (year: number) => `© ${year} Bielsania. All rights reserved.`,
    privacy: "Privacy policy",
    cookies: "Cookie policy",
    cookieSettings: "Cookie settings",
    builtBy: "Website built by",
    and: "and",
    toTop: "Back to top",
  },
  cookieBanner: {
    label: "Cookie consent",
    text: "We use Google Ads cookies to measure the effectiveness of our ads – only with your consent.",
    more: "Learn more",
    deny: "Decline",
    accept: "Accept",
  },
  hero: {
    tagline: "A story that drifts further from the truth with every kilometre",
    meetStudio: "Meet the studio",
  },
  story: {
    quote: "“Things were better under communism”",
    cite: "- Józek Środa",
    text: "Bielsko-Biała, the 1970s and 80s. At the Christmas Eve table, Józek Środa tells his grandson what life was like under communism. Over time his stories drift further and further from reality - there is no room in them for anything boring or sad.",
  },
  shortcut: {
    title: "Are you sure?",
    text: "His world hides memories he was convinced had been erased long ago.",
  },
  cta: {
    title: "See for yourself how much of it is true",
    text: "Add Turbo Liar to your Steam wishlist. Steam will let you know on release day.",
  },
  about: {
    photoAlt: "The Bielsania team at a Turbo Liar author meeting",
    lead: "An independent game studio from Bielsko-Biała, Poland. It all started in technical school, with a vision of a game that would show Polish reality in the digital world.",
    text: "Video games are probably the best means of communication of the 21st century. They let us convey what matters most to us - atmosphere. Long work and study began to pay off, and we got a chance to show you something that will spark your imagination and make you reflect.",
    cta: "Get to know us",
  },
  socials: {
    heading: "Contact",
    note: "Media, collaboration, fairs or a question about the game.",
    support: "Want to support us?",
    label: "Our social media",
  },
  news: {
    title: "News",
    details: "Details",
  },
  person: {
    profile: "Profile",
  },
  fair: {
    report: "Report and photos",
  },
  lightbox: {
    label: "Photo preview",
    close: "Close",
    previous: "Previous",
    next: "Next",
  },
  gallery: {
    enlarge: "Enlarge photo",
    screenshots: "Screenshots",
    screenshotAlt: (title: string, n: number) => `${title} - screenshot ${n}`,
  },
  gameLayout: {
    aboutGame: "About the game",
    status: "Status",
    available: "Available",
    platform: "Platform",
    gameplay: "Gameplay",
    whereToPlay: "Where you could play it",
    allFairs: "All fairs",
    credits: "Credits",
    meetTeam: "Meet the team",
  },
  fairLayout: {
    description: (name: string, location: string) =>
      `${name} – ${location}. See the report from the Bielsania Entertainment booth.`,
    back: "← Our route",
    onSite: "On site",
    photoAlt: (name: string, n: number) => `${name} – photo ${n}`,
  },
  legal: {
    lastUpdated: "Last updated:",
  },
  pages: {
    games: {
      title: "Our Games",
      description:
        "See the games made by Bielsania Entertainment – an independent game studio from Bielsko-Biała, Poland.",
      heading: "Our games",
    },
    team: {
      title: "About us",
      description:
        "Meet the Bielsania Entertainment team – the creators of Turbo Liar: Rust & Fast from Bielsko-Biała, Poland.",
      heading: "Who we are",
      intro1:
        "Video games are probably the best means of communication of the 21st century. They let us convey what matters most to us - atmosphere.",
      intro2:
        "It all started in technical school, with a vision of a game that would show Polish reality in the digital world. Long work and study began to pay off, and we got a chance to show you something that - we believe - will spark your imagination and make you reflect.",
      members: "Team",
    },
    member: {
      description: (
        name: string,
        nickname: string | undefined,
        roles: string,
      ) =>
        `${name}${nickname ? ` (@${nickname})` : ""} - ${roles}. Bielsania Entertainment team.`,
      worksOn: "Works on",
      atFairs: "At fairs",
      pagerLabel: "Other team members",
      wholeTeam: "Whole team",
    },
    fairs: {
      title: "Fairs",
      description:
        "The history of the fairs and industry events attended by Bielsania Entertainment.",
      heading: "Our route",
      intro:
        "The fairs and events where we showed Turbo Liar - from the first booth to the last.",
      empty: "The story of our fairs will appear here soon.",
    },
    contact: {
      title: "Contact",
      description:
        "Get in touch with Bielsania Entertainment – write to us about collaboration, media or questions about our games.",
      intro:
        "Media, collaboration, fairs or simply a question about the game - write to us and we will reply as soon as we can.",
      pressBefore:
        "Writing about us? Descriptions, logos and screenshots are in the",
      pressLink: "press kit",
      alsoHere: "You can also find us here",
      subject: "Message subject",
      subjectField: "Subject",
      name: "Name",
      nameField: "Name",
      email: "E-mail",
      emailField: "Email",
      message: "Message",
      messageField: "Message",
      consentBefore:
        "By sending a message you give us your data so that we can reply. Details in the",
      consentLink: "Privacy policy",
      send: "Send message",
    },
    sent: {
      title: "Message sent",
      heading: "Thank you for your message",
      text: "Your message has been sent. We will try to reply as soon as possible.",
      back: "Back to the home page",
    },
    notFound: {
      title: "Page not found",
      heading: "We drove off the route",
      text: "Grandpa Józek swears this page was here just a moment ago. But you know how it is with his stories…",
      home: "Back to the home page",
      games: "See our games",
      hintBefore: "Psst… try typing on your keyboard",
      hintWord: "maluch",
    },
    privacy: {
      title: "Privacy policy",
      description:
        "Privacy policy of the Bielsania Entertainment website – what data we collect, why, and what rights you have.",
      updated: "6 December 2026",
    },
    cookies: {
      title: "Cookie policy",
      description:
        "Cookie policy of the Bielsania Entertainment website – which cookies we use and how to manage them.",
      updated: "6 December 2026",
    },
    presskit: {
      title: "Press kit",
      description:
        "Press kit for Bielsania Entertainment and Turbo Liar: Rust & Fast – facts, descriptions, logos and screenshots.",
      intro:
        "Facts, descriptions and materials about the studio and the game in one place. Need something more? Write to us.",
      facts: "At a glance",
      studio: "Studio",
      location: "Headquarters",
      locationValue: "Bielsko-Biała, Poland",
      game: "Game",
      status: "Status",
      released: "Released",
      steam: "Steam",
      steamLink: "Game page on Steam ↗",
      team: "Team",
      people: (n: number): string => (n === 1 ? "person" : "people"),
      fairs: "Fairs",
      events: (n: number): string => (n === 1 ? "event" : "events"),
      fromTo: (first: string, last: string) => `from ${first} to ${last}`,
      contact: "Contact",
      aboutGame: "About the game",
      shortDescription: "Short description",
      fullDescription: "Full description",
      copy: "Copy",
      copied: "Copied ✓",
      selected: "Selected",
      copiedStatus: "Description copied to the clipboard.",
      copyFailed:
        "Automatic copying failed - the text is selected, copy it manually.",
      downloads: "Downloads",
      studioLogo: "Studio logo",
      gameLogo: "Game logo",
      poster: "Poster",
      posterFile: "turbo-liar-poster.webp",
      screenshot: "Screenshot",
      whoIsBehind: "Who is behind it",
      fullProfiles: "Full team profiles",
      whereShown: "Where we showed the game",
      whereToFind: "Where to find us",
    },
  },
};

export default en;
