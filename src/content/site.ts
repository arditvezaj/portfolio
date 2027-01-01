/**
 * Everything the site says lives in this file, in English, Albanian and German.
 *
 * - `l("English", "Shqip", "Deutsch")` is one text in all three languages.
 *   A plain string is the same everywhere, such as a name or a technology.
 * - Facts about Ardit (jobs, dates, skills, education) come from the CV.
 * - Project facts come from the repositories of each project.
 * - `todo("...")` marks something still missing. It shows on the site as a
 *   dashed placeholder; replace it with a text to fill it in.
 *
 * Labels of buttons and headings are in ui.ts.
 */
import { todo, type Site, type Source } from "./types";

const l = (en: string, sq: string, de: string) => ({ en, sq, de });

const github = "https://github.com/arditvezaj";

const solo = l("Solo project", "Projekt individual", "Einzelprojekt");
const soloAll = l(
  "Solo project: app, dashboard and API",
  "Projekt individual: aplikacioni, paneli dhe API-ja",
  "Einzelprojekt: App, Dashboard und API",
);
const appCode = l("App code", "Kodi i aplikacionit", "Code der App");
const apiCode = l("API code", "Kodi i API-së", "Code der API");
const dashboardCode = l("Dashboard code", "Kodi i panelit", "Code des Dashboards");
const openSite = l("Open the site", "Hape faqen", "Website öffnen");
const code = l("Code", "Kodi", "Code");
const overview = l("Overview", "Përmbledhja", "Übersicht");
const homeTab = l("Home tab", "Skeda Kreu", "Tab Start");
const back = l("Back", "Kthehu", "Zurück");

const person: Source<Site["person"]> = {
  name: "Ardit Vezaj",
  role: "Full-Stack Engineer",
  headline: l(
    "Ardit Vezaj builds the app, the dashboard and the API behind them.",
    "Ardit Vezaj ndërton aplikacionin, panelin dhe API-në pas tyre.",
    "Ardit Vezaj baut die App, das Dashboard und die API dahinter.",
  ),
  intro: l(
    "Full-stack engineer working in TypeScript, with React Native and Next.js in front and NestJS and PostgreSQL behind.",
    "Zhvillues full-stack që punon me TypeScript: React Native dhe Next.js për pjesën e dukshme, NestJS dhe PostgreSQL prapa saj.",
    "Full-Stack-Entwickler mit TypeScript: vorne React Native und Next.js, dahinter NestJS und PostgreSQL.",
  ),
  email: "arditvezaj1@gmail.com",
  cv: "/cv/Ardit-Vezaj-CV.pdf",
  github: { label: "GitHub", href: github },
  linkedin: { label: "LinkedIn", href: "https://www.linkedin.com/in/arditvezaj" },
  /** Used for the clock on the phone. */
  timeZone: "Europe/Belgrade",
};

const seo: Source<Site["seo"]> = {
  title: l(
    "Ardit Vezaj, Full-Stack Engineer",
    "Ardit Vezaj, zhvillues full-stack",
    "Ardit Vezaj, Full-Stack-Entwickler",
  ),
  description: l(
    "Full-stack engineer in Kosovo. React Native and Expo apps, Next.js dashboards, and NestJS APIs on PostgreSQL. Open the apps on the phone, read the case studies, download the CV.",
    "Zhvillues full-stack në Kosovë. Aplikacione me React Native dhe Expo, panele me Next.js dhe API me NestJS e PostgreSQL. Hap aplikacionet në telefon, lexo projektet dhe shkarko CV-në.",
    "Full-Stack-Entwickler im Kosovo. Apps mit React Native und Expo, Dashboards mit Next.js und APIs mit NestJS und PostgreSQL. Apps auf dem Handy ausprobieren, Projekte lesen, Lebenslauf herunterladen.",
  ),
};

/** The quick facts a recruiter looks for first. */
const facts: Source<Site["facts"]> = [
  {
    label: l("Now", "Tani", "Aktuell"),
    value: l(
      "Frontend & Mobile Engineer at UNISOFT",
      "Frontend & Mobile Engineer te UNISOFT",
      "Frontend & Mobile Engineer bei UNISOFT",
    ),
  },
  { label: l("Based in", "Vendi", "Standort"), value: l("Kosovo", "Kosovë", "Kosovo") },
  {
    label: l("Open to", "I hapur për", "Offen für"),
    value: l(
      "Full-stack, backend, frontend and mobile roles",
      "Punë full-stack, backend, frontend dhe mobile",
      "Stellen in Full-Stack, Backend, Frontend und Mobile",
    ),
  },
  {
    label: l("Work setup", "Mënyra e punës", "Arbeitsweise"),
    value: l(
      "On-site or remote in Kosovo, remote for other countries",
      "Në zyrë ose nga distanca në Kosovë, nga distanca për vendet tjera",
      "Vor Ort oder remote im Kosovo, remote für andere Länder",
    ),
  },
];

const sections: Source<Site["sections"]> = {
  work: {
    title: l(
      "Four platforms, from the phone to the database",
      "Katër platforma, nga telefoni te databaza",
      "Vier Plattformen, vom Handy bis zur Datenbank",
    ),
    lead: l(
      "Each one has a mobile app, a web dashboard and an API. Three are my own, one was client work.",
      "Secila ka aplikacion mobil, panel web dhe API. Tri janë të miat, një ishte punë për klient.",
      "Jede besteht aus mobiler App, Web-Dashboard und API. Drei sind eigene Projekte, eine war ein Kundenauftrag.",
    ),
  },
  web: {
    title: l("Web apps and sites", "Aplikacione dhe faqe web", "Web-Apps und Websites"),
    lead: l(
      "Four dashboards, two company websites and two live tools. Switch tabs to see them.",
      "Katër panele, dy faqe kompanish dhe dy vegla që punojnë këtu. Ndërro skedat për t'i parë.",
      "Vier Dashboards, zwei Firmen-Websites und zwei Live-Tools. Wechseln Sie die Tabs, um sie anzusehen.",
    ),
  },
  backend: { title: l("Backend work", "Puna në backend", "Backend-Arbeit") },
  experience: { title: l("Experience", "Përvoja", "Erfahrung") },
  skills: { title: l("Skills", "Aftësitë", "Kenntnisse") },
  about: { title: l("About", "Rreth meje", "Über mich") },
};

const nav: Source<Site["nav"]> = [
  { label: l("Work", "Projektet", "Projekte"), href: "#work" },
  { label: "Web", href: "#web" },
  { label: "Backend", href: "#backend" },
  { label: l("Experience", "Përvoja", "Erfahrung"), href: "#experience" },
  { label: l("Skills", "Aftësitë", "Kenntnisse"), href: "#skills" },
  { label: l("Contact", "Kontakti", "Kontakt"), href: "#contact" },
];

