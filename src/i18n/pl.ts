const pl = {
  htmlLang: "pl",
  ogLocale: "pl_PL",
  siteName: "Bielsania Entertainment",
  defaultTitle:
    "Bielsania Entertainment – polskie studio gier z Bielska-Białej",
  defaultDescription:
    "Bielsania Entertainment to niezależne studio gier z Bielska-Białej. Tworzymy Turbo Liar: Rust & Fast – narracyjną grę wyścigową osadzoną w realiach PRL.",
  skipLink: "Przejdź do treści",
  common: {
    wishlist: "Dodaj do listy życzeń",
    moreAboutGame: "Więcej o grze",
    seeGame: "Zobacz grę",
    steamPage: (title: string) => `${title} na Steamie`,
    eventPage: "Strona wydarzenia ↗",
    inDevelopment: "W produkcji",
    teamPhotoAlt: "Zespół Bielsanii na spotkaniu autorskim o Turbo Liar",
    countrySuffix: /,\s*Polska$/,
  },
  nav: {
    about: "O nas",
    games: "Gry",
    fairs: "Targi",
    contact: "Kontakt",
    home: "Bielsania - strona główna",
    menu: "Menu",
    mobileMenu: "Menu mobilne",
    languageLabel: "English version",
    languageCode: "EN",
  },
  footer: {
    label: "Stopka",
    presskit: "Press kit",
    copyright: (year: number) =>
      `© ${year} Bielsania. Wszelkie prawa zastrzeżone.`,
    privacy: "Polityka prywatności",
    cookies: "Polityka cookies",
    cookieSettings: "Ustawienia cookies",
    builtBy: "Stronę wykonali",
    and: "i",
    toTop: "Na start",
  },
  cookieBanner: {
    label: "Zgoda na pliki cookie",
    text: "Używamy cookies Google Ads do mierzenia skuteczności reklam – tylko za Twoją zgodą.",
    more: "Więcej",
    deny: "Odrzucam",
    accept: "Akceptuję",
  },
  hero: {
    tagline: "Historia, która z każdym kilometrem odjeżdża od prawdy",
    meetStudio: "Poznaj studio",
  },
  story: {
    quote: "„Za komuny było lepiej”",
    cite: "- Józek Środa",
    text: "Bielsko-Biała, lata 70. i 80. Przy wigilijnym stole Józek Środa opowiada wnukowi, jak wyglądało życie za komuny. Z czasem jego historie coraz bardziej odbiegają od rzeczywistości - nie ma w nich miejsca na nic nudnego ani smutnego.",
  },
  shortcut: {
    title: "Czy na pewno?",
    text: "Jego świat skrywa wspomnienia, o których był przekonany, że dawno zostały wymazane.",
  },
  cta: {
    title: "Sprawdź sam, ile w tym prawdy",
    text: "Dodaj Turbo Liar do listy życzeń na Steamie. W dniu premiery Steam da Ci znać.",
  },
  about: {
    photoAlt: "Zespół Bielsanii na spotkaniu autorskim o Turbo Liar",
    lead: "Niezależne studio gier z Bielska-Białej. Wszystko zaczęło się w technikum, od wizji gry, która pokaże polskie realia w cyfrowym świecie.",
    text: "Gry komputerowe to prawdopodobnie najlepszy środek komunikacji w XXI wieku. Dzięki nim możemy przekazać to, na czym zależy nam najbardziej - klimat. Długa praca i nauka zaczęły przynosić efekty, a my dostaliśmy szansę, żeby pokazać Wam coś, co pobudzi wyobraźnię i skłoni do refleksji.",
    cta: "Poznaj nas",
  },
  socials: {
    heading: "Kontakt",
    note: "Media, współpraca, targi albo pytanie o grę.",
    support: "Chcesz nas wesprzeć?",
    label: "Nasze social media",
  },
  news: {
    title: "Aktualności",
    details: "Szczegóły",
  },
  person: {
    profile: "Profil",
  },
  fair: {
    report: "Relacja i zdjęcia",
  },
  lightbox: {
    label: "Podgląd zdjęcia",
    close: "Zamknij",
    previous: "Poprzednie",
    next: "Następne",
  },
  gallery: {
    enlarge: "Powiększ zdjęcie",
    screenshots: "Zrzuty ekranu",
    screenshotAlt: (title: string, n: number) => `${title} - zrzut ekranu ${n}`,
  },
  gameLayout: {
    aboutGame: "O grze",
    status: "Status",
    available: "Dostępna",
    platform: "Platforma",
    gameplay: "Z rozgrywki",
    whereToPlay: "Gdzie można było zagrać",
    allFairs: "Wszystkie targi",
    credits: "Twórcy",
    meetTeam: "Poznaj zespół",
  },
  fairLayout: {
    description: (name: string, location: string) =>
      `${name} – ${location}. Zobacz relację ze stoiska Bielsania Entertainment.`,
    back: "← Nasza trasa",
    onSite: "Na miejscu",
    photoAlt: (name: string, n: number) => `${name} – zdjęcie ${n}`,
  },
  legal: {
    lastUpdated: "Ostatnia aktualizacja:",
  },
  pages: {
    games: {
      title: "Nasze Gry",
      description:
        "Zobacz gry tworzone przez Bielsania Entertainment – niezależne studio gier z Bielska-Białej.",
      heading: "Nasze gry",
    },
    team: {
      title: "O nas",
      description:
        "Poznaj zespół Bielsania Entertainment – twórców gry Turbo Liar: Rust & Fast z Bielska-Białej.",
      heading: "Kim jesteśmy",
      intro1:
        "Gry komputerowe to prawdopodobnie najlepszy środek komunikacji w XXI wieku. Dzięki nim możemy przekazać to, na czym nam zależy najbardziej - klimat.",
      intro2:
        "Wszystko zaczęło się w technikum, od wizji gry, która pokaże polskie realia w cyfrowym świecie. Długa praca i nauka zaczęły przynosić efekty, a my dostaliśmy szansę, żeby pokazać Wam coś, co - wierzymy - pobudzi wyobraźnię i skłoni do refleksji.",
      members: "Zespół",
    },
    member: {
      description: (
        name: string,
        nickname: string | undefined,
        roles: string,
      ) =>
        `${name}${nickname ? ` (@${nickname})` : ""} - ${roles}. Zespół Bielsania Entertainment.`,
      worksOn: "Pracuje nad",
      atFairs: "Na targach",
      pagerLabel: "Inne osoby z zespołu",
      wholeTeam: "Cały zespół",
    },
    fairs: {
      title: "Targi",
      description:
        "Historia targów i wydarzeń branżowych, w których wzięło udział studio Bielsania Entertainment.",
      heading: "Nasza trasa",
      intro:
        "Targi i wydarzenia, na których pokazywaliśmy Turbo Liar - od pierwszego stoiska do ostatniego.",
      empty: "Wkrótce pojawi się tutaj historia targów.",
    },
    contact: {
      title: "Kontakt",
      description:
        "Skontaktuj się z Bielsania Entertainment – napisz do nas w sprawie współpracy, mediów lub pytań o nasze gry.",
      intro:
        "Media, współpraca, targi albo po prostu pytanie o grę - napisz, odpowiemy najszybciej, jak się da.",
      pressBefore: "Piszesz o nas? Opisy, logo i zrzuty ekranu są w",
      pressLink: "press kicie",
      alsoHere: "Znajdziesz nas też tu",
      subject: "Tytuł wiadomości",
      subjectField: "Tytuł",
      name: "Imię",
      nameField: "Imię",
      email: "E-mail",
      emailField: "Email",
      message: "Wiadomość",
      messageField: "Wiadomość",
      consentBefore:
        "Wysyłając wiadomość, przekazujesz nam swoje dane, żebyśmy mogli odpowiedzieć. Szczegóły w",
      consentLink: "Polityce prywatności",
      send: "Wyślij wiadomość",
    },
    sent: {
      title: "Wiadomość wysłana",
      heading: "Dziękujemy za wiadomość",
      text: "Twoja wiadomość została wysłana. Postaramy się odpowiedzieć najszybciej, jak to tylko możliwe.",
      back: "Powrót do strony głównej",
    },
    notFound: {
      title: "Nie znaleziono strony",
      heading: "Zjechaliśmy z trasy",
      text: "Dziadek Józek przysięga, że ta strona jeszcze przed chwilą tu była. Ale wiesz, jak to jest z jego opowieściami…",
      home: "Wracamy na główną",
      games: "Zobacz nasze gry",
      hintBefore: "Psst… spróbuj wpisać na klawiaturze",
      hintWord: "maluch",
    },
    privacy: {
      title: "Polityka prywatności",
      description:
        "Polityka prywatności strony Bielsania Entertainment – jakie dane zbieramy, w jakim celu i jakie masz prawa.",
      updated: "6 grudnia 2026",
    },
    cookies: {
      title: "Polityka cookies",
      description:
        "Polityka cookies strony Bielsania Entertainment – jakie pliki cookie wykorzystujemy i jak nimi zarządzać.",
      updated: "6 grudnia 2026",
    },
    presskit: {
      title: "Press kit",
      description:
        "Press kit Bielsania Entertainment i gry Turbo Liar: Rust & Fast – fakty, opisy, logo i zrzuty ekranu.",
      intro:
        "Fakty, opisy i materiały o studiu i grze w jednym miejscu. Potrzebujesz czegoś więcej? Napisz do nas.",
      facts: "W skrócie",
      studio: "Studio",
      location: "Siedziba",
      locationValue: "Bielsko-Biała, Polska",
      game: "Gra",
      status: "Status",
      released: "Wydana",
      steam: "Steam",
      steamLink: "Strona gry na Steamie ↗",
      team: "Zespół",
      people: (n: number): string =>
        n === 1
          ? "osoba"
          : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14)
            ? "osoby"
            : "osób",
      fairs: "Targi",
      events: (n: number): string =>
        n === 1
          ? "wydarzenie"
          : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14)
            ? "wydarzenia"
            : "wydarzeń",
      fromTo: (first: string, last: string) => `od ${first} po ${last}`,
      contact: "Kontakt",
      aboutGame: "O grze",
      shortDescription: "Krótki opis",
      fullDescription: "Pełny opis",
      copy: "Kopiuj",
      copied: "Skopiowano ✓",
      selected: "Zaznaczono",
      copiedStatus: "Opis skopiowany do schowka.",
      copyFailed:
        "Nie udało się skopiować automatycznie - tekst jest zaznaczony, skopiuj go ręcznie.",
      downloads: "Do pobrania",
      studioLogo: "Logo studia",
      gameLogo: "Logo gry",
      poster: "Plakat",
      posterFile: "turbo-liar-plakat.webp",
      screenshot: "Zrzut ekranu",
      whoIsBehind: "Kto za tym stoi",
      fullProfiles: "Pełne sylwetki zespołu",
      whereShown: "Gdzie pokazywaliśmy grę",
      whereToFind: "Gdzie nas szukać",
    },
  },
};

export default pl;
export type Dict = typeof pl;
