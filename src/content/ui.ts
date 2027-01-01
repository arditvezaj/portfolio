/** Labels of the page and the phone. `{name}` is filled in by `fill`. */
import type { Source } from "./types";

const l = (en: string, sq: string, de: string) => ({ en, sq, de });

const labels = {
  skipToWork: l("Skip to work", "Kalo te projektet", "Direkt zu den Projekten"),
  sections: l("Sections", "Seksionet", "Abschnitte"),
  language: l("Language", "Gjuha", "Sprache"),
  switchTheme: l(
    "Switch between day and night",
    "Ndërro mes ditës dhe natës",
    "Zwischen Tag und Nacht wechseln",
  ),
  viewWork: l("View work", "Shiko projektet", "Projekte ansehen"),
  downloadCv: l("Download CV", "Shkarko CV-në", "Lebenslauf herunterladen"),
  downloadCvShort: l("Download CV", "Shkarko CV-në", "Lebenslauf"),
  cvShort: l("CV", "CV", "CV"),
  placeholder: l("Placeholder", "Për t'u plotësuar", "Platzhalter"),
  newTab: l("(opens in a new tab)", "(hapet në skedë të re)", "(öffnet in neuem Tab)"),

  problem: l("Problem", "Problemi", "Problem"),
  whatIDid: l("What I did", "Çfarë bëra", "Was ich gemacht habe"),
  decisions: l("Technical decisions", "Vendimet teknike", "Technische Entscheidungen"),
  result: l("Result", "Rezultati", "Ergebnis"),
  openOnPhone: l("Open on the phone", "Hape në telefon", "Auf dem Handy öffnen"),
  myRole: l("My role", "Roli im", "Meine Rolle"),
  builtWith: l("Built with", "Ndërtuar me", "Gebaut mit"),
  onThePhone: l("On the phone", "Në telefon", "Auf dem Handy"),

  webProjects: l("Web projects", "Projektet web", "Web-Projekte"),
  pagesOf: l("Pages of {name}", "Faqet e {name}", "Seiten von {name}"),
  loadingSite: l("Loading the live site…", "Po hapet faqja…", "Die Website wird geladen…"),
  liveSite: l("{name}, live site", "{name}, faqja e vërtetë", "{name}, Live-Website"),

  to: l("to", "deri", "bis"),
  now: l("now", "tani", "heute"),
  since: l("since", "që nga", "seit"),
  education: l("Education", "Arsimimi", "Ausbildung"),
  languages: l("Languages", "Gjuhët", "Sprachen"),
  training: l("Courses and training", "Kurse dhe trajnime", "Kurse und Weiterbildung"),

  contactTitle: l("Let’s talk", "Le të flasim", "Sprechen wir"),
  contactText: l(
    "I’m looking for a full-stack, backend, frontend or mobile role. Email is the quickest way to reach me.",
    "Kërkoj një punë si zhvillues full-stack, backend, frontend ose mobile. Mënyra më e shpejtë për të më kontaktuar është me email.",
    "Ich suche eine Stelle im Bereich Full-Stack, Backend, Frontend oder Mobile. Am schnellsten erreichen Sie mich per E-Mail.",
  ),
  copyEmail: l("Copy email address", "Kopjo adresën e emailit", "E-Mail-Adresse kopieren"),
  copied: l("Copied", "U kopjua", "Kopiert"),
  copyFailed: l(
    "Could not copy. Select the address instead",
    "Nuk u kopjua. Zgjidhe adresën me dorë",
    "Kopieren nicht möglich. Bitte die Adresse markieren",
  ),

  phoneRegion: l(
    "Introduction and mobile apps",
    "Hyrja dhe aplikacionet mobile",
    "Einführung und mobile Apps",
  ),
  closeApp: l("Close the app", "Mbylle aplikacionin", "App schließen"),
  hintSmall: l(
    "My apps. Tap one to open it.",
    "Aplikacionet e mia. Prek njërin për ta hapur.",
    "Meine Apps. Zum Öffnen antippen.",
  ),
  hintHome: l(
    "A working phone. Open an app.",
    "Telefon që punon. Hap një aplikacion.",
    "Das Handy funktioniert. Öffnen Sie eine App.",
  ),
  hintOpen: l(
    "Swipe up on the bar or press Esc to go home.",
    "Kthehu: rrëshqit shiritin lart ose Esc.",
    "Zurück: Leiste hochwischen oder Esc.",
  ),
  isOpen: l("{name} is open", "{name} është hapur", "{name} ist geöffnet"),
  openOnThePhone: l("{name}, open on the phone", "{name}, hapur në telefon", "{name}, auf dem Handy geöffnet"),
  goHome: l("Go to the home screen", "Shko te ekrani kryesor", "Zum Startbildschirm"),
  homeScreen: l("Home screen", "Ekrani kryesor", "Startbildschirm"),
  home: l("Home", "Kreu", "Start"),
  view: l("View", "Pamja", "Ansicht"),
  app: l("App", "Aplikacioni", "App"),
  about: l("About", "Rreth tij", "Info"),
  starting: l("Starting {name}…", "{name} po hapet…", "{name} wird gestartet…"),
  runningLive: l("{name}, running live", "{name}, punon drejtpërdrejt", "{name}, läuft live"),
  recordingOf: l("Recording of {name}", "Videoja e {name}", "Aufnahme von {name}"),
  threeParts: l(
    "One platform, three parts. Choose one.",
    "Një platformë, tri pjesë. Zgjidh njërën.",
    "Eine Plattform, drei Teile. Wählen Sie einen.",
  ),

  worksAt: l("Works at", "Punon te", "Arbeitet bei"),
  localTime: l("Kosovo time", "Ora në Kosovë", "Uhrzeit im Kosovo"),
  openToRoles: l("Open to new roles", "I hapur për punë të re", "Offen für neue Stellen"),
  stack: l("Stack", "Teknologjitë", "Stack"),
  settings: l("Settings", "Cilësimet", "Einstellungen"),
  mail: l("Mail", "Posta", "Mail"),
  stackHint: l(
    "Pick one to see where I used it.",
    "Zgjidh njërën për të parë ku e kam përdorur.",
    "Wählen Sie eine aus, um zu sehen, wo ich sie eingesetzt habe.",
  ),
  technologies: l("Technologies", "Teknologjitë", "Technologien"),
  job: l("job", "punë", "Stelle"),
  jobs: l("jobs", "punë", "Stellen"),
  appearance: l("Appearance of this site", "Pamja e kësaj faqeje", "Darstellung dieser Website"),
  day: l("Day", "Ditë", "Tag"),
  night: l("Night", "Natë", "Nacht"),
  auto: l("Same as your device", "Si në pajisjen tënde", "Wie auf Ihrem Gerät"),
  experience: l("Experience", "Përvoja", "Erfahrung"),
  newMessage: l("New message", "Mesazh i ri", "Neue Nachricht"),
  mailTo: l("To", "Për", "An"),
  subject: l("Subject", "Tema", "Betreff"),
  interview: l("Interview", "Intervistë", "Vorstellungsgespräch"),
  writeMail: l("Write in your mail app", "Shkruaj me email", "In Ihrer Mail-App schreiben"),

  whoIsCalling: l("Who is calling?", "Kush po e thërret API-në?", "Wer ruft an?"),
  checksInOrder: l(
    "What the API checks, in order",
    "Çfarë kontrollon API-ja, me radhë",
    "Was die API der Reihe nach prüft",
  ),
  checkToken: l("Is there a valid token?", "A ka token të vlefshëm?", "Gibt es ein gültiges Token?"),
  checkRole: l(
    "Is this a center or an admin?",
    "A është qendër ose administrator?",
    "Ist es eine Zentrale oder ein Admin?",
  ),
  checkReport: l(
    "Is this their report, and still open?",
    "A është raporti i tyre, dhe ende i hapur?",
    "Ist es ihre Meldung, und ist sie noch offen?",
  ),
  checkSave: l(
    "Save the change and add it to the timeline",
    "Ruaje ndryshimin dhe shtoje në kronologji",
    "Änderung speichern und im Verlauf festhalten",
  ),
  callerNobody: l("Nobody signed in", "Askush i kyçur", "Niemand angemeldet"),
  callerPerson: l("A person in the app", "Një person në aplikacion", "Eine Person in der App"),
  callerCenter: l("The assigned center", "Qendra përgjegjëse", "Die zuständige Zentrale"),
  meaningNobody: l(
    "No token, so the first check ends the request.",
    "Pa token, kërkesa ndalet te kontrolli i parë.",
    "Ohne Token endet die Anfrage bei der ersten Prüfung.",
  ),
  meaningPerson: l(
    "The token is fine, but only centers and admins may change a status.",
    "Tokeni është në rregull, por statusin mund ta ndryshojnë vetëm qendrat dhe administratorët.",
    "Das Token ist gültig, aber nur Zentralen und Admins dürfen einen Status ändern.",
  ),
  meaningCenter: l(
    "Saved. Dashboards update live and the reporter gets a push message.",
    "U ruajt. Panelet përditësohen menjëherë dhe raportuesi merr një njoftim.",
    "Gespeichert. Die Dashboards aktualisieren sich live, und die meldende Person erhält eine Push-Nachricht.",
  ),
  notReached: l("Not reached", "Nuk u arrit", "Nicht erreicht"),
  passed: l("Passed", "Kaloi", "Bestanden"),
  refused: l("Refused", "U refuzua", "Abgelehnt"),
  dashboards: l("Dashboards", "Panelet", "Dashboards"),
  reportersPhone: l("Reporter's phone", "Telefoni i raportuesit", "Handy der meldenden Person"),
  pushMessage: l("Expo push message", "Njoftim push me Expo", "Push-Nachricht über Expo"),
  notTold: l("Not told", "Nuk njoftohet", "Nicht informiert"),
  request: l("Request", "Kërkesa", "Anfrage"),
  response: l("Response", "Përgjigjja", "Antwort"),
  apiNote: l(
    "Route, checks and roles are the ones in the repository. The values are examples and nothing is sent.",
    "Rruga, kontrollet dhe rolet janë ato të kodit. Vlerat janë shembuj dhe asgjë nuk dërgohet.",
    "Route, Prüfungen und Rollen entsprechen dem Repository. Die Werte sind Beispiele, es wird nichts gesendet.",
  ),
} satisfies Record<string, Source<string>>;

export type Ui = Record<keyof typeof labels, string>;
export const ui: Source<Ui> = labels;

/** fill("Starting {name}…", "Tasks") gives "Starting Tasks…". */
export const fill = (text: string, name: string) => text.replace("{name}", name);