/** In the order of the icons on the phone. */
const mobileApps: Source<Site["mobileApps"]> = [
  {
    id: "pawsition",
    name: "Pawsition",
    icon: { src: "/projects/pawsition/icon.png" },
    tagline: l(
      "Pet logic puzzle with 40 levels",
      "Lojë logjike me kafshë, me 40 nivele",
      "Logikrätsel mit Tieren und 40 Levels",
    ),
    summary: l(
      "Put one pet in every row, column and garden, with no two touching. Hints explain the reasoning instead of giving the answer away, and a test checks that every level can be solved by following them, without guessing. There is a new puzzle every day.",
      "Vendos nga një kafshë në çdo rresht, kolonë dhe kopsht, pa u prekur mes vete. Ndihmat shpjegojnë arsyetimin në vend që ta japin përgjigjen, dhe një test kontrollon që çdo nivel zgjidhet vetëm duke i ndjekur ato, pa hamendësuar. Çdo ditë ka një lojë të re.",
      "Setzen Sie ein Tier in jede Zeile, Spalte und jeden Garten, ohne dass sich zwei berühren. Hinweise erklären den Gedankengang, statt die Lösung zu verraten, und ein Test prüft, dass sich jedes Level allein damit lösen lässt, ohne zu raten. Jeden Tag gibt es ein neues Rätsel.",
    ),
    role: l(
      "Solo project: game, puzzle generator and 3D pets",
      "Projekt individual: loja, gjeneruesi i niveleve dhe kafshët 3D",
      "Einzelprojekt: Spiel, Rätselgenerator und 3D-Tiere",
    ),
    tech: ["React Native", "Expo", "TypeScript", "Reanimated", "SVG", "SQLite"],
    links: [{ label: l("Game code", "Kodi i lojës", "Code des Spiels"), href: `${github}/pawsition` }],
    previewNote: l(
      "This is the game itself, running live. Tap a square for a cross and double-tap for a pet.",
      "Kjo është vetë loja, që punon këtu. Prek një katror për kryq dhe prek dy herë për kafshë.",
      "Das ist das Spiel selbst, es läuft live. Einmal tippen setzt ein Kreuz, doppelt tippen ein Tier.",
    ),
    preview: { kind: "live", src: "/apps/pawsition", background: "#cdebfa" },
  },
  {
    id: "car-rental",
    name: "Car Rental",
    icon: { src: "/projects/car-rental/icon.png" },
    tagline: l(
      "Rent a car, or run the company that rents it out",
      "Merr makinë me qira, ose drejto kompaninë që e jep",
      "Ein Auto mieten oder die Vermietung führen",
    ),
    summary: l(
      "Customers find a car, see it from all sides, book free dates and chat with the company. Companies use the same app to confirm bookings, hand over cars with photos and manage prices and staff. In Albanian, English and German.",
      "Klientët gjejnë makinën, e shohin nga të gjitha anët, rezervojnë datat e lira dhe bisedojnë me kompaninë. Kompanitë përdorin të njëjtin aplikacion për të konfirmuar rezervimet, për të dorëzuar makinat me foto dhe për të menaxhuar çmimet e stafin. Në shqip, anglisht dhe gjermanisht.",
      "Kunden finden ein Auto, sehen es von allen Seiten, buchen freie Tage und chatten mit der Firma. Firmen bestätigen in derselben App Buchungen, übergeben Autos mit Fotos und verwalten Preise und Personal. Auf Albanisch, Englisch und Deutsch.",
    ),
    role: soloAll,
    tech: ["React Native", "Expo", "TypeScript", "Redux Toolkit", "RTK Query", "Reanimated", "i18next"],
    links: [
      {
        label: l("Photo credits", "Autorët e fotove", "Bildnachweise"),
        href: "/apps/car-rental/credits.txt",
      },
    ],
    previewNote: l(
      "This is the app itself, running live on its built-in sample data, in the language of this page. Open the BMW and try the 360° view. The code is private.",
      "Ky është vetë aplikacioni, që punon këtu me të dhëna shembull, në gjuhën e kësaj faqeje. Hape BMW-në dhe provo pamjen 360°. Kodi është privat.",
      "Das ist die App selbst. Sie läuft live mit eingebauten Beispieldaten, in der Sprache dieser Seite. Öffnen Sie den BMW und probieren Sie die 360°-Ansicht. Der Code ist privat.",
    ),
    preview: {
      kind: "live",
      src: l("/apps/car-rental?lang=en", "/apps/car-rental?lang=sq", "/apps/car-rental?lang=de"),
      // The page color at the top, the tab bar color at the bottom.
      background: "linear-gradient(#f6f5fc 50%, #fff 50%)",
      clearHomeBar: true,
    },
  },
  {
    id: "ag-market",
    name: "AG Market",
    icon: { src: "/projects/ag-market/icon.png" },
    tagline: l(
      "Shopping app with a built-in staff mode",
      "Aplikacion blerjesh me mënyrë pune për stafin",
      "Shopping-App mit eingebautem Modus für Mitarbeitende",
    ),
    summary: l(
      "The shopper side of an e-commerce platform: browse, save, check out with or without an account, and follow orders. Staff switch the same app into a work mode to approve orders, scan barcodes and count stock.",
      "Pjesa e blerësit në një platformë shitjeje online: shfleto, ruaj, porosit me ose pa llogari dhe ndiq porositë. Stafi e kalon të njëjtin aplikacion në mënyrën e punës për të miratuar porosi, për të skanuar barkode dhe për të numëruar stokun.",
      "Die Kundenseite einer E-Commerce-Plattform: stöbern, merken, mit oder ohne Konto bestellen und Bestellungen verfolgen. Mitarbeitende wechseln in derselben App in den Arbeitsmodus, um Bestellungen freizugeben, Barcodes zu scannen und den Bestand zu zählen.",
    ),
    role: soloAll,
    tech: ["React Native", "Expo", "TypeScript", "TanStack Query", "Stripe"],
    links: [
      { label: appCode, href: `${github}/ecommerce-app` },
      { label: apiCode, href: `${github}/ecommerce-backend` },
    ],
    previewNote: l(
      "Real screens from the app, filled with the project's demo data. Tap the GPS watch, add it to the cart and go to checkout.",
      "Ekrane të vërteta nga aplikacioni, me të dhënat demo të projektit. Prek orën GPS, shtoje në shportë dhe vazhdo te porosia.",
      "Echte Bildschirme der App mit den Demodaten des Projekts. Tippen Sie auf die GPS-Uhr, legen Sie sie in den Warenkorb und gehen Sie zur Kasse.",
    ),
    preview: {
      kind: "screens",
      start: "home",
      screens: [
        {
          id: "home",
          src: "/projects/ag-market/app-home.webp",
          alt: l(
            "AG Market home screen with a holiday sale banner, categories and featured products",
            "Ekrani kryesor i AG Market me zbritje festash, kategori dhe produkte të zgjedhura",
            "Startbildschirm von AG Market mit Feiertagsaktion, Kategorien und ausgewählten Produkten",
          ),
          hotspots: [
            { label: l("Search products", "Kërko produkte", "Produkte suchen"), to: "shop", x: 4, y: 15.5, w: 92, h: 6.5 },
            { label: l("Open the GPS watch", "Hape orën GPS", "GPS-Uhr öffnen"), to: "product", x: 4, y: 73, w: 44, h: 18.5 },
            { label: l("Shop tab", "Skeda Dyqani", "Tab Shop"), to: "shop", x: 20, y: 92, w: 20, h: 6 },
            { label: l("Cart tab", "Skeda Shporta", "Tab Warenkorb"), to: "cart", x: 60, y: 92, w: 20, h: 6 },
          ],
        },
        {
          id: "shop",
          src: "/projects/ag-market/app-shop.webp",
          alt: l(
            "AG Market shop screen with filters and a grid of products",
            "Dyqani i AG Market me filtra dhe listë produktesh",
            "Shop von AG Market mit Filtern und Produktraster",
          ),
          hotspots: [
            { label: l("Open the GPS watch", "Hape orën GPS", "GPS-Uhr öffnen"), to: "product", x: 4, y: 69.5, w: 44, h: 22 },
            { label: homeTab, to: "home", x: 0, y: 92, w: 20, h: 6 },
            { label: l("Cart tab", "Skeda Shporta", "Tab Warenkorb"), to: "cart", x: 60, y: 92, w: 20, h: 6 },
          ],
        },
        {
          id: "product",
          src: "/projects/ag-market/app-product.webp",
          alt: l(
            "AG Market product page for a GPS watch at 249 euros, with color, quantity and an add to cart button",
            "Faqja e një ore GPS prej 249 eurosh në AG Market, me ngjyrë, sasi dhe butonin për shportë",
            "Produktseite einer GPS-Uhr für 249 Euro mit Farbe, Menge und Warenkorb-Button",
          ),
          hotspots: [
            { label: l("Back to the shop", "Kthehu te dyqani", "Zurück zum Shop"), to: "shop", x: 1, y: 7.3, w: 11, h: 5.6 },
            { label: l("Add to cart", "Shto në shportë", "In den Warenkorb"), to: "cart", x: 4, y: 89.4, w: 92, h: 7 },
          ],
        },
        {
          id: "cart",
          src: "/projects/ag-market/app-cart.webp",
          alt: l(
            "AG Market cart with one GPS watch and two ways to check out: sign in or continue as guest",
            "Shporta me një orë GPS dhe dy mënyra për të porositur: me llogari ose si mysafir",
            "Warenkorb mit einer GPS-Uhr und zwei Wegen zur Kasse: anmelden oder als Gast fortfahren",
          ),
          hotspots: [
            { label: l("Continue as guest", "Vazhdo si mysafir", "Als Gast fortfahren"), to: "checkout", x: 4, y: 84.3, w: 92, h: 5.8 },
            { label: homeTab, to: "home", x: 0, y: 92, w: 20, h: 6 },
            { label: l("Shop tab", "Skeda Dyqani", "Tab Shop"), to: "shop", x: 20, y: 92, w: 20, h: 6 },
          ],
        },
        {
          id: "checkout",
          src: "/projects/ag-market/app-checkout.webp",
          alt: l(
            "AG Market guest checkout with contact and address fields and an order total including tax",
            "Porosia si mysafir me fusha për kontakt e adresë dhe shumën me tatim",
            "Gastbestellung mit Feldern für Kontakt und Adresse und Gesamtsumme inklusive Steuer",
          ),
          hotspots: [
            { label: l("Back to the cart", "Kthehu te shporta", "Zurück zum Warenkorb"), to: "cart", x: 1, y: 7.3, w: 11, h: 5.6 },
          ],
        },
      ],
    },
  },
  {
    id: "emergency-call",
    name: l("Emergency", "Emergjenca", "Notruf"),
    title: "Emergency Call",
    icon: { src: "/projects/emergency-call/icon.png" },
    tagline: l(
      "Report an emergency in Kosovo in a few taps",
      "Raporto një emergjencë në Kosovë me pak prekje",
      "Im Kosovo mit wenigen Klicks einen Notfall melden",
    ),
    summary: l(
      "For anyone in Kosovo who needs police, an ambulance or firefighters. It finds your position, sends a report to the nearest matching center and shows what happens next. A direct call is always one tap away. In Albanian, English and Serbian.",
      "Për këdo në Kosovë që ka nevojë për polici, ambulancë ose zjarrfikës. Gjen vendndodhjen, e dërgon raportin te qendra përkatëse më e afërt dhe tregon çfarë ndodh më pas. Thirrja direkte është gjithmonë një prekje larg. Në shqip, anglisht dhe serbisht.",
      "Für alle im Kosovo, die Polizei, Rettungsdienst oder Feuerwehr brauchen. Die App findet den Standort, schickt die Meldung an die nächste passende Zentrale und zeigt, wie es weitergeht. Ein direkter Anruf ist immer nur einen Klick entfernt. Auf Albanisch, Englisch und Serbisch.",
    ),
    role: soloAll,
    tech: ["React Native", "Expo", "TypeScript", "Redux Toolkit", "RTK Query", "i18next"],
    links: [
      { label: appCode, href: `${github}/emergency-call-app` },
      { label: apiCode, href: `${github}/emergency-call-backend` },
    ],
    previewNote: l(
      "Real screens from the app with sample reports. Press the red button to send one. Nothing is called or sent.",
      "Ekrane të vërteta nga aplikacioni me raporte shembull. Shtyp butonin e kuq për të dërguar një. Askush nuk thirret dhe asgjë nuk dërgohet.",
      "Echte Bildschirme der App mit Beispielmeldungen. Drücken Sie den roten Knopf, um eine zu senden. Es wird niemand angerufen und nichts gesendet.",
    ),
    preview: {
      kind: "screens",
      start: "home",
      screens: [
        {
          id: "home",
          src: "/projects/emergency-call/app-home.webp",
          alt: l(
            "Emergency home screen with a large red report button and direct call buttons for police, ambulance and firefighters",
            "Ekrani kryesor me një buton të madh të kuq për raportim dhe thirrje direkte për polici, ambulancë dhe zjarrfikës",
            "Startbildschirm mit großem rotem Meldeknopf und Direktwahl für Polizei, Rettungsdienst und Feuerwehr",
          ),
          hotspots: [
            { label: l("Report emergency", "Raporto emergjencën", "Notfall melden"), to: "report", x: 22, y: 29, w: 56, h: 28 },
            { label: l("Reports tab", "Skeda Raportet", "Tab Meldungen"), to: "reports", x: 33.3, y: 90, w: 33.3, h: 7 },
            { label: l("Settings tab", "Skeda Cilësimet", "Tab Einstellungen"), to: "settings", x: 66.7, y: 90, w: 33.3, h: 7 },
          ],
        },
        {
          id: "report",
          src: "/projects/emergency-call/app-report.webp",
          alt: l(
            "Report form with the GPS position found, fire selected as the type, and a send button next to a call button",
            "Formulari i raportit me vendndodhjen e gjetur, zjarri si lloj dhe butoni për dërgim pranë butonit për thirrje",
            "Meldeformular mit gefundener GPS-Position, Feuer als Art und einem Senden-Knopf neben dem Anrufknopf",
          ),
          hotspots: [
            { label: back, to: "home", x: 2, y: 8.5, w: 12, h: 6.5 },
            { label: l("Send report", "Dërgo raportin", "Meldung senden"), to: "status", x: 4, y: 83.3, w: 92, h: 7.2 },
          ],
        },
        {
          id: "status",
          src: "/projects/emergency-call/app-status.webp",
          alt: l(
            "Report status: help is on the way, with a call button, live location sharing and a timeline",
            "Statusi i raportit: ndihma është rrugës, me buton për thirrje, ndarje të vendndodhjes dhe kronologji",
            "Status der Meldung: Hilfe ist unterwegs, mit Anrufknopf, Standortfreigabe und Verlauf",
          ),
          hotspots: [
            { label: l("Back to reports", "Kthehu te raportet", "Zurück zu den Meldungen"), to: "reports", x: 2, y: 8.5, w: 12, h: 6.5 },
          ],
        },
        {
          id: "reports",
          src: "/projects/emergency-call/app-reports.webp",
          alt: l(
            "List of sent reports with their status: in progress, active or resolved",
            "Lista e raporteve të dërguara me statusin: në proces, aktiv ose i zgjidhur",
            "Liste gesendeter Meldungen mit Status: in Bearbeitung, aktiv oder gelöst",
          ),
          hotspots: [
            { label: l("Open the fire report", "Hape raportin e zjarrit", "Brandmeldung öffnen"), to: "status", x: 5, y: 15, w: 90, h: 10.5 },
            { label: homeTab, to: "home", x: 0, y: 90, w: 33.3, h: 7 },
            { label: l("Settings tab", "Skeda Cilësimet", "Tab Einstellungen"), to: "settings", x: 66.7, y: 90, w: 33.3, h: 7 },
          ],
        },
        {
          id: "settings",
          src: "/projects/emergency-call/app-settings.webp",
          alt: l(
            "Settings with emergency contacts, medical ID, dark mode and language",
            "Cilësimet me kontaktet e emergjencës, kartelën mjekësore, pamjen e errët dhe gjuhën",
            "Einstellungen mit Notfallkontakten, Notfallpass, Dunkelmodus und Sprache",
          ),
          hotspots: [
            { label: homeTab, to: "home", x: 0, y: 90, w: 33.3, h: 7 },
            { label: l("Reports tab", "Skeda Raportet", "Tab Meldungen"), to: "reports", x: 33.3, y: 90, w: 33.3, h: 7 },
          ],
        },
      ],
    },
  },
  {
    id: "quickbite",
    name: "QuickBite",
    icon: { src: "/projects/quickbite/icon.png" },
    tagline: l(
      "Order food for delivery, pickup or at the table",
      "Porosit ushqim në shtëpi, për marrje ose në tavolinë",
      "Essen bestellen: liefern lassen, abholen oder am Tisch",
    ),
    summary: l(
      "The guest side of a restaurant platform. Choose options and extras, order with or without an account, scan the QR code of a table and follow the order from the kitchen to the door.",
      "Pjesa e mysafirit në një platformë restoranti. Zgjidh opsionet dhe shtesat, porosit me ose pa llogari, skano kodin QR të tavolinës dhe ndiq porosinë nga kuzhina te dera.",
      "Die Gästeseite einer Restaurant-Plattform. Optionen und Extras wählen, mit oder ohne Konto bestellen, den QR-Code am Tisch scannen und die Bestellung von der Küche bis zur Tür verfolgen.",
    ),
    role: soloAll,
    tech: ["React Native", "Expo", "TypeScript", "Redux Toolkit", "RTK Query", "Reanimated"],
    links: [{ label: dashboardCode, href: `${github}/food-ordering-dashboard` }],
    previewNote: l(
      "Real screens from one sample order. Pick the burger, add it and place the order. The code of the app and the API is private.",
      "Ekrane të vërteta nga një porosi shembull. Zgjidh burgerin, shtoje dhe porosit. Kodi i aplikacionit dhe i API-së është privat.",
      "Echte Bildschirme einer Beispielbestellung. Wählen Sie den Burger, legen Sie ihn in den Warenkorb und bestellen Sie. Der Code von App und API ist privat.",
    ),
    preview: {
      kind: "screens",
      start: "home",
      screens: [
        {
          id: "home",
          src: "/projects/quickbite/app-home.webp",
          alt: l(
            "QuickBite home screen with search, delivery, pickup and dine-in, offers and categories",
            "Ekrani kryesor i QuickBite me kërkim, dërgesë, marrje dhe tavolinë, oferta dhe kategori",
            "Startbildschirm von QuickBite mit Suche, Lieferung, Abholung und Tisch, Angeboten und Kategorien",
          ),
          hotspots: [
            { label: l("Search dishes", "Kërko ushqime", "Gerichte suchen"), to: "menu", x: 5, y: 25, w: 90, h: 6.2 },
            { label: l("Open the categories", "Hap kategoritë", "Kategorien öffnen"), to: "menu", x: 4, y: 71, w: 96, h: 14 },
            { label: l("Menu tab", "Skeda Menyja", "Tab Menü"), to: "menu", x: 25, y: 92, w: 25, h: 6 },
          ],
        },
        {
          id: "menu",
          src: "/projects/quickbite/app-menu.webp",
          alt: l(
            "QuickBite menu with filters and burgers with their prices and ratings",
            "Menyja e QuickBite me filtra dhe burgerë me çmime e vlerësime",
            "Menü von QuickBite mit Filtern und Burgern samt Preisen und Bewertungen",
          ),
          hotspots: [
            { label: l("Open the House Smash Burger", "Hap House Smash Burger", "House Smash Burger öffnen"), to: "dish", x: 5, y: 26.5, w: 90, h: 14.5 },
            { label: homeTab, to: "home", x: 0, y: 92, w: 25, h: 6 },
          ],
        },
        {
          id: "dish",
          src: "/projects/quickbite/app-dish.webp",
          alt: l(
            "House Smash Burger for 7.90 euros with a double patty selected",
            "House Smash Burger për 7.90 euro me mish të dyfishtë të zgjedhur",
            "House Smash Burger für 7,90 Euro mit doppeltem Patty",
          ),
          hotspots: [
            { label: l("Back to the menu", "Kthehu te menyja", "Zurück zum Menü"), to: "menu", x: 4, y: 7, w: 13, h: 6 },
            { label: l("Add to the cart", "Shto në shportë", "In den Warenkorb"), to: "cart", x: 36, y: 89.5, w: 60, h: 7 },
          ],
        },
        {
          id: "cart",
          src: "/projects/quickbite/app-cart.webp",
          alt: l(
            "Cart with one burger, a field for a discount code and the total with delivery and tax",
            "Shporta me një burger, fushë për kod zbritjeje dhe shumën me dërgesë e tatim",
            "Warenkorb mit einem Burger, Feld für Rabattcode und Summe mit Lieferung und Steuer",
          ),
          hotspots: [
            { label: l("Back to the menu", "Kthehu te menyja", "Zurück zum Menü"), to: "menu", x: 1, y: 7, w: 12, h: 6 },
            { label: l("Go to checkout", "Vazhdo te porosia", "Zur Kasse"), to: "checkout", x: 4, y: 89.5, w: 92, h: 7 },
          ],
        },
        {
          id: "checkout",
          src: "/projects/quickbite/app-checkout.webp",
          alt: l(
            "Checkout with a sample address and contact, and a button to place the order",
            "Porosia me adresë dhe kontakt shembull, dhe butoni për të porositur",
            "Kasse mit Beispieladresse und Kontakt und dem Knopf zum Bestellen",
          ),
          hotspots: [
            { label: l("Back to the cart", "Kthehu te shporta", "Zurück zum Warenkorb"), to: "cart", x: 1, y: 7, w: 12, h: 6 },
            { label: l("Place order", "Porosit", "Bestellen"), to: "order", x: 4, y: 89.5, w: 92, h: 7 },
          ],
        },
        {
          id: "order",
          src: "/projects/quickbite/app-order.webp",
          alt: l(
            "Order status: cooking now, with the expected time and the steps done so far",
            "Statusi i porosisë: po gatuhet, me kohën e pritur dhe hapat e kryer",
            "Bestellstatus: wird gerade zubereitet, mit erwarteter Zeit und erledigten Schritten",
          ),
          hotspots: [
            { label: l("Back to the home tab", "Kthehu te kreu", "Zurück zum Start"), to: "home", x: 1, y: 7, w: 12, h: 6 },
          ],
        },
      ],
    },
  },
  {
    id: "task-manager",
    name: l("Tasks", "Detyrat", "Aufgaben"),
    title: "Task Manager",
    icon: { src: "/projects/task-manager/icon.png" },
    tagline: l("Task list that works offline", "Listë detyrash që punon pa internet", "Aufgabenliste, die offline funktioniert"),
    summary: l(
      "Create, search, filter, complete and delete tasks. On a phone everything is saved on the device, and stored data is checked before use so one bad entry can't crash the app.",
      "Krijo, kërko, filtro, përfundo dhe fshi detyra. Në telefon gjithçka ruhet në pajisje, dhe të dhënat kontrollohen para përdorimit që një hyrje e prishur të mos e rrëzojë aplikacionin.",
      "Aufgaben anlegen, suchen, filtern, erledigen und löschen. Auf dem Handy wird alles auf dem Gerät gespeichert, und gespeicherte Daten werden vor der Nutzung geprüft, damit ein fehlerhafter Eintrag die App nicht abstürzen lässt.",
    ),
    role: solo,
    tech: ["React Native", "Expo Router", "TypeScript", "React Context"],
    links: [{ label: appCode, href: `${github}/task-manager-app` }],
    previewNote: l(
      "This is the app itself, running live from its web build. Add a task or tick one off. In the browser it starts fresh each time.",
      "Ky është vetë aplikacioni, që punon këtu. Shto një detyrë ose shënoje si të kryer. Në shfletues fillon nga e para çdo herë.",
      "Das ist die App selbst, sie läuft live als Web-Build. Fügen Sie eine Aufgabe hinzu oder haken Sie eine ab. Im Browser beginnt sie jedes Mal von vorn.",
    ),
    preview: { kind: "live", src: "/apps/task-manager", background: "#f5f7fb" },
  },
  {
    id: "arma-fix",
    name: "Arma-Fix",
    icon: { letters: "AF", background: "#2f5d8a" },
    tagline: l("Mobile side of a client platform", "Pjesa mobile e një platforme për klient", "Mobile Seite einer Kundenplattform"),
    summary: l(
      "The mobile app of a full-stack platform I developed and maintained for Arma-Fix AG in Switzerland, sharing one NestJS backend with a web dashboard.",
      "Aplikacioni mobil i një platforme full-stack që e zhvillova dhe e mirëmbajta për Arma-Fix AG në Zvicër, me një backend NestJS të përbashkët me panelin web.",
      "Die mobile App einer Full-Stack-Plattform, die ich für die Arma-Fix AG in der Schweiz entwickelt und gewartet habe. Sie teilt sich ein NestJS-Backend mit einem Web-Dashboard.",
    ),
    role: l(
      "Full-Stack & Mobile Engineer, May 2024 to February 2025",
      "Full-Stack & Mobile Engineer, maj 2024 deri shkurt 2025",
      "Full-Stack & Mobile Engineer, Mai 2024 bis Februar 2025",
    ),
    tech: ["React Native", "Expo", "Next.js", "NestJS", "PostgreSQL"],
    links: [{ label: l("Company site", "Faqja e kompanisë", "Website der Firma"), href: "https://arma-fix.ch" }],
    previewNote: l(
      "Client work, so there is no public build here. The phone shows how the platform fits together.",
      "Punë për klient, prandaj këtu nuk ka version publik. Telefoni tregon si lidhen pjesët e platformës.",
      "Kundenauftrag, daher gibt es hier keine öffentliche Version. Das Handy zeigt, wie die Plattform zusammenhängt.",
    ),
    preview: {
      kind: "summary",
      missing: todo(
        l(
          "Add screenshots or a recording you may share",
          "Shto pamje ose video që lejohet të ndash",
          "Screenshots oder Aufnahme ergänzen, die gezeigt werden dürfen",
        ),
      ),
      topics: [
        {
          title: l("Mobile app", "Aplikacioni mobil", "Mobile App"),
          text: l(
            "Developed and maintained with React Native and Expo.",
            "Zhvilluar dhe mirëmbajtur me React Native dhe Expo.",
            "Entwickelt und gewartet mit React Native und Expo.",
          ),
          tech: ["React Native", "Expo", "TypeScript"],
        },
        {
          title: l("Admin dashboard", "Paneli i administrimit", "Admin-Dashboard"),
          text: l(
            "An interactive Next.js dashboard for managing application data and user interactions.",
            "Panel interaktiv me Next.js për menaxhimin e të dhënave dhe ndërveprimeve të përdoruesve.",
            "Ein interaktives Next.js-Dashboard zur Verwaltung von Anwendungsdaten und Nutzerinteraktionen.",
          ),
          tech: ["Next.js", "RTK Query", "Shadcn/ui"],
        },
        {
          title: l("API and database", "API dhe databaza", "API und Datenbank"),
          text: l(
            "REST APIs with NestJS that carry data securely between the apps and PostgreSQL.",
            "REST API me NestJS që i bartin të dhënat në mënyrë të sigurt mes aplikacioneve dhe PostgreSQL.",
            "REST-APIs mit NestJS, die Daten sicher zwischen den Apps und PostgreSQL übertragen.",
          ),
          tech: ["NestJS", "JWT", "RBAC", "PostgreSQL", "Docker"],
        },
      ],
    },
  },
];

