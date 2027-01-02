/**
 * The screens of the Arma-Fix app, as pictures you can tap through.
 * Companies, sites and people on them are invented.
 *
 * The app speaks German, English and French. Albanian visitors see it in English.
 * Places are in points, on a picture 393 points wide. Some texts are longer in one
 * language, so a few places differ; `at(english, german)` gives both.
 */
import type { AppScreen, Hotspot, Source } from "./types";

const l = (en: string, sq: string, de: string) => ({ en, sq, de });
const at = (en: number, de: number) => ({ en, sq: en, de });
type Place = ReturnType<typeof at> | number;

/** One picture, in the language of the visitor. */
export const armaPicture = (name: string) => {
  const path = (language: "en" | "de") => `/projects/arma-fix/${language}/${name}.webp`;
  return l(path("en"), path("en"), path("de"));
};

/** In the order of their numbers, with the numbers of their sites and where those are on the screen. */
const companies = [
  { name: "Nordhang Bau AG", sites: [4, 1, 2, 3, 5], places: [188, 316, 444, 632, 819], height: 980 },
  { name: "Seeblick Hochbau", sites: [8, 6, 7], places: [188, 316, 504], height: 798 },
  { name: "Steinfeld Tiefbau", sites: [10, 9], places: [188, 316], height: 798 },
  { name: "Brückenwerk GmbH", sites: [11], places: [203], height: 798 },
  { name: "Alpgrund Immobilien", sites: [13, 12], places: [203, 390], height: 798 },
  { name: "Rhein Montage", sites: [14], places: [188], height: 798 },
];

/** In the order of their numbers. `company` is the number of the company that builds there. */
const sites: { name: string; company: number; height: Place }[] = [
  { name: "Wohnhaus Musterweg", company: 1, height: 1871 },
  { name: "Schulhaus Beispiel", company: 1, height: 1886 },
  { name: "Parkhaus Nordhang", company: 1, height: 798 },
  { name: "Brücke Dorfbach", company: 1, height: 1461 },
  { name: "Turnhalle Testdorf", company: 1, height: at(1043, 1063) },
  { name: "Überbauung Seeblick", company: 2, height: 2111 },
  { name: "Hotel Uferhof", company: 2, height: 809 },
  { name: "Kita Regenbogen", company: 2, height: 1041 },
  { name: "Tunnel Steinfeld", company: 3, height: 2111 },
  { name: "Stützmauer Hangweg", company: 3, height: 1251 },
  { name: "Brücke Musterfluss", company: 4, height: 1672 },
  { name: "Haus am Alpgrund", company: 5, height: 798 },
  { name: "Terrassen Südhang", company: 5, height: 1254 },
  { name: "Lagerhalle Rhein", company: 6, height: 1254 },
];

type Worker = {
  id: number;
  name: string;
  /** Where they are in the list of employees. */
  row: Place;
  height: Place;
  /** The numbers of their sites, and where the first one is on their own screen. */
  sites: number[];
  first: Place;
};

const workers: Worker[] = [
  { id: 6, name: "Arben Modell", row: 183, height: 1661, sites: [11, 9, 1, 4], first: 930 },
  { id: 2, name: "Erik Testmann", row: 246, height: 1426, sites: [], first: 0 },
  { id: 3, name: "Hans Muster", row: 311, height: 1711, sites: [11, 2, 1, 5], first: 995 },
  { id: 9, name: "Ivana Platzhalter", row: 380, height: 1625, sites: [6, 13, 8], first: 959 },
  { id: 4, name: "Luca Beispiel", row: at(475, 465), height: at(1696, 1690), sites: [6, 13, 1, 5], first: at(965, 959) },
  { id: 7, name: "Marco Vorlage", row: at(578, 558), height: at(1696, 1690), sites: [9, 2, 14, 6], first: at(965, 959) },
  { id: 5, name: "Nina Probst", row: at(666, 647), height: 1596, sites: [7, 6, 1], first: 930 },
  { id: 8, name: "Samuel Fiktiv", row: at(806, 787), height: at(1602, 1596), sites: [9, 2, 10], first: at(936, 930) },
  { id: 10, name: "Tomasz Entwurf", row: at(879, 860), height: 1661, sites: [9, 14, 8, 4], first: 930 },
];

