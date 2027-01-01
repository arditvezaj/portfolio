/**
 * Everything the site says lives in this file.
 *
 * - Facts about Ardit (jobs, dates, skills, education) come from the CV.
 * - Project facts come from the public repositories linked next to them.
 * - `todo("...")` marks something still missing. It shows on the site as a
 *   dashed placeholder; replace it with a plain string to fill it in.
 */
import {
  todo,
  type Backend,
  type CaseStudy,
  type Job,
  type Link,
  type MobileApp,
  type Text,
  type WebApp,
} from "./types";

const github = "https://github.com/arditvezaj";

export const person = {
  name: "Ardit Vezaj",
  role: "Full-Stack Engineer",
  headline: "Ardit Vezaj builds the app, the dashboard and the API behind them.",
  intro:
    "Full-stack engineer working in TypeScript, with React Native and Next.js in front and NestJS and PostgreSQL behind.",
  email: "arditvezaj1@gmail.com",
  cv: "/cv/Ardit-Vezaj-CV.pdf",
  github: { label: "GitHub", href: github },
  linkedin: {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/arditvezaj",
  },
  /** Used for the clock on the phone. */
  timeZone: { id: "Europe/Belgrade", label: "Kosovo" },
};

export const seo = {
  title: "Ardit Vezaj, Full-Stack Engineer",
  description:
    "Full-stack engineer in Kosovo. React Native and Expo apps, Next.js dashboards, and NestJS APIs on PostgreSQL. Open the apps on the phone, read the case studies, download the CV.",
};

/** The quick facts a recruiter looks for first. */
export const facts: { label: string; value: Text }[] = [
  { label: "Now", value: "Frontend & Mobile Engineer at UNISOFT" },
  { label: "Based in", value: "Kosovo" },
  { label: "Open to", value: "Full-stack, backend, frontend and mobile roles" },
  {
    label: "Availability",
    value: todo("Add notice period and remote or on-site preference"),
  },
];