/** In the order of the browser tabs. */
const webApps: Source<Site["webApps"]> = [
  {
    id: "car-rental-dashboard",
    name: "Car Rental",
    summary: l(
      "Where a rental company plans its day: bookings to confirm, cars to hand over, a calendar for the whole fleet, prices, staff and settlements. Admins of the platform manage every company with the same dashboard.",
      "Këtu kompania e planifikon ditën: rezervimet për konfirmim, makinat për dorëzim, kalendari i gjithë flotës, çmimet, stafi dhe llogaritë. Administratorët e platformës i menaxhojnë të gjitha kompanitë me të njëjtin panel.",
      "Hier plant eine Vermietung ihren Tag: Buchungen bestätigen, Autos übergeben, Kalender der ganzen Flotte, Preise, Personal und Abrechnungen. Admins der Plattform verwalten alle Firmen im selben Dashboard.",
    ),
    role: solo,
    tech: ["Next.js", "React 19", "TypeScript", "RTK Query", "Radix UI", "Zod", "Tailwind CSS"],
    links: [],
    previewNote: l(
      "Real pages running against the API with sample bookings. The code is private.",
      "Faqe të vërteta të lidhura me API-në, me rezervime shembull. Kodi është privat.",
      "Echte Seiten mit Anbindung an die API und Beispielbuchungen. Der Code ist privat.",
    ),
    preview: {
      kind: "pages",
      address: "Car Rental",
      pages: [
        {
          label: overview,
          src: "/projects/car-rental/web-overview.webp",
          alt: l(
            "Overview of a rental company with bookings to confirm, cars to hand over and take back, and revenue",
            "Përmbledhja e një kompanie me rezervimet për konfirmim, makinat për dorëzim e kthim, dhe të ardhurat",
            "Übersicht einer Vermietung mit offenen Buchungen, Übergaben, Rücknahmen und Umsatz",
          ),
        },
        {
          label: l("Calendar", "Kalendari", "Kalender"),
          src: "/projects/car-rental/web-calendar.webp",
          alt: l(
            "Calendar with one row per car and its bookings as colored bars",
            "Kalendar me një rresht për çdo makinë dhe rezervimet si shirita me ngjyra",
            "Kalender mit einer Zeile pro Auto und Buchungen als farbigen Balken",
          ),
        },
        {
          label: l("Bookings", "Rezervimet", "Buchungen"),
          src: "/projects/car-rental/web-bookings.webp",
          alt: l(
            "Booking list with dates, totals, payment and status",
            "Lista e rezervimeve me data, shuma, pagesë dhe status",
            "Buchungsliste mit Daten, Summen, Zahlung und Status",
          ),
        },
        {
          label: l("Cars", "Makinat", "Autos"),
          src: "/projects/car-rental/web-cars.webp",
          alt: l(
            "Car list with photo, price per day and status",
            "Lista e makinave me foto, çmim për ditë dhe status",
            "Autoliste mit Foto, Tagespreis und Status",
          ),
        },
      ],
    },
  },
  {
    id: "ag-market-admin",
    name: "AG Market Admin",
    summary: l(
      "Where staff run the shop: products, stock, orders, refunds, users and roles. What each person sees depends on their permissions, and the API checks them again.",
      "Këtu stafi e drejton dyqanin: produktet, stokun, porositë, kthimet, përdoruesit dhe rolet. Çfarë sheh secili varet nga lejet e tij, dhe API-ja i kontrollon përsëri.",
      "Hier führt das Personal den Shop: Produkte, Bestand, Bestellungen, Erstattungen, Nutzer und Rollen. Was jemand sieht, hängt von den Berechtigungen ab, und die API prüft sie noch einmal.",
    ),
    role: solo,
    tech: ["Next.js", "TypeScript", "TanStack Query", "Zustand", "React Hook Form", "Zod", "Tailwind CSS"],
    links: [{ label: dashboardCode, href: `${github}/ecommerce-dashboard` }],
    previewNote: l(
      "Real pages running against the API with demo data.",
      "Faqe të vërteta të lidhura me API-në, me të dhëna demo.",
      "Echte Seiten mit Anbindung an die API und Demodaten.",
    ),
    preview: {
      kind: "pages",
      address: "AG Market Admin",
      pages: [
        {
          label: overview,
          src: "/projects/ag-market/web-dashboard.webp",
          alt: l(
            "AG Market dashboard overview with revenue, orders and a sales trend",
            "Përmbledhja e AG Market me të ardhura, porosi dhe ecurinë e shitjeve",
            "Übersicht von AG Market mit Umsatz, Bestellungen und Verkaufstrend",
          ),
        },
        {
          label: l("Products", "Produktet", "Produkte"),
          src: "/projects/ag-market/web-products.webp",
          alt: l(
            "AG Market product table with search, filters and stock counts",
            "Tabela e produkteve me kërkim, filtra dhe gjendje stoku",
            "Produkttabelle mit Suche, Filtern und Lagerbestand",
          ),
        },
        {
          label: l("Orders", "Porositë", "Bestellungen"),
          src: "/projects/ag-market/web-orders.webp",
          alt: l(
            "AG Market order table with status and payment filters",
            "Tabela e porosive me filtra për status dhe pagesë",
            "Bestelltabelle mit Filtern für Status und Zahlung",
          ),
        },
        {
          label: l("Permissions", "Lejet", "Berechtigungen"),
          src: "/projects/ag-market/web-permissions.webp",
          alt: l(
            "AG Market roles with the number of permissions each one has",
            "Rolet në AG Market me numrin e lejeve për secilin",
            "Rollen in AG Market mit der Anzahl ihrer Berechtigungen",
          ),
        },
      ],
    },
  },
  {
    id: "emergency-hub",
    name: "EmergencyHub",
    summary: l(
      "The screen an emergency center keeps open. New reports ring until somebody acknowledges them. Each one shows the place on a map, the reporter's medical ID and a direct call button.",
      "Ekrani që një qendër emergjence e mban hapur. Raportet e reja bien zile derisa dikush t'i pranojë. Secili tregon vendin në hartë, kartelën mjekësore të raportuesit dhe një buton për thirrje direkte.",
      "Der Bildschirm, den eine Notrufzentrale offen hält. Neue Meldungen klingeln, bis sie jemand bestätigt. Jede zeigt den Ort auf der Karte, den Notfallpass der meldenden Person und einen Knopf für den direkten Anruf.",
    ),
    role: solo,
    tech: ["Next.js", "React 19", "TypeScript", "Server-Sent Events", "Tailwind CSS"],
    links: [{ label: dashboardCode, href: `${github}/emergency-call-dashboard` }],
    previewNote: l(
      "Real pages with sample reports.",
      "Faqe të vërteta me raporte shembull.",
      "Echte Seiten mit Beispielmeldungen.",
    ),
    preview: {
      kind: "pages",
      address: "EmergencyHub",
      pages: [
        {
          label: overview,
          src: "/projects/emergency-call/web-overview.webp",
          alt: l(
            "EmergencyHub overview with open reports, response time and charts",
            "Përmbledhja e EmergencyHub me raporte të hapura, kohë reagimi dhe grafikë",
            "Übersicht von EmergencyHub mit offenen Meldungen, Reaktionszeit und Diagrammen",
          ),
        },
        {
          label: l("Reports", "Raportet", "Meldungen"),
          src: "/projects/emergency-call/web-reports.webp",
          alt: l(
            "EmergencyHub report list with critical open reports at the top",
            "Lista e raporteve me ato kritike në krye",
            "Liste der Meldungen mit kritischen offenen Fällen ganz oben",
          ),
        },
        {
          label: l("One report", "Një raport", "Eine Meldung"),
          src: "/projects/emergency-call/web-report.webp",
          alt: l(
            "One fire report with address, reporter, medical ID and status controls",
            "Një raport zjarri me adresë, raportues, kartelë mjekësore dhe ndryshim statusi",
            "Eine Brandmeldung mit Adresse, meldender Person, Notfallpass und Statusauswahl",
          ),
        },
        {
          label: l("Map", "Harta", "Karte"),
          src: "/projects/emergency-call/web-map.webp",
          alt: l(
            "Map of Pristina with two open reports",
            "Harta e Prishtinës me dy raporte të hapura",
            "Karte von Pristina mit zwei offenen Meldungen",
          ),
        },
      ],
    },
  },
  {
    id: "quickbite-dashboard",
    name: "QuickBite",
    summary: l(
      "Runs a restaurant from the order to the numbers. The kitchen sees open orders live with a sound for new ones, and staff switch dishes to sold out with one click. Only admins see revenue and change the menu.",
      "E drejton restorantin nga porosia te shifrat. Kuzhina i sheh porositë e hapura drejtpërdrejt, me zë për të rejat, dhe stafi e shënon një ushqim si të shitur me një klikim. Të ardhurat dhe menynë i shohin e ndryshojnë vetëm administratorët.",
      "Führt ein Restaurant von der Bestellung bis zu den Zahlen. Die Küche sieht offene Bestellungen live, neue mit Ton, und das Personal setzt Gerichte mit einem Klick auf ausverkauft. Nur Admins sehen den Umsatz und ändern das Menü.",
    ),
    role: solo,
    tech: ["React", "JavaScript", "React Router", "Tailwind CSS"],
    links: [{ label: dashboardCode, href: `${github}/food-ordering-dashboard` }],
    previewNote: l(
      "Real pages running against the API with its demo orders.",
      "Faqe të vërteta të lidhura me API-në, me porosi demo.",
      "Echte Seiten mit Anbindung an die API und Demobestellungen.",
    ),
    preview: {
      kind: "pages",
      address: "QuickBite",
      pages: [
        {
          label: l("Kitchen", "Kuzhina", "Küche"),
          src: "/projects/quickbite/web-kitchen.webp",
          alt: l(
            "Live board with new, cooking and ready orders",
            "Tabela e porosive: të reja, në gatim dhe gati",
            "Live-Tafel mit neuen, laufenden und fertigen Bestellungen",
          ),
        },
        {
          label: overview,
          src: "/projects/quickbite/web-overview.webp",
          alt: l(
            "Restaurant overview with revenue per day, best sellers and orders by hour",
            "Përmbledhja e restorantit me të ardhura ditore, më të shiturat dhe porositë sipas orës",
            "Übersicht mit Tagesumsatz, Bestsellern und Bestellungen nach Uhrzeit",
          ),
        },
        {
          label: l("Menu", "Menyja", "Menü"),
          src: "/projects/quickbite/web-menu.webp",
          alt: l(
            "Menu editor with photos, prices, ratings and a switch for availability",
            "Redaktimi i menysë me foto, çmime, vlerësime dhe çelës për disponueshmëri",
            "Menüverwaltung mit Fotos, Preisen, Bewertungen und Schalter für Verfügbarkeit",
          ),
        },
      ],
    },
  },
  {
    id: "nnsh-diti",
    name: "N.N.SH. DITI",
    summary: l(
      "Website of a facade and drywall company in Kosovo. On the home page a 3D house goes from bare brick to a finished facade as you scroll. Slower devices get prepared pictures of the same scenes instead.",
      "Faqja e një kompanie për fasada dhe knauf në Kosovë. Në faqen kryesore një shtëpi 3D kalon nga tulla te fasada e përfunduar ndërsa rrotullon faqen. Pajisjet më të dobëta marrin pamje të gatshme të të njëjtave skena.",
      "Website einer Firma für Fassaden und Trockenbau im Kosovo. Auf der Startseite wird ein 3D-Haus beim Scrollen vom Rohbau zur fertigen Fassade. Schwächere Geräte erhalten stattdessen vorbereitete Bilder derselben Szenen.",
    ),
    role: l("Sole developer", "Zhvilluesi i vetëm", "Alleiniger Entwickler"),
    tech: ["Next.js", "React 19", "TypeScript", "three.js", "Tailwind CSS"],
    links: [{ label: openSite, href: "https://www.nnsh-diti.com" }],
    previewNote: l(
      "Pages of the public site, which is in Albanian. Open it to scroll through the 3D film.",
      "Pamje nga faqja publike. Hape për ta parë filmin 3D duke e rrotulluar.",
      "Seiten der öffentlichen Website auf Albanisch. Öffnen Sie sie, um durch den 3D-Film zu scrollen.",
    ),
    preview: {
      kind: "pages",
      address: "N.N.SH. DITI",
      pages: [
        {
          label: l("Brick", "Tulla", "Rohbau"),
          src: "/projects/nnsh-diti/web-home.webp",
          alt: l(
            "Home page with a 3D house in bare brick and the stages of the work below it",
            "Faqja kryesore me një shtëpi 3D prej tulle dhe fazat e punës poshtë",
            "Startseite mit einem 3D-Haus im Rohbau und den Arbeitsschritten darunter",
          ),
        },
        {
          label: l("Drywall", "Knauf", "Trockenbau"),
          src: "/projects/nnsh-diti/web-drywall.webp",
          alt: l(
            "3D scene inside the house with a metal frame and gypsum boards on the ceiling",
            "Skenë 3D brenda shtëpisë me konstruksion metalik dhe pllaka gipsi në tavan",
            "3D-Szene im Haus mit Metallprofilen und Gipsplatten an der Decke",
          ),
        },
        {
          label: l("Projects", "Punimet", "Referenzen"),
          src: "/projects/nnsh-diti/web-work.webp",
          alt: l(
            "Project list with filters by type of work and town",
            "Lista e punimeve me filtra sipas llojit dhe vendit",
            "Projektliste mit Filtern nach Arbeitsart und Ort",
          ),
        },
      ],
    },
  },
  {
    id: "novel",
    name: "Novel Innenausbau",
    summary: l(
      "Website of a Swiss company that builds kitchens, wardrobes and interiors. Visitors slide between sketch and finished kitchen, browse projects and request a quote with an attached file.",
      "Faqja e një kompanie zvicerane që punon kuzhina, dollapë dhe interierë. Vizitorët krahasojnë skicën me kuzhinën e përfunduar, shohin projektet dhe kërkojnë ofertë me skedar të bashkëngjitur.",
      "Website einer Schweizer Firma für Küchen, Einbauschränke und Innenausbau. Besucher vergleichen Skizze und fertige Küche, sehen Projekte an und fordern eine Offerte mit Anhang an.",
    ),
    role: l("Sole developer", "Zhvilluesi i vetëm", "Alleiniger Entwickler"),
    tech: ["Next.js", "TypeScript", "Bootstrap", "Nodemailer"],
    links: [{ label: openSite, href: "https://www.novel-ag.ch" }],
    previewNote: l(
      "Pages of the public site, which is in German.",
      "Pamje nga faqja publike, që është në gjermanisht.",
      "Seiten der öffentlichen Website.",
    ),
    preview: {
      kind: "pages",
      address: "Novel Innenausbau",
      pages: [
        {
          label: l("Home", "Kreu", "Startseite"),
          src: "/projects/novel/web-home.webp",
          alt: l(
            "Home page with a slider between a kitchen sketch and the finished kitchen",
            "Faqja kryesore me krahasim mes skicës dhe kuzhinës së përfunduar",
            "Startseite mit Schieberegler zwischen Skizze und fertiger Küche",
          ),
        },
        {
          label: l("Projects", "Projektet", "Referenzen"),
          src: "/projects/novel/web-references.webp",
          alt: l(
            "Project gallery filtered by kitchens, wardrobes and bedrooms",
            "Galeria e projekteve me filtra për kuzhina, dollapë dhe dhoma gjumi",
            "Projektgalerie mit Filtern für Küchen, Einbauschränke und Schlafzimmer",
          ),
        },
      ],
    },
  },
  {
    id: "invoice-checkout",
    name: "Invoice Checkout",
    summary: l(
      "Works out VAT and splits an order into invoices that never pass $500. All sums use whole numbers, so nothing is lost to rounding, and 500 random carts are checked against every rule in the tests.",
      "Llogarit TVSH-në dhe e ndan porosinë në fatura që nuk i kalojnë $500. Të gjitha shumat janë numra të plotë, prandaj asgjë nuk humbet nga rrumbullakimi, dhe testet kontrollojnë 500 shporta të rastësishme sipas çdo rregulli.",
      "Berechnet die Mehrwertsteuer und teilt eine Bestellung in Rechnungen auf, die nie über 500 $ liegen. Alle Beträge sind ganze Zahlen, daher geht beim Runden nichts verloren, und die Tests prüfen 500 zufällige Warenkörbe gegen jede Regel.",
    ),
    role: solo,
    tech: ["React", "TypeScript", "Vite"],
    links: [
      { label: openSite, href: "https://invoice-checkout.vercel.app" },
      { label: code, href: `${github}/invoice-checkout` },
    ],
    previewNote: l(
      "The live site. Choose “Load PDF scenario” to see a full order split up.",
      "Faqja e vërtetë. Zgjidh “Load PDF scenario” për të parë si ndahet një porosi e plotë.",
      "Die Live-Website. Mit „Load PDF scenario“ sehen Sie, wie eine ganze Bestellung aufgeteilt wird.",
    ),
    preview: { kind: "live", src: "https://invoice-checkout.vercel.app" },
  },
  {
    id: "leave-calculator",
    name: l("Leave calculator", "Llogaritësi i pushimit", "Urlaubsrechner"),
    summary: l(
      "Calculates annual leave under Kosovo's Labour Law, for employees, in Albanian. Every legal number sits in one file next to the article it comes from. All data stays in the browser.",
      "Llogarit pushimin vjetor sipas Ligjit të Punës të Kosovës, për punëtorët, në shqip. Çdo numër ligjor është në një skedar, pranë nenit nga vjen. Të gjitha të dhënat mbeten në shfletues.",
      "Berechnet den Jahresurlaub nach dem Arbeitsgesetz des Kosovo, für Angestellte, auf Albanisch. Jede gesetzliche Zahl steht in einer Datei neben ihrem Artikel. Alle Daten bleiben im Browser.",
    ),
    role: solo,
    tech: ["Next.js", "TypeScript", "Vitest"],
    links: [
      { label: openSite, href: "https://kosovo-leave-calculator.vercel.app" },
      { label: code, href: `${github}/kosovo-leave-calculator` },
    ],
    previewNote: l("The live site, in Albanian.", "Faqja e vërtetë.", "Die Live-Website, auf Albanisch."),
    preview: { kind: "live", src: "https://kosovo-leave-calculator.vercel.app" },
  },
];