/** The sites on the first screen, by company. `y` is where the first one is. */
const active = [
  { company: 1, sites: [4, 1, 2], y: 292 },
  { company: 3, sites: [10, 9], y: 738 },
  { company: 2, sites: [8, 6], y: 1056 },
  { company: 5, sites: [13], y: 1374 },
  { company: 6, sites: [14], y: 1564 },
  { company: 4, sites: [11], y: 1754 },
];

const plus = (place: Place, points: number): Place =>
  typeof place === "number" ? place + points : at(place.en + points, place.de + points);

const openSite = (id: number, y: Place, h: number): Source<Hotspot> => ({
  label: sites[id - 1].name,
  to: `site-${id}`,
  x: 16,
  y,
  w: 361,
  h,
});

const back: Source<Hotspot> = { label: l("Back", "Kthehu", "Zurück"), to: "back", x: 15, y: 5, w: 44, h: 44 };
const close = (to: string): Source<Hotspot> => ({
  label: l("Close", "Mbyll", "Schließen"),
  to,
  x: 16,
  y: 21,
  w: 44,
  h: 44,
});

const tabs = [
  { label: l("Sites tab", "Skeda Objektet", "Tab Objekte"), to: "home", x: 25 },
  { label: l("Employees tab", "Skeda Punëtorët", "Tab Mitarbeiter"), to: "staff", x: 108 },
  { label: l("Profile tab", "Skeda Profili", "Tab Profil"), to: "profile", x: 192 },
  { label: l("Info tab", "Skeda Info", "Tab Info"), to: "info", x: 275 },
];
/** The tab bar at the end of a picture of this height. */
const tabBar = (current: string, height: Place): Source<Hotspot>[] =>
  tabs.filter(({ to }) => to !== current).map((tab) => ({ ...tab, y: plus(height, -79), w: 93, h: 54 }));

const formSteps: { alt: Source<string>; height: Place }[] = [
  {
    alt: l("New employee, step 1: the person", "Punëtor i ri, hapi 1: personi", "Neuer Mitarbeiter, Schritt 1: Person"),
    height: 1108,
  },
  {
    alt: l(
      "New employee, step 2: position, pay and permit",
      "Punëtor i ri, hapi 2: pozita, paga dhe leja",
      "Neuer Mitarbeiter, Schritt 2: Funktion, Lohn und Ausweis",
    ),
    height: 798,
  },
  {
    alt: l(
      "New employee, step 3: photos of the person and the documents",
      "Punëtor i ri, hapi 3: fotot e personit dhe të dokumenteve",
      "Neuer Mitarbeiter, Schritt 3: Fotos der Person und der Ausweise",
    ),
    height: at(1353, 1354),
  },
  {
    alt: l(
      "New employee, step 4: the safety rules to agree to",
      "Punëtor i ri, hapi 4: rregullat e sigurisë që duhen pranuar",
      "Neuer Mitarbeiter, Schritt 4: Sicherheitsregeln zum Bestätigen",
    ),
    height: 1668,
  },
];