export const mobileApps: MobileApp[] = [
  {
    id: "ag-market",
    name: "AG Market",
    icon: { src: "/projects/ag-market/icon.png" },
    tagline: "Shopping app with a built-in staff mode",
    summary:
      "The shopper side of an e-commerce platform: browse, save, check out with or without an account, and follow orders. Staff switch the same app into a work mode to approve orders, scan barcodes and count stock.",
    role: "Solo project: app, dashboard and API",
    tech: ["React Native", "Expo", "TypeScript", "TanStack Query", "Stripe"],
    links: [
      { label: "App code", href: `${github}/ecommerce-app` },
      { label: "API code", href: `${github}/ecommerce-backend` },
    ],
    previewNote:
      "Real screens from the app, filled with the project's demo data. Tap the GPS watch, add it to the cart and go to checkout.",
    preview: {
      kind: "screens",
      start: "home",
      screens: [
        {
          id: "home",
          src: "/projects/ag-market/app-home.webp",
          alt: "AG Market home screen with a holiday sale banner, categories and featured products",
          hotspots: [
            { label: "Search products", to: "shop", x: 4, y: 15.5, w: 92, h: 6.5 },
            { label: "Open the GPS watch", to: "product", x: 4, y: 73, w: 44, h: 18.5 },
            { label: "Shop tab", to: "shop", x: 20, y: 92, w: 20, h: 6 },
            { label: "Cart tab", to: "cart", x: 60, y: 92, w: 20, h: 6 },
          ],
        },
        {
          id: "shop",
          src: "/projects/ag-market/app-shop.webp",
          alt: "AG Market shop screen with filters and a grid of products",
          hotspots: [
            { label: "Open the GPS watch", to: "product", x: 4, y: 69.5, w: 44, h: 22 },
            { label: "Home tab", to: "home", x: 0, y: 92, w: 20, h: 6 },
            { label: "Cart tab", to: "cart", x: 60, y: 92, w: 20, h: 6 },
          ],
        },
        {
          id: "product",
          src: "/projects/ag-market/app-product.webp",
          alt: "AG Market product page for a GPS watch at 249 euros, with color, quantity and an add to cart button",
          hotspots: [
            { label: "Back to the shop", to: "shop", x: 1, y: 7.3, w: 11, h: 5.6 },
            { label: "Add to cart", to: "cart", x: 4, y: 89.4, w: 92, h: 7 },
          ],
        },
        {
          id: "cart",
          src: "/projects/ag-market/app-cart.webp",
          alt: "AG Market cart with one GPS watch and two ways to check out: sign in or continue as guest",
          hotspots: [
            { label: "Continue as guest", to: "checkout", x: 4, y: 84.3, w: 92, h: 5.8 },
            { label: "Home tab", to: "home", x: 0, y: 92, w: 20, h: 6 },
            { label: "Shop tab", to: "shop", x: 20, y: 92, w: 20, h: 6 },
          ],
        },
        {
          id: "checkout",
          src: "/projects/ag-market/app-checkout.webp",
          alt: "AG Market guest checkout with contact and address fields and an order total including tax",
          hotspots: [
            { label: "Back to the cart", to: "cart", x: 1, y: 7.3, w: 11, h: 5.6 },
          ],
        },
      ],
    },
  },
  {
    id: "emergency-call",
    name: "Emergency",
    title: "Emergency Call",
    icon: { src: "/projects/emergency-call/icon.png" },
    tagline: "Report an emergency in Kosovo in a few taps",
    summary:
      "For anyone in Kosovo who needs police, an ambulance or firefighters. It finds your position, sends a report to the nearest matching center and shows what happens next. A direct call is always one tap away. In Albanian, English and Serbian.",
    role: "Solo project: app, dashboard and API",
    tech: ["React Native", "Expo", "TypeScript", "Redux Toolkit", "RTK Query", "i18next"],
    links: [
      { label: "App code", href: `${github}/emergency-call-app` },
      { label: "API code", href: `${github}/emergency-call-backend` },
    ],
    previewNote:
      "Real screens from the app with sample reports. Press the red button to send one. Nothing is called or sent.",
    preview: {
      kind: "screens",
      start: "home",
      screens: [
        {
          id: "home",
          src: "/projects/emergency-call/app-home.webp",
          alt: "Emergency home screen with a large red report button and direct call buttons for police, ambulance and firefighters",
          hotspots: [
            { label: "Report emergency", to: "report", x: 22, y: 29, w: 56, h: 28 },
            { label: "Reports tab", to: "reports", x: 33.3, y: 90, w: 33.3, h: 7 },
            { label: "Settings tab", to: "settings", x: 66.7, y: 90, w: 33.3, h: 7 },
          ],
        },
        {
          id: "report",
          src: "/projects/emergency-call/app-report.webp",
          alt: "Report form with the GPS position found, fire selected as the type, and a send button next to a call button",
          hotspots: [
            { label: "Back", to: "home", x: 2, y: 8.5, w: 12, h: 6.5 },
            { label: "Send report", to: "status", x: 4, y: 83.3, w: 92, h: 7.2 },
          ],
        },
        {
          id: "status",
          src: "/projects/emergency-call/app-status.webp",
          alt: "Report status: help is on the way, with a call button, live location sharing and a timeline",
          hotspots: [
            { label: "Back to reports", to: "reports", x: 2, y: 8.5, w: 12, h: 6.5 },
          ],
        },
        {
          id: "reports",
          src: "/projects/emergency-call/app-reports.webp",
          alt: "List of sent reports with their status: in progress, active or resolved",
          hotspots: [
            { label: "Open the fire report", to: "status", x: 5, y: 15, w: 90, h: 10.5 },
            { label: "Home tab", to: "home", x: 0, y: 90, w: 33.3, h: 7 },
            { label: "Settings tab", to: "settings", x: 66.7, y: 90, w: 33.3, h: 7 },
          ],
        },
        {
          id: "settings",
          src: "/projects/emergency-call/app-settings.webp",
          alt: "Settings with emergency contacts, medical ID, dark mode and language",
          hotspots: [
            { label: "Home tab", to: "home", x: 0, y: 90, w: 33.3, h: 7 },
            { label: "Reports tab", to: "reports", x: 33.3, y: 90, w: 33.3, h: 7 },
          ],
        },
      ],
    },
  },
  {
    id: "task-manager",
    name: "Tasks",
    title: "Task Manager",
    icon: { src: "/projects/task-manager/icon.png" },
    tagline: "Task list that works offline",
    summary:
      "Create, search, filter, complete and delete tasks. On a phone everything is saved on the device, and stored data is checked before use so one bad entry can't crash the app.",
    role: "Solo project",
    tech: ["React Native", "Expo Router", "TypeScript", "React Context"],
    links: [{ label: "App code", href: `${github}/task-manager-app` }],
    previewNote:
      "This is the app itself, running live from its web build. Add a task or tick one off. In the browser it starts fresh each time.",
    preview: {
      kind: "live",
      src: "/apps/task-manager",
      background: "#f5f7fb",
    },
  },
  {
    id: "arma-fix",
    name: "Arma-Fix",
    icon: { letters: "AF", background: "#2f5d8a" },
    tagline: "Mobile side of a client platform",
    summary:
      "The mobile app of a full-stack platform I developed and maintained for Arma-Fix AG in Switzerland, sharing one NestJS backend with a web dashboard.",
    role: "Full-Stack & Mobile Engineer, May 2024 to February 2025",
    tech: ["React Native", "Expo", "Next.js", "NestJS", "PostgreSQL"],
    links: [{ label: "Company site", href: "https://arma-fix.ch" }],
    previewNote:
      "Client work, so there is no public build here. The phone shows how the platform fits together.",
    preview: {
      kind: "summary",
      missing: todo("Add screenshots or a recording you may share"),
      topics: [
        {
          title: "Mobile app",
          text: "Developed and maintained with React Native and Expo.",
          tech: ["React Native", "Expo", "TypeScript"],
        },
        {
          title: "Admin dashboard",
          text: "An interactive Next.js dashboard for managing application data and user interactions.",
          tech: ["Next.js", "RTK Query", "Shadcn/ui"],
        },
        {
          title: "API and database",
          text: "REST APIs with NestJS that carry data securely between the apps and PostgreSQL.",
          tech: ["NestJS", "JWT", "RBAC", "PostgreSQL", "Docker"],
        },
      ],
    },
  },
];