const caseStudies: Source<Site["caseStudies"]> = [
  {
    id: "car-rental",
    name: "Car Rental",
    context: l("Personal project, 2025 to 2026", "Projekt personal, 2025 deri 2026", "Eigenes Projekt, 2025 bis 2026"),
    cover: { web: "/projects/car-rental/web-calendar.webp", app: "/projects/car-rental/app-home.webp" },
    appId: "car-rental",
    problem: l(
      "Several rental companies share one platform. Two customers must never get the same car on the same day, and no company may see the business of another.",
      "Disa kompani të makinave me qira ndajnë një platformë. Dy klientë nuk guxojnë kurrë ta marrin të njëjtën makinë në të njëjtën ditë, dhe asnjë kompani nuk guxon t'i shohë punët e tjetrës.",
      "Mehrere Autovermietungen teilen sich eine Plattform. Zwei Kunden dürfen nie dasselbe Auto am selben Tag bekommen, und keine Firma darf die Geschäfte einer anderen sehen.",
    ),
    work: l(
      "I built the app for customers and companies, the dashboard for companies and platform admins, and the NestJS API with online payments.",
      "Ndërtova aplikacionin për klientë dhe kompani, panelin për kompani dhe administratorë, dhe API-në me NestJS e pagesa online.",
      "Ich habe die App für Kunden und Firmen gebaut, das Dashboard für Firmen und Plattform-Admins und die NestJS-API mit Online-Zahlungen.",
    ),
    decisions: [
      {
        title: l("The database decides who was first", "Databaza vendos kush ishte i pari", "Die Datenbank entscheidet, wer zuerst war"),
        text: l(
          "The API locks the car while it checks the dates, so two bookings at the same moment wait for each other and only one goes through.",
          "API-ja e bllokon makinën ndërsa kontrollon datat, prandaj dy rezervime në të njëjtin moment presin njëri-tjetrin dhe kalon vetëm njëri.",
          "Die API sperrt das Auto, während sie die Termine prüft. Zwei gleichzeitige Buchungen warten aufeinander, und nur eine kommt durch.",
        ),
      },
      {
        title: l("A payment counts once", "Një pagesë numërohet një herë", "Eine Zahlung zählt einmal"),
        text: l(
          "The app, Stripe and the company can all report the same payment at the same time. Each change locks the booking first, so it is recorded once.",
          "Aplikacioni, Stripe dhe kompania mund ta raportojnë të njëjtën pagesë në të njëjtën kohë. Çdo ndryshim e bllokon fillimisht rezervimin, prandaj regjistrohet një herë.",
          "App, Stripe und Firma können dieselbe Zahlung gleichzeitig melden. Jede Änderung sperrt zuerst die Buchung, deshalb wird sie nur einmal erfasst.",
        ),
      },
      {
        title: l("Only the API works out prices", "Çmimet i llogarit vetëm API-ja", "Nur die API berechnet Preise"),
        text: l(
          "Seasonal rates, long-term discounts, extras and promo codes come together in one place. The app and the dashboard show the quote they get.",
          "Çmimet sezonale, zbritjet për qëndrim të gjatë, shtesat dhe kodet promovuese bashkohen në një vend. Aplikacioni dhe paneli tregojnë ofertën që marrin.",
          "Saisonpreise, Langzeitrabatte, Extras und Gutscheincodes kommen an einer Stelle zusammen. App und Dashboard zeigen das Angebot, das sie erhalten.",
        ),
      },
    ],
    result: [
      l(
        "The app runs in Albanian, English and German. You can use it yourself on the phone at the top of this page.",
        "Aplikacioni punon në shqip, anglisht dhe gjermanisht. Mund ta përdorësh vetë në telefonin në krye të kësaj faqeje.",
        "Die App läuft auf Albanisch, Englisch und Deutsch. Sie können sie oben auf dieser Seite im Handy selbst benutzen.",
      ),
    ],
    tech: ["React Native", "Expo", "Next.js", "NestJS", "TypeORM", "PostgreSQL", "Stripe"],
    links: [],
    note: l("The code is private.", "Kodi është privat.", "Der Code ist privat."),
  },
  {
    id: "emergency-call",
    name: "Emergency Call",
    context: l("Personal project, 2026", "Projekt personal, 2026", "Eigenes Projekt, 2026"),
    cover: { web: "/projects/emergency-call/web-map.webp", app: "/projects/emergency-call/app-home.webp" },
    appId: "emergency-call",
    problem: l(
      "Somebody reporting an emergency may have a weak connection, little time and no exact address. The report still has to reach the right center, and the person has to know whether it did.",
      "Dikush që raporton një emergjencë mund të ketë lidhje të dobët, pak kohë dhe asnjë adresë të saktë. Raporti prapë duhet të arrijë te qendra e duhur, dhe personi duhet ta dijë nëse arriti.",
      "Wer einen Notfall meldet, hat vielleicht schlechten Empfang, wenig Zeit und keine genaue Adresse. Die Meldung muss trotzdem die richtige Zentrale erreichen, und die Person muss wissen, ob sie angekommen ist.",
    ),
    work: l(
      "I built all three parts: the React Native app for the public, the Next.js dashboard for emergency centers, and the NestJS API that connects them.",
      "I ndërtova të tria pjesët: aplikacionin React Native për qytetarët, panelin Next.js për qendrat e emergjencës dhe API-në NestJS që i lidh.",
      "Ich habe alle drei Teile gebaut: die React-Native-App für die Bevölkerung, das Next.js-Dashboard für Notrufzentralen und die NestJS-API, die sie verbindet.",
    ),
    decisions: [
      {
        title: l("“Sent” means the server confirmed it", "“Dërguar” do të thotë që serveri e konfirmoi", "„Gesendet“ heißt: vom Server bestätigt"),
        text: l(
          "Until then the report stays on the phone, marked as not sent, next to a call button. Before trying again, the app asks the server whether it already has the report.",
          "Deri atëherë raporti mbetet në telefon, i shënuar si i padërguar, pranë një butoni për thirrje. Para se të provojë përsëri, aplikacioni e pyet serverin nëse e ka marrë tashmë.",
          "Bis dahin bleibt die Meldung auf dem Handy, als nicht gesendet markiert, neben einem Anrufknopf. Vor einem neuen Versuch fragt die App den Server, ob er die Meldung schon hat.",
        ),
      },
      {
        title: l("The API picks the center, not the app", "Qendrën e zgjedh API-ja, jo aplikacioni", "Die API wählt die Zentrale, nicht die App"),
        text: l(
          "Each report goes to the closest active center that can handle that type. If there is none, administrators are alerted.",
          "Çdo raport shkon te qendra aktive më e afërt që merret me atë lloj. Nëse nuk ka, njoftohen administratorët.",
          "Jede Meldung geht an die nächste aktive Zentrale, die für diese Art zuständig ist. Gibt es keine, werden Administratoren alarmiert.",
        ),
      },
      {
        title: l("Lock screens are not private", "Ekrani i kyçur nuk është privat", "Sperrbildschirme sind nicht privat"),
        text: l(
          "Push messages never mention the type of emergency. Medical details reach the center only while the report is open.",
          "Njoftimet nuk e përmendin kurrë llojin e emergjencës. Të dhënat mjekësore arrijnë te qendra vetëm derisa raporti është i hapur.",
          "Push-Nachrichten nennen nie die Art des Notfalls. Medizinische Angaben sieht die Zentrale nur, solange die Meldung offen ist.",
        ),
      },
    ],
    result: [
      l(
        "A report sent from the app appears live in the center's dashboard, and each status change goes back to the phone.",
        "Raporti i dërguar nga aplikacioni shfaqet menjëherë në panelin e qendrës, dhe çdo ndryshim statusi kthehet te telefoni.",
        "Eine Meldung aus der App erscheint live im Dashboard der Zentrale, und jede Statusänderung geht zurück aufs Handy.",
      ),
      todo(
        l(
          "Add a hosted demo, or real usage if there is any",
          "Shto një demo online, ose përdorim real nëse ka",
          "Online-Demo ergänzen oder echte Nutzung, falls vorhanden",
        ),
      ),
    ],
    tech: ["React Native", "Expo", "Next.js", "NestJS", "Supabase Postgres", "Server-Sent Events"],
    links: [
      { label: l("App", "Aplikacioni", "App"), href: `${github}/emergency-call-app` },
      { label: l("Dashboard", "Paneli", "Dashboard"), href: `${github}/emergency-call-dashboard` },
      { label: "API", href: `${github}/emergency-call-backend` },
    ],
  },
  {
    id: "ag-market",
    name: "AG Market",
    context: l("Personal project, 2025 to 2026", "Projekt personal, 2025 deri 2026", "Eigenes Projekt, 2025 bis 2026"),
    cover: { web: "/projects/ag-market/web-dashboard.webp", app: "/projects/ag-market/app-home.webp" },
    appId: "ag-market",
    problem: l(
      "Shoppers and staff use the same products, stock and orders, but must never have the same access.",
      "Blerësit dhe stafi përdorin të njëjtat produkte, stok dhe porosi, por nuk duhet të kenë kurrë të njëjtën qasje.",
      "Kunden und Personal nutzen dieselben Produkte, Bestände und Bestellungen, dürfen aber nie denselben Zugriff haben.",
    ),
    work: l(
      "I built the shopping app, the admin dashboard and the API. Staff can also work from the app, with the same permissions they have on the web.",
      "Ndërtova aplikacionin e blerjes, panelin e administrimit dhe API-në. Stafi mund të punojë edhe nga aplikacioni, me të njëjtat leje si në web.",
      "Ich habe die Shopping-App, das Admin-Dashboard und die API gebaut. Das Personal kann auch in der App arbeiten, mit denselben Berechtigungen wie im Web.",
    ),
    decisions: [
      {
        title: l("Two kinds of account, two kinds of token", "Dy lloje llogarish, dy lloje tokenash", "Zwei Arten von Konten, zwei Arten von Tokens"),
        text: l(
          "Customers and staff sign in separately, and each token has its own secret. Staff rights come from their role plus individual overrides.",
          "Klientët dhe stafi kyçen veçmas, dhe çdo token ka sekretin e vet. Të drejtat e stafit vijnë nga roli plus përjashtimet individuale.",
          "Kunden und Personal melden sich getrennt an, und jedes Token hat ein eigenes Secret. Die Rechte des Personals ergeben sich aus der Rolle plus individuellen Ausnahmen.",
        ),
      },
      {
        title: l("A cart before an account", "Shporta para llogarisë", "Erst der Warenkorb, dann das Konto"),
        text: l(
          "Guests can fill a cart and check out. When they sign in, the cart on the phone is merged into the one on the server.",
          "Mysafirët mund ta mbushin shportën dhe të porosisin. Kur kyçen, shporta në telefon bashkohet me atë në server.",
          "Gäste können einen Warenkorb füllen und bestellen. Melden sie sich an, wird der Warenkorb auf dem Handy mit dem auf dem Server zusammengeführt.",
        ),
      },
      {
        title: l("Errors that people and code can both read", "Gabime që i kuptojnë njerëzit dhe kodi", "Fehler, die Menschen und Code verstehen"),
        text: l(
          "Messages come back in Albanian, English, German or Serbian. Next to each one is a key that never changes, so the apps can react to it.",
          "Mesazhet kthehen në shqip, anglisht, gjermanisht ose serbisht. Pranë secilit është një çelës që nuk ndryshon kurrë, që aplikacionet të mund të reagojnë.",
          "Meldungen kommen auf Albanisch, Englisch, Deutsch oder Serbisch zurück. Daneben steht ein Schlüssel, der sich nie ändert, damit die Apps darauf reagieren können.",
        ),
      },
    ],
    result: [
      l(
        "One API runs both the shop and the back office, with unit and end-to-end tests and a generated OpenAPI contract.",
        "Një API e mban edhe dyqanin edhe administrimin, me teste unit dhe end-to-end dhe kontratë OpenAPI të gjeneruar.",
        "Eine API betreibt Shop und Backoffice, mit Unit- und End-to-End-Tests und einem generierten OpenAPI-Vertrag.",
      ),
      todo(l("Add a hosted demo", "Shto një demo online", "Online-Demo ergänzen")),
    ],
    tech: ["React Native", "Expo", "Next.js", "NestJS", "Prisma", "PostgreSQL", "Docker"],
    links: [
      { label: l("App", "Aplikacioni", "App"), href: `${github}/ecommerce-app` },
      { label: l("Dashboard", "Paneli", "Dashboard"), href: `${github}/ecommerce-dashboard` },
      { label: "API", href: `${github}/ecommerce-backend` },
    ],
  },
  {
    id: "arma-fix",
    name: l("Arma-Fix platform", "Platforma Arma-Fix", "Arma-Fix-Plattform"),
    context: l(
      "Client work, Arma-Fix AG, Switzerland, 2024 to 2025",
      "Punë për klient, Arma-Fix AG, Zvicër, 2024 deri 2025",
      "Kundenauftrag, Arma-Fix AG, Schweiz, 2024 bis 2025",
    ),
    appId: "arma-fix",
    problem: l(
      "One product had to work as a phone app and as a web dashboard, on top of the same data.",
      "Një produkt duhej të punonte si aplikacion në telefon dhe si panel web, mbi të njëjtat të dhëna.",
      "Ein Produkt musste als Handy-App und als Web-Dashboard funktionieren, auf denselben Daten.",
    ),
    work: l(
      "I developed and maintained the whole stack: the Expo app, the Next.js web app and admin dashboard, and the NestJS backend.",
      "Zhvillova dhe mirëmbajta gjithçka: aplikacionin Expo, aplikacionin web dhe panelin me Next.js, dhe backend-in me NestJS.",
      "Ich habe den gesamten Stack entwickelt und gewartet: die Expo-App, die Next.js-Web-App mit Admin-Dashboard und das NestJS-Backend.",
    ),
    decisions: [
      {
        title: l("One backend for both apps", "Një backend për të dyja", "Ein Backend für beide"),
        text: l(
          "The mobile app and the dashboard talk to the same NestJS REST APIs, backed by PostgreSQL.",
          "Aplikacioni mobil dhe paneli flasin me të njëjtat REST API në NestJS, mbi PostgreSQL.",
          "Mobile App und Dashboard sprechen mit denselben NestJS-REST-APIs auf PostgreSQL.",
        ),
      },
      {
        title: l("Access by role", "Qasja sipas rolit", "Zugriff nach Rolle"),
        text: l(
          "JWT authentication and role-based access control decide what each signed-in person can do.",
          "Autentifikimi me JWT dhe qasja sipas rolit vendosin çfarë mund të bëjë secili i kyçur.",
          "JWT-Authentifizierung und rollenbasierte Zugriffe bestimmen, was angemeldete Personen tun können.",
        ),
      },
      {
        title: l("TypeScript from end to end", "TypeScript nga fillimi në fund", "Durchgehend TypeScript"),
        text: l(
          "Mobile, web and backend share one language, with Redux Toolkit and RTK Query on the client side.",
          "Mobile, web dhe backend ndajnë një gjuhë, me Redux Toolkit dhe RTK Query në anën e klientit.",
          "Mobile, Web und Backend teilen sich eine Sprache, mit Redux Toolkit und RTK Query auf der Client-Seite.",
        ),
      },
    ],
    result: [
      l("The platform is live and in use.", "Platforma është aktive dhe në përdorim.", "Die Plattform ist live und wird genutzt."),
    ],
    tech: ["React Native", "Expo", "Next.js", "NestJS", "PostgreSQL", "Docker"],
    links: [{ label: l("Company site", "Faqja e kompanisë", "Website der Firma"), href: "https://arma-fix.ch" }],
  },
];