export const armaScreens: Source<AppScreen>[] = [
  {
    id: "home",
    src: armaPicture("home"),
    alt: l(
      "Active building sites by company, each with a bar that shows how much of the construction period has passed",
      "Objektet aktive sipas kompanisë, secili me një shirit që tregon sa ka kaluar nga koha e ndërtimit",
      "Aktuelle Baustellen nach Unternehmen, jede mit einem Balken für die verstrichene Bauzeit",
    ),
    height: 1980,
    top: 50,
    bottom: 84,
    hotspots: [
      { label: l("Companies", "Kompanitë", "Unternehmen"), to: "companies", x: 333, y: 5, w: 44, h: 44 },
      ...active.flatMap((group) => [
        {
          label: companies[group.company - 1].name,
          to: `company-${group.company}`,
          x: 16,
          y: group.y - 54,
          w: 361,
          h: 48,
        },
        ...group.sites.map((id, index) => openSite(id, group.y + index * 128, 118)),
      ]),
      ...tabBar("home", 1980),
    ],
  },
  {
    id: "staff",
    src: armaPicture("staff"),
    alt: l(
      "Employees with photo and position, and a warning when a permit has expired or soon will",
      "Punëtorët me foto dhe pozitë, dhe një paralajmërim kur leja ka skaduar ose skadon së shpejti",
      "Mitarbeiter mit Foto und Funktion und einem Hinweis, wenn ein Ausweis abgelaufen ist oder bald abläuft",
    ),
    height: at(1050, 1031),
    top: 50,
    bottom: 84,
    hotspots: [
      {
        label: l("Add an employee", "Shto punëtor", "Mitarbeiter erfassen"),
        to: "form-1",
        x: 333,
        y: 5,
        w: 44,
        h: 44,
      },
      ...workers.map(({ id, name, row }) => ({ label: name, to: `worker-${id}`, x: 16, y: row, w: 308, h: 62 })),
      { label: "Petra Demo", to: "profile", x: 16, y: at(731, 712), w: 361, h: 62 },
      ...tabBar("staff", at(1050, 1031)),
    ],
  },
  {
    id: "profile",
    src: armaPicture("profile"),
    alt: l(
      "Profile of the signed-in person, with the choice of language and their own documents",
      "Profili i personit të kyçur, me zgjedhjen e gjuhës dhe dokumentet e veta",
      "Profil der angemeldeten Person mit Sprachwahl und eigenen Unterlagen",
    ),
    height: 1771,
    top: 50,
    bottom: 84,
    hotspots: tabBar("profile", 1771),
  },
  {
    id: "info",
    src: armaPicture("info"),
    alt: l("Contact details of the company", "Kontaktet e kompanisë", "Kontaktdaten der Firma"),
    height: 798,
    hotspots: tabBar("info", 798),
  },
  {
    id: "companies",
    src: armaPicture("companies"),
    alt: l(
      "Companies with their logo and the number of active sites",
      "Kompanitë me logo dhe numrin e objekteve aktive",
      "Unternehmen mit Logo und Anzahl der aktuellen Baustellen",
    ),
    height: 798,
    hotspots: [
      back,
      ...[5, 4, 1, 6, 2, 3].map((id, index) => ({
        label: companies[id - 1].name,
        to: `company-${id}`,
        x: 16,
        y: 76 + index * 63.5,
        w: 361,
        h: 62,
      })),
    ],
  },
  ...companies.map(({ name, sites: list, places, height }, index) => ({
    id: `company-${index + 1}`,
    src: armaPicture(`company${index + 1}`),
    alt: l(`Building sites of ${name}`, `Objektet e kompanisë ${name}`, `Baustellen von ${name}`),
    height,
    top: 50,
    hotspots: [back, ...list.map((id, place) => openSite(id, places[place], 118))],
  })),
  ...sites.map(({ name, company, height }, index) => ({
    id: `site-${index + 1}`,
    src: armaPicture(`site${index + 1}`),
    alt: l(
      `${name}: construction period, foreman, crew and the photographed reports`,
      `${name}: koha e ndërtimit, përgjegjësi, ekipi dhe raportet e fotografuara`,
      `${name}: Bauzeit, Polier, Gruppe und die fotografierten Rapporte`,
    ),
    height,
    top: 50,
    bottom: 96,
    hotspots: [
      back,
      { label: companies[company - 1].name, to: `company-${company}`, x: 12, y: 108, w: 140, h: 32 },
      ...(index === 0
        ? [
            { label: l("Rebar schedule", "Lista e hekurit", "Eisenliste"), to: "file-1", x: 16, y: 519, w: 175, h: 194 },
            {
              label: l("Photo of the site", "Foto e objektit", "Foto der Baustelle"),
              to: "file-2",
              x: 201,
              y: 519,
              w: 175,
              h: 194,
            },
            {
              label: l("Upload a report or photo", "Ngarko raport ose foto", "Rapport oder Foto hochladen"),
              to: "upload",
              x: 16,
              y: plus(height, -86),
              w: 361,
              h: 52,
            },
          ]
        : []),
    ],
  })),
  ...workers.map(({ id, name, height, sites: list, first }) => ({
    id: `worker-${id}`,
    src: armaPicture(`worker${id}`),
    alt: l(
      `Details, sites and documents of ${name}`,
      `Të dhënat, objektet dhe dokumentet: ${name}`,
      `Angaben, Baustellen und Unterlagen: ${name}`,
    ),
    height,
    top: 50,
    hotspots: [back, ...list.map((site, index) => openSite(site, plus(first, index * 64), 62))],
  })),
  {
    id: "file-1",
    src: armaPicture("file1"),
    alt: l(
      "A photographed rebar schedule, opened over the whole screen",
      "Një listë hekuri e fotografuar, e hapur në tërë ekranin",
      "Eine fotografierte Eisenliste im Vollbild",
    ),
    height: 798,
    dark: true,
    hotspots: [
      { label: l("Close", "Mbyll", "Schließen"), to: "site-1", x: 8, y: 13, w: 44, h: 44 },
      { label: l("Next file", "Skedari tjetër", "Nächste Datei"), to: "file-2", x: 336, y: 719, w: 44, h: 44 },
    ],
  },
  {
    id: "file-2",
    src: armaPicture("file2"),
    alt: l(
      "A photo of the reinforcement on site",
      "Foto e armaturës në objekt",
      "Foto der Bewehrung auf der Baustelle",
    ),
    height: 798,
    dark: true,
    hotspots: [
      { label: l("Close", "Mbyll", "Schließen"), to: "site-1", x: 8, y: 13, w: 44, h: 44 },
      { label: l("Previous file", "Skedari i mëparshëm", "Vorherige Datei"), to: "file-1", x: 12, y: 719, w: 44, h: 44 },
    ],
  },
  {
    id: "upload",
    src: armaPicture("upload"),
    alt: l(
      "Choosing what to add to the site: a daywork report, a rebar schedule or a photo",
      "Zgjedhja se çfarë i shtohet objektit: raport pune, listë hekuri ose foto",
      "Auswahl, was zur Baustelle kommt: Regierapport, Eisenliste oder Foto",
    ),
    height: 798,
    hotspots: [
      close("site-1"),
      { label: l("Upload", "Ngarko", "Hochladen"), to: "site-1", x: 16, y: 712, w: 361, h: 52 },
    ],
  },
  ...formSteps.map(({ alt, height }, index) => {
    const step = index + 1;
    const last = step === formSteps.length;
    const y = plus(height, -86);
    return {
      id: `form-${step}`,
      src: armaPicture(`form${step}`),
      alt,
      height,
      top: 72,
      bottom: 96,
      hotspots: [
        close("staff"),
        ...(step > 1
          ? [{ label: l("Back", "Kthehu", "Zurück"), to: `form-${step - 1}`, x: 16, y, w: 76, h: 52 }]
          : []),
        {
          label: last ? l("Add the employee", "Shto punëtorin", "Mitarbeiter erfassen") : l("Next", "Vazhdo", "Weiter"),
          to: last ? "staff" : `form-${step + 1}`,
          x: step > 1 ? 102 : 16,
          y,
          w: step > 1 ? 275 : 361,
          h: 52,
        },
      ],
    };
  }),
];