export const webApps: WebApp[] = [
  {
    id: "ag-market-admin",
    name: "AG Market Admin",
    summary:
      "Where staff run the shop: products, stock, orders, refunds, users and roles. What each person sees depends on their permissions, and the API checks them again.",
    role: "Solo project",
    tech: ["Next.js", "TypeScript", "TanStack Query", "Zustand", "React Hook Form", "Zod", "Tailwind CSS"],
    links: [{ label: "Dashboard code", href: `${github}/ecommerce-dashboard` }],
    previewNote: "Real pages running against the API with demo data.",
    preview: {
      kind: "pages",
      address: "AG Market Admin",
      pages: [
        {
          label: "Overview",
          src: "/projects/ag-market/web-dashboard.webp",
          alt: "AG Market dashboard overview with revenue, orders and a sales trend",
        },
        {
          label: "Products",
          src: "/projects/ag-market/web-products.webp",
          alt: "AG Market product table with search, filters and stock counts",
        },
        {
          label: "Orders",
          src: "/projects/ag-market/web-orders.webp",
          alt: "AG Market order table with status and payment filters",
        },
        {
          label: "Permissions",
          src: "/projects/ag-market/web-permissions.webp",
          alt: "AG Market roles with the number of permissions each one has",
        },
      ],
    },
  },
  {
    id: "emergency-hub",
    name: "EmergencyHub",
    summary:
      "The screen an emergency center keeps open. New reports ring until somebody acknowledges them. Each one shows the place on a map, the reporter's medical ID and a direct call button.",
    role: "Solo project",
    tech: ["Next.js", "React 19", "TypeScript", "Server-Sent Events", "Tailwind CSS"],
    links: [{ label: "Dashboard code", href: `${github}/emergency-call-dashboard` }],
    previewNote: "Real pages with sample reports.",
    preview: {
      kind: "pages",
      address: "EmergencyHub",
      pages: [
        {
          label: "Overview",
          src: "/projects/emergency-call/web-overview.webp",
          alt: "EmergencyHub overview with open reports, response time and charts",
        },
        {
          label: "Reports",
          src: "/projects/emergency-call/web-reports.webp",
          alt: "EmergencyHub report list with critical open reports at the top",
        },
        {
          label: "One report",
          src: "/projects/emergency-call/web-report.webp",
          alt: "One fire report with address, reporter, medical ID and status controls",
        },
        {
          label: "Map",
          src: "/projects/emergency-call/web-map.webp",
          alt: "Map of Pristina with two open reports",
        },
      ],
    },
  },
  {
    id: "invoice-checkout",
    name: "Invoice Checkout",
    summary:
      "Works out VAT and splits an order into invoices that never pass $500. All sums use whole numbers, so nothing is lost to rounding, and 500 random carts are checked against every rule in the tests.",
    role: "Solo project",
    tech: ["React", "TypeScript", "Vite"],
    links: [
      { label: "Open the site", href: "https://invoice-checkout.vercel.app" },
      { label: "Code", href: `${github}/invoice-checkout` },
    ],
    previewNote: "The live site. Choose “Load PDF scenario” to see a full order split up.",
    preview: { kind: "live", src: "https://invoice-checkout.vercel.app" },
  },
  {
    id: "leave-calculator",
    name: "Leave calculator",
    summary:
      "Calculates annual leave under Kosovo's Labour Law, for employees, in Albanian. Every legal number sits in one file next to the article it comes from. All data stays in the browser.",
    role: "Solo project",
    tech: ["Next.js", "TypeScript", "Vitest"],
    links: [
      { label: "Open the site", href: "https://kosovo-leave-calculator.vercel.app" },
      { label: "Code", href: `${github}/kosovo-leave-calculator` },
    ],
    previewNote: "The live site, in Albanian.",
    preview: { kind: "live", src: "https://kosovo-leave-calculator.vercel.app" },
  },
];