/** The first entry gets the interactive diagram; the others are listed below it. */
const backends: Source<Site["backends"]> = [
  {
    id: "emergency-call-api",
    name: "Emergency Call API",
    summary: l(
      "Every request passes the same checks before it touches the database. Choose who is calling and see how far they get.",
      "Çdo kërkesë kalon të njëjtat kontrolle para se ta prekë databazën. Zgjidh kush po thërret dhe shiko deri ku arrin.",
      "Jede Anfrage durchläuft dieselben Prüfungen, bevor sie die Datenbank erreicht. Wählen Sie, wer anfragt, und sehen Sie, wie weit die Anfrage kommt.",
    ),
    decisions: [
      {
        title: l("One live connection per dashboard", "Një lidhje e drejtpërdrejtë për panel", "Eine Live-Verbindung pro Dashboard"),
        text: l(
          "Centers receive new reports and changes over Server-Sent Events. Updates flow one way, from the API to the dashboard, which reconnects by itself.",
          "Qendrat i marrin raportet dhe ndryshimet me Server-Sent Events. Të dhënat shkojnë në një drejtim, nga API-ja te paneli, i cili rilidhet vetë.",
          "Zentralen erhalten neue Meldungen und Änderungen über Server-Sent Events. Die Daten fließen nur von der API zum Dashboard, das sich selbst neu verbindet.",
        ),
      },
      {
        title: l("Refresh tokens work once", "Refresh tokeni vlen një herë", "Refresh-Tokens gelten einmal"),
        text: l(
          "Access tokens last 7 days and refresh tokens 30. Each refresh replaces the old one.",
          "Access tokeni vlen 7 ditë dhe refresh tokeni 30. Çdo rifreskim e zëvendëson të vjetrin.",
          "Access-Tokens gelten 7 Tage, Refresh-Tokens 30. Jede Erneuerung ersetzt das alte.",
        ),
      },
      {
        title: l("Login limits per person, not per network", "Kufiri i kyçjes për person, jo për rrjet", "Login-Limits pro Person, nicht pro Netzwerk"),
        text: l(
          "Attempts are counted by IP and email together, so people on one mobile network don't lock each other out.",
          "Përpjekjet numërohen sipas IP-së dhe emailit bashkë, që njerëzit në të njëjtin rrjet mobil të mos e bllokojnë njëri-tjetrin.",
          "Versuche werden nach IP und E-Mail gemeinsam gezählt, damit sich Personen im selben Mobilfunknetz nicht gegenseitig aussperren.",
        ),
      },
    ],
    tech: ["NestJS", "TypeScript", "Supabase Postgres", "Passport JWT", "Swagger", "Jest"],
    links: [{ label: apiCode, href: `${github}/emergency-call-backend` }],
  },
  {
    id: "car-rental-api",
    name: "Car Rental API",
    summary: l(
      "REST API for several rental companies: bookings, prices, payments, chat and settlements. The code is private.",
      "REST API për disa kompani me qira: rezervime, çmime, pagesa, biseda dhe llogari. Kodi është privat.",
      "REST-API für mehrere Autovermietungen: Buchungen, Preise, Zahlungen, Chat und Abrechnungen. Der Code ist privat.",
    ),
    decisions: [
      {
        title: l("Nobody hands out more rights than they have", "Askush nuk jep më shumë të drejta se sa ka", "Niemand vergibt mehr Rechte, als er hat"),
        text: l(
          "Owners and staff choose what each colleague may do. The API refuses any permission the person giving it does not hold.",
          "Pronarët dhe stafi zgjedhin çfarë mund të bëjë secili koleg. API-ja e refuzon çdo leje që nuk e ka vetë ai që e jep.",
          "Inhaber und Personal legen fest, was Kollegen dürfen. Die API lehnt jede Berechtigung ab, die die gebende Person selbst nicht hat.",
        ),
      },
      {
        title: l("Links to chat files expire", "Lidhjet e skedarëve në bisedë skadojnë", "Links zu Chat-Dateien laufen ab"),
        text: l(
          "Photos and documents are private. Only the people in the chat get a link, and it stops working after a while.",
          "Fotot dhe dokumentet janë private. Lidhjen e marrin vetëm pjesëmarrësit e bisedës, dhe pas një kohe ajo nuk vlen më.",
          "Fotos und Dokumente sind privat. Nur die Personen im Chat erhalten einen Link, und er funktioniert nur für begrenzte Zeit.",
        ),
      },
    ],
    tech: ["NestJS", "TypeORM", "PostgreSQL", "Stripe", "Supabase Storage", "Jest"],
    links: [],
  },
  {
    id: "ag-market-api",
    name: "AG Market API",
    summary: l(
      "REST API for the shop and the back office, from catalog and checkout to stock, refunds and invoices.",
      "REST API për dyqanin dhe administrimin, nga katalogu e porosia te stoku, kthimet dhe faturat.",
      "REST-API für Shop und Backoffice, von Katalog und Kasse bis zu Bestand, Erstattungen und Rechnungen.",
    ),
    decisions: [
      {
        title: l("Emails go through the database first", "Emailet kalojnë së pari nga databaza", "E-Mails gehen zuerst durch die Datenbank"),
        text: l(
          "They wait in a PostgreSQL outbox and a worker claims them with row locks, so several servers never send the same one.",
          "Presin në një radhë në PostgreSQL dhe një proces i merr me bllokim rreshtash, prandaj disa serverë nuk e dërgojnë kurrë të njëjtin.",
          "Sie warten in einer PostgreSQL-Outbox, und ein Worker holt sie mit Zeilensperren ab. So senden mehrere Server nie dieselbe E-Mail.",
        ),
      },
      {
        title: l("It won't start with unsafe settings", "Nuk ndizet me cilësime të pasigurta", "Mit unsicheren Einstellungen startet sie nicht"),
        text: l(
          "In production the API stops if secrets are missing or still have their example values.",
          "Në produksion API-ja ndalet nëse mungojnë sekretet ose kanë ende vlerat shembull.",
          "In Produktion bricht die API ab, wenn Secrets fehlen oder noch die Beispielwerte haben.",
        ),
      },
    ],
    tech: ["NestJS", "Prisma", "PostgreSQL", "Argon2", "Stripe", "Docker"],
    links: [{ label: apiCode, href: `${github}/ecommerce-backend` }],
  },
  {
    id: "quickbite-api",
    name: "QuickBite API",
    summary: l(
      "Menu, orders, customers and statistics for a restaurant, for the app and the dashboard. The code is private.",
      "Menyja, porositë, klientët dhe statistikat e një restoranti, për aplikacionin dhe panelin. Kodi është privat.",
      "Menü, Bestellungen, Gäste und Statistiken eines Restaurants, für App und Dashboard. Der Code ist privat.",
    ),
    decisions: [
      {
        title: l("The cart only shows prices", "Shporta vetëm i tregon çmimet", "Der Warenkorb zeigt Preise nur an"),
        text: l(
          "The API works out every total, including delivery, tax and discount codes, so nobody can send their own price.",
          "API-ja e llogarit çdo shumë, me dërgesë, tatim dhe kode zbritjeje, prandaj askush nuk mund ta dërgojë çmimin e vet.",
          "Die API berechnet jede Summe samt Lieferung, Steuer und Rabattcodes. So kann niemand einen eigenen Preis schicken.",
        ),
      },
      {
        title: l("Guests can follow an order too", "Edhe mysafirët e ndjekin porosinë", "Auch Gäste können eine Bestellung verfolgen"),
        text: l(
          "An order without an account gets its own tracking token. Whoever holds it can see the order, and cancel it until the restaurant accepts.",
          "Porosia pa llogari merr tokenin e vet të ndjekjes. Kush e ka, mund ta shohë porosinë dhe ta anulojë derisa restoranti ta pranojë.",
          "Eine Bestellung ohne Konto erhält ein eigenes Tracking-Token. Wer es hat, sieht die Bestellung und kann sie stornieren, bis das Restaurant sie annimmt.",
        ),
      },
    ],
    tech: ["NestJS", "TypeORM", "PostgreSQL", "Swagger", "Jest"],
    links: [],
  },
  {
    id: "call-center-api",
    name: "Call Center Workspace",
    summary: l(
      "A small CRM that scores sales leads, sorts them and suggests the next action.",
      "Një CRM i vogël që i vlerëson klientët e mundshëm, i rendit dhe sugjeron hapin e radhës.",
      "Ein kleines CRM, das Leads bewertet, sortiert und den nächsten Schritt vorschlägt.",
    ),
    decisions: [
      {
        title: l("Scoring stays on the server", "Vlerësimi mbetet në server", "Die Bewertung bleibt auf dem Server"),
        text: l(
          "The web app only shows the score. Because recent contact counts, it is worked out again each time a lead is read.",
          "Aplikacioni web vetëm e tregon vlerësimin. Meqë kontaktet e fundit ndikojnë, ai llogaritet përsëri sa herë lexohet.",
          "Die Web-App zeigt den Wert nur an. Weil kürzliche Kontakte zählen, wird er bei jedem Lesen neu berechnet.",
        ),
      },
      {
        title: l("Imports that don't create duplicates", "Importe pa dublikate", "Importe ohne Duplikate"),
        text: l(
          "Up to 1,000 leads come in from a CSV file, and the reply lists the rows that were skipped.",
          "Deri në 1.000 kontakte vijnë nga një skedar CSV, dhe përgjigjja i liston rreshtat e kapërcyer.",
          "Bis zu 1.000 Leads kommen aus einer CSV-Datei, und die Antwort listet die übersprungenen Zeilen auf.",
        ),
      },
    ],
    tech: ["NestJS", "Prisma", "PostgreSQL", "Next.js", "Docker"],
    links: [{ label: code, href: `${github}/call-center-workspace` }],
  },
];

/** The last month on the experience chart. Move it forward when you edit the site. */
export const chartEnd = "2027-01";

const kosovo = l("Kosovo", "Kosovë", "Kosovo");

/** Job titles stay in English, as on the CV. */
const jobs: Source<Site["jobs"]> = [
  {
    company: "UNISOFT L.L.C.",
    role: "Frontend & Mobile Engineer",
    place: kosovo,
    start: "2025-04",
    url: "https://unisoft-rks.com",
    points: [
      l(
        "Develop web and mobile applications with React and React Native.",
        "Zhvilloj aplikacione web dhe mobile me React dhe React Native.",
        "Entwicklung von Web- und Mobile-Apps mit React und React Native.",
      ),
      l(
        "Build and release cross-platform apps with Expo on iOS and Android.",
        "Ndërtoj dhe publikoj aplikacione për iOS dhe Android me Expo.",
        "Bau und Veröffentlichung plattformübergreifender Apps mit Expo für iOS und Android.",
      ),
      l(
        "Turn UI/UX designs into responsive, accessible interfaces.",
        "I kthej dizajnet UI/UX në ndërfaqe responsive dhe të qasshme.",
        "Umsetzung von UI/UX-Designs in responsive, barrierefreie Oberflächen.",
      ),
    ],
    tech: ["React", "React Native", "Expo", "TypeScript", "RTK Query", "TanStack Query", "Push Notifications"],
  },
  {
    company: "Ombrella Tech L.L.C.",
    role: "Frontend Engineer",
    place: kosovo,
    start: "2024-08",
    end: "2025-04",
    // ombrellatech.com from the CV did not resolve when the site was built.
    points: [
      l(
        "Translated complex Figma designs into responsive interfaces.",
        "I ktheva dizajnet e ndërlikuara nga Figma në ndërfaqe responsive.",
        "Umsetzung komplexer Figma-Designs in responsive Oberflächen.",
      ),
      l(
        "Used RTK Query for data fetching, caching and synchronization.",
        "Përdora RTK Query për marrjen, ruajtjen dhe sinkronizimin e të dhënave.",
        "Einsatz von RTK Query für Datenabruf, Caching und Synchronisierung.",
      ),
      l(
        "Organized components with atomic design across entire applications.",
        "I organizova komponentët me atomic design në aplikacione të tëra.",
        "Strukturierung der Komponenten nach Atomic Design in ganzen Anwendungen.",
      ),
    ],
    tech: ["React", "Next.js", "TypeScript", "Redux Toolkit", "Radix UI", "Chakra UI"],
  },
  {
    company: "Arma-Fix AG",
    role: "Full-Stack & Mobile Engineer",
    place: l("Switzerland", "Zvicër", "Schweiz"),
    start: "2024-05",
    end: "2025-02",
    url: "https://arma-fix.ch",
    points: [
      l(
        "Developed and maintained a platform with an Expo app, a Next.js web app and a NestJS backend.",
        "Zhvillova dhe mirëmbajta një platformë me aplikacion Expo, aplikacion web Next.js dhe backend NestJS.",
        "Entwicklung und Wartung einer Plattform mit Expo-App, Next.js-Web-App und NestJS-Backend.",
      ),
      l(
        "Created an admin dashboard to manage application data and user interactions.",
        "Krijova një panel administrimi për të dhënat dhe ndërveprimet e përdoruesve.",
        "Aufbau eines Admin-Dashboards zur Verwaltung von Anwendungsdaten und Nutzerinteraktionen.",
      ),
      l(
        "Built REST APIs for secure communication with the PostgreSQL database.",
        "Ndërtova REST API për komunikim të sigurt me databazën PostgreSQL.",
        "Entwicklung von REST-APIs für die sichere Kommunikation mit der PostgreSQL-Datenbank.",
      ),
    ],
    tech: ["React Native", "Next.js", "NestJS", "PostgreSQL", "JWT", "RBAC", "Docker"],
  },
  {
    company: "Rockapps L.L.C.",
    role: "Frontend & Mobile Engineer",
    place: kosovo,
    start: "2022-11",
    end: "2024-05",
    url: "https://rockapps.net",
    points: [
      l(
        "Built responsive web applications with React and Vue.",
        "Ndërtova aplikacione web responsive me React dhe Vue.",
        "Entwicklung responsiver Webanwendungen mit React und Vue.",
      ),
      l("Designed interfaces with Tailwind CSS.", "Dizajnova ndërfaqe me Tailwind CSS.", "Gestaltung von Oberflächen mit Tailwind CSS."),
      l(
        "Developed cross-platform apps with React Native and native device features.",
        "Zhvillova aplikacione për iOS dhe Android me React Native dhe funksionet e pajisjes.",
        "Entwicklung plattformübergreifender Apps mit React Native und nativen Gerätefunktionen.",
      ),
    ],
    tech: ["React", "React Native", "Vue.js", "Next.js", "Tailwind CSS", "Material UI"],
  },
  {
    company: "Distance Academia",
    role: "Frontend Developer",
    place: kosovo,
    start: "2021-02",
    end: "2022-11",
    // distanceacademia.com from the CV did not resolve when the site was built.
    points: [
      l(
        "Moved class-based React components to functional components with Hooks.",
        "I ktheva komponentët React me klasa në komponentë funksionalë me Hooks.",
        "Umstellung klassenbasierter React-Komponenten auf Funktionskomponenten mit Hooks.",
      ),
      l(
        "Improved performance and responsiveness through code optimization.",
        "Përmirësova shpejtësinë dhe reagimin duke e optimizuar kodin.",
        "Bessere Leistung und Reaktionszeit durch Code-Optimierung.",
      ),
    ],
    tech: ["React", "Next.js", "Redux", "JavaScript", "Bootstrap"],
  },
];