export const caseStudies: CaseStudy[] = [
  {
    id: "emergency-call",
    name: "Emergency Call",
    context: "Personal project, 2026",
    cover: {
      web: "/projects/emergency-call/web-map.webp",
      app: "/projects/emergency-call/app-home.webp",
    },
    appId: "emergency-call",
    problem:
      "Somebody reporting an emergency may have a weak connection, little time and no exact address. The report still has to reach the right center, and the person has to know whether it did.",
    work:
      "I built all three parts: the React Native app for the public, the Next.js dashboard for emergency centers, and the NestJS API that connects them.",
    decisions: [
      {
        title: "“Sent” means the server confirmed it",
        text: "Until then the report stays on the phone, marked as not sent, next to a call button. Before trying again, the app asks the server whether it already has the report.",
      },
      {
        title: "The API picks the center, not the app",
        text: "Each report goes to the closest active center that can handle that type. If there is none, administrators are alerted.",
      },
      {
        title: "Lock screens are not private",
        text: "Push messages never mention the type of emergency. Medical details reach the center only while the report is open.",
      },
    ],
    result: [
      "A report sent from the app appears live in the center's dashboard, and each status change goes back to the phone.",
      todo("Add a hosted demo, or real usage if there is any"),
    ],
    tech: ["React Native", "Expo", "Next.js", "NestJS", "Supabase Postgres", "Server-Sent Events"],
    links: [
      { label: "App", href: `${github}/emergency-call-app` },
      { label: "Dashboard", href: `${github}/emergency-call-dashboard` },
      { label: "API", href: `${github}/emergency-call-backend` },
    ],
  },
  {
    id: "ag-market",
    name: "AG Market",
    context: "Personal project, 2025 to 2026",
    cover: {
      web: "/projects/ag-market/web-dashboard.webp",
      app: "/projects/ag-market/app-home.webp",
    },
    appId: "ag-market",
    problem:
      "Shoppers and staff use the same products, stock and orders, but must never have the same access.",
    work:
      "I built the shopping app, the admin dashboard and the API. Staff can also work from the app, with the same permissions they have on the web.",
    decisions: [
      {
        title: "Two kinds of account, two kinds of token",
        text: "Customers and staff sign in separately, and each token has its own secret. Staff rights come from their role plus individual overrides.",
      },
      {
        title: "A cart before an account",
        text: "Guests can fill a cart and check out. When they sign in, the cart on the phone is merged into the one on the server.",
      },
      {
        title: "Errors that people and code can both read",
        text: "Messages come back in Albanian, English, German or Serbian. Next to each one is a key that never changes, so the apps can react to it.",
      },
    ],
    result: [
      "One API runs both the shop and the back office, with unit and end-to-end tests and a generated OpenAPI contract.",
      todo("Add a hosted demo"),
    ],
    tech: ["React Native", "Expo", "Next.js", "NestJS", "Prisma", "PostgreSQL", "Docker"],
    links: [
      { label: "App", href: `${github}/ecommerce-app` },
      { label: "Dashboard", href: `${github}/ecommerce-dashboard` },
      { label: "API", href: `${github}/ecommerce-backend` },
    ],
  },
  {
    id: "arma-fix",
    name: "Arma-Fix platform",
    context: "Client work, Arma-Fix AG, Switzerland, 2024 to 2025",
    appId: "arma-fix",
    problem:
      "One product had to work as a phone app and as a web dashboard, on top of the same data.",
    work:
      "I developed and maintained the whole stack: the Expo app, the Next.js web app and admin dashboard, and the NestJS backend.",
    decisions: [
      {
        title: "One backend for both apps",
        text: "The mobile app and the dashboard talk to the same NestJS REST APIs, backed by PostgreSQL.",
      },
      {
        title: "Access by role",
        text: "JWT authentication and role-based access control decide what each signed-in person can do.",
      },
      {
        title: "TypeScript from end to end",
        text: "Mobile, web and backend share one language, with Redux Toolkit and RTK Query on the client side.",
      },
    ],
    result: [todo("Add the outcome for Arma-Fix, such as users, time saved or launch date")],
    tech: ["React Native", "Expo", "Next.js", "NestJS", "PostgreSQL", "Docker"],
    links: [{ label: "Company site", href: "https://arma-fix.ch" }],
  },
];