const skills: Source<Site["skills"]> = [
  {
    area: "Frontend",
    items: ["TypeScript", "JavaScript", "React", "Next.js", "Vue.js", "Redux Toolkit", "RTK Query", "TanStack Query"],
  },
  {
    area: "Backend",
    items: [
      "Node.js",
      "NestJS",
      "Express.js",
      "REST APIs",
      l("JWT authentication", "Autentifikim me JWT", "JWT-Authentifizierung"),
    ],
  },
  {
    area: "Mobile",
    items: [
      "React Native",
      "Expo",
      l("iOS deployment", "Publikim në iOS", "iOS-Veröffentlichung"),
      l("Android deployment", "Publikim në Android", "Android-Veröffentlichung"),
      l("Native device APIs", "API-të e pajisjes", "Native Geräte-APIs"),
      l("Push notifications", "Njoftime push", "Push-Benachrichtigungen"),
    ],
  },
  { area: l("Databases", "Databaza", "Datenbanken"), items: ["PostgreSQL", "MySQL", "MongoDB"] },
  {
    area: l("Architecture", "Arkitektura", "Architektur"),
    items: [
      l("Component-driven architecture", "Arkitekturë me komponentë", "Komponentenbasierte Architektur"),
      "Atomic design",
      l("Role-based access control", "Qasje sipas rolit", "Rollenbasierte Zugriffskontrolle"),
    ],
  },
  {
    area: l("Styling", "Stilizimi", "Styling"),
    items: ["Tailwind CSS", "Shadcn/ui", "Radix UI", "Material UI", "Chakra UI", "Bootstrap", "styled-components"],
  },
  {
    area: l("Tooling", "Veglat", "Werkzeuge"),
    items: ["Git", "GitHub", "Docker", "Vercel", "Webpack", "Babel", "npm", "pnpm", "Yarn", "Jira"],
  },
  {
    area: l("AI-assisted development", "Zhvillim me ndihmën e AI", "KI-gestützte Entwicklung"),
    items: ["Claude Code", "Codex", "GitHub Copilot", "v0", "Gemini"],
  },
];

const prizren = l(
  "University of Prizren “Ukshin Hoti”",
  "Universiteti i Prizrenit “Ukshin Hoti”",
  "Universität Prizren „Ukshin Hoti“",
);

const about: Source<Site["about"]> = {
  text: [
    l(
      "I started in 2021 as a frontend developer at Distance Academia. Mobile came next, at Rockapps, and then the backend: at Arma-Fix I worked on the app, the dashboard and the API of the same platform.",
      "Fillova në vitin 2021 si zhvillues frontend te Distance Academia. Pastaj erdhi mobile, te Rockapps, dhe më vonë backend-i: te Arma-Fix punova në aplikacionin, panelin dhe API-në e së njëjtës platformë.",
      "Ich habe 2021 als Frontend-Entwickler bei Distance Academia angefangen. Danach kam bei Rockapps Mobile dazu und später das Backend: Bei Arma-Fix habe ich an App, Dashboard und API derselben Plattform gearbeitet.",
    ),
    l(
      "I focus on clean architecture, performance and code that stays easy to maintain. I use AI tools to work faster, improve code quality and debug.",
      "Fokusohem te arkitektura e pastër, shpejtësia dhe kodi që mirëmbahet lehtë. Përdor vegla AI për të punuar më shpejt, për ta përmirësuar cilësinë e kodit dhe për të gjetur gabime.",
      "Mir sind saubere Architektur, Leistung und gut wartbarer Code wichtig. Ich nutze KI-Werkzeuge, um schneller zu arbeiten, die Codequalität zu verbessern und Fehler zu finden.",
    ),
  ],
  education: [
    {
      title: l(
        "Master in Computer Science and Technology of Communication",
        "Master në Shkenca Kompjuterike dhe Teknologji të Komunikimit",
        "Master in Informatik und Kommunikationstechnologie",
      ),
      school: prizren,
      years: l("2022 to 2025", "2022 deri 2025", "2022 bis 2025"),
    },
    {
      title: l(
        "Bachelor in Computer Science, Technology of Information and Telecommunication",
        "Bachelor në Shkenca Kompjuterike, Teknologji të Informacionit dhe Telekomunikacionit",
        "Bachelor in Informatik, Informations- und Telekommunikationstechnologie",
      ),
      school: prizren,
      years: l("2018 to 2021", "2018 deri 2021", "2018 bis 2021"),
    },
  ],
  languages: [
    { name: l("Albanian", "Shqip", "Albanisch"), level: l("native", "gjuhë amtare", "Muttersprache") },
    { name: l("English", "Anglisht", "Englisch"), level: l("proficient", "shumë mirë", "sehr gut") },
    { name: l("German", "Gjermanisht", "Deutsch"), level: l("intermediate", "mesatar", "Mittelstufe") },
    { name: l("Turkish", "Turqisht", "Türkisch"), level: l("basic", "bazik", "Grundkenntnisse") },
  ],
  training: [
    "React: The Complete Guide, Udemy",
    "React Native: The Practical Guide, Udemy",
    "Next.js & React: The Complete Guide, Udemy",
    "Vue: The Complete Guide, Udemy",
    "100 Days of Code: Web Development Bootcamp, Udemy",
    "Agile Basics & Scrum Foundations, EX-CITE",
    "Data Structures and Algorithms in Web and Mobile Development, HERAS+",
  ],
};

export const site: Source<Site> = {
  person,
  seo,
  facts,
  sections,
  nav,
  mobileApps,
  webApps,
  caseStudies,
  backends,
  jobs,
  skills,
  about,
};