/** The first entry gets the interactive diagram; the others are listed below it. */
export const backends: Backend[] = [
  {
    id: "emergency-call-api",
    name: "Emergency Call API",
    summary:
      "Every request passes the same checks before it touches the database. Choose who is calling and see how far they get.",
    decisions: [
      {
        title: "One live connection per dashboard",
        text: "Centers receive new reports and changes over Server-Sent Events. Updates flow one way, from the API to the dashboard, which reconnects by itself.",
      },
      {
        title: "Refresh tokens work once",
        text: "Access tokens last 7 days and refresh tokens 30. Each refresh replaces the old one.",
      },
      {
        title: "Login limits per person, not per network",
        text: "Attempts are counted by IP and email together, so people on one mobile network don't lock each other out.",
      },
    ],
    tech: ["NestJS", "TypeScript", "Supabase Postgres", "Passport JWT", "Swagger", "Jest"],
    links: [{ label: "API code", href: `${github}/emergency-call-backend` }],
  },
  {
    id: "ag-market-api",
    name: "AG Market API",
    summary:
      "REST API for the shop and the back office, from catalog and checkout to stock, refunds and invoices.",
    decisions: [
      {
        title: "Emails go through the database first",
        text: "They wait in a PostgreSQL outbox and a worker claims them with row locks, so several servers never send the same one.",
      },
      {
        title: "It won't start with unsafe settings",
        text: "In production the API stops if secrets are missing or still have their example values.",
      },
    ],
    tech: ["NestJS", "Prisma", "PostgreSQL", "Argon2", "Stripe", "Docker"],
    links: [{ label: "API code", href: `${github}/ecommerce-backend` }],
  },
  {
    id: "call-center-api",
    name: "Call Center Workspace",
    summary:
      "A small CRM that scores sales leads, sorts them and suggests the next action.",
    decisions: [
      {
        title: "Scoring stays on the server",
        text: "The web app only shows the score. Because recent contact counts, it is worked out again each time a lead is read.",
      },
      {
        title: "Imports that don't create duplicates",
        text: "Up to 1,000 leads come in from a CSV file, and the reply lists the rows that were skipped.",
      },
    ],
    tech: ["NestJS", "Prisma", "PostgreSQL", "Next.js", "Docker"],
    links: [{ label: "Code", href: `${github}/call-center-workspace` }],
  },
];

/** The last month on the experience chart. Move it forward when you edit the site. */
export const chartEnd = "2027-01";

export const jobs: Job[] = [
  {
    company: "UNISOFT L.L.C.",
    role: "Frontend & Mobile Engineer",
    place: "Kosovo",
    start: "2025-04",
    url: "https://unisoft-rks.com",
    points: [
      "Develop web and mobile applications with React and React Native.",
      "Build and release cross-platform apps with Expo on iOS and Android.",
      "Turn UI/UX designs into responsive, accessible interfaces.",
    ],
    tech: ["React", "React Native", "Expo", "TypeScript", "RTK Query", "TanStack Query", "Push Notifications"],
  },
  {
    company: "Ombrella Tech L.L.C.",
    role: "Frontend Engineer",
    place: "Kosovo",
    start: "2024-08",
    end: "2025-04",
    // ombrellatech.com from the CV did not resolve when the site was built.
    points: [
      "Translated complex Figma designs into responsive interfaces.",
      "Used RTK Query for data fetching, caching and synchronization.",
      "Organized components with atomic design across entire applications.",
    ],
    tech: ["React", "Next.js", "TypeScript", "Redux Toolkit", "Radix UI", "Chakra UI"],
  },
  {
    company: "Arma-Fix AG",
    role: "Full-Stack & Mobile Engineer",
    place: "Switzerland",
    start: "2024-05",
    end: "2025-02",
    url: "https://arma-fix.ch",
    points: [
      "Developed and maintained a platform with an Expo app, a Next.js web app and a NestJS backend.",
      "Created an admin dashboard to manage application data and user interactions.",
      "Built REST APIs for secure communication with the PostgreSQL database.",
    ],
    tech: ["React Native", "Next.js", "NestJS", "PostgreSQL", "JWT", "RBAC", "Docker"],
  },
  {
    company: "Rockapps L.L.C.",
    role: "Frontend & Mobile Engineer",
    place: "Kosovo",
    start: "2022-11",
    end: "2024-05",
    url: "https://rockapps.net",
    points: [
      "Built responsive web applications with React and Vue.",
      "Designed interfaces with Tailwind CSS.",
      "Developed cross-platform apps with React Native and native device features.",
    ],
    tech: ["React", "React Native", "Vue.js", "Next.js", "Tailwind CSS", "Material UI"],
  },
  {
    company: "Distance Academia",
    role: "Frontend Developer",
    place: "Kosovo",
    start: "2021-02",
    end: "2022-11",
    // distanceacademia.com from the CV did not resolve when the site was built.
    points: [
      "Moved class-based React components to functional components with Hooks.",
      "Improved performance and responsiveness through code optimization.",
    ],
    tech: ["React", "Next.js", "Redux", "JavaScript", "Bootstrap"],
  },
];

export const skills: { area: string; items: string[] }[] = [
  {
    area: "Frontend",
    items: ["TypeScript", "JavaScript", "React", "Next.js", "Vue.js", "Redux Toolkit", "RTK Query", "TanStack Query"],
  },
  {
    area: "Backend",
    items: ["Node.js", "NestJS", "Express.js", "REST APIs", "JWT authentication"],
  },
  {
    area: "Mobile",
    items: ["React Native", "Expo", "iOS deployment", "Android deployment", "Native device APIs", "Push notifications"],
  },
  { area: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB"] },
  {
    area: "Architecture",
    items: ["Component-driven architecture", "Atomic design", "Role-based access control"],
  },
  {
    area: "Styling",
    items: ["Tailwind CSS", "Shadcn/ui", "Radix UI", "Material UI", "Chakra UI", "Bootstrap", "styled-components"],
  },
  {
    area: "Tooling",
    items: ["Git", "GitHub", "Docker", "Vercel", "Webpack", "Babel", "npm", "pnpm", "Yarn", "Jira"],
  },
  {
    area: "AI-assisted development",
    items: ["Claude Code", "Codex", "GitHub Copilot", "v0", "Gemini"],
  },
];

export const about = {
  text: [
    "I started in 2021 as a frontend developer at Distance Academia. Mobile came next, at Rockapps, and then the backend: at Arma-Fix I worked on the app, the dashboard and the API of the same platform.",
    "I focus on clean architecture, performance and code that stays easy to maintain. I use AI tools to work faster, improve code quality and debug.",
  ],
  education: [
    {
      title: "Master in Computer Science and Technology of Communication",
      school: "University of Prizren “Ukshin Hoti”",
      years: "2022 to 2025",
    },
    {
      title: "Bachelor in Computer Science, Technology of Information and Telecommunication",
      school: "University of Prizren “Ukshin Hoti”",
      years: "2018 to 2021",
    },
  ],
  languages: [
    { name: "Albanian", level: "Native" },
    { name: "English", level: "Proficient" },
    { name: "German", level: "Intermediate" },
    { name: "Turkish", level: "Basic" },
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

export const nav: Link[] = [
  { label: "Work", href: "#work" },
  { label: "Web", href: "#web" },
  { label: "Backend", href: "#backend" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];
