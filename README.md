# Ardit Vezaj, portfolio

The personal site of Ardit Vezaj, a full-stack engineer working with React Native, Next.js and NestJS. The mobile apps run inside a working phone, the web projects open in a browser window, and the backend section walks through a real API route.

**[arditvezaj.vercel.app](https://arditvezaj.vercel.app)** in English, [Albanian](https://arditvezaj.vercel.app/sq) and [German](https://arditvezaj.vercel.app/de)

![Next.js 16](https://img.shields.io/badge/Next.js%2016-000000?style=flat-square&logo=nextdotjs&logoColor=white) ![React 19](https://img.shields.io/badge/React%2019-20232A?style=flat-square&logo=react&logoColor=61DAFB) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white) ![Tailwind CSS 4](https://img.shields.io/badge/Tailwind%20CSS%204-0B1120?style=flat-square&logo=tailwindcss&logoColor=38BDF8) ![ESLint](https://img.shields.io/badge/ESLint-4B32C3?style=flat-square&logo=eslint&logoColor=white) ![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshot-dark.webp">
  <img src="docs/screenshot-light.webp" alt="Home page: a short introduction on the left and an interactive iPhone with app icons on the right">
</picture>

## What's inside

- **A phone you can use.** Seven apps run in it as real web builds on sample data. Scroll, tap, order, book or play. Arma-Fix, which belongs to a client, is shown with screens you can tap through.
- **A browser window** with five dashboards, two company websites, two live tools and a launch browser.
- **A walkthrough of an API route,** from the request to the answer.
- **Three languages,** each a page of its own, with one place for all texts.
- **Dark first.** A button switches to light, and the phone's settings can follow the device.
- **Made for everyone.** It works by keyboard, touch and mouse, from 320 pixels wide, and respects reduced motion.

## Projects shown

![React Native](https://img.shields.io/badge/React%20Native-20232A?style=flat-square&logo=react&logoColor=61DAFB) ![Expo](https://img.shields.io/badge/Expo-1B1F23?style=flat-square&logo=expo&logoColor=white) ![Redux Toolkit](https://img.shields.io/badge/Redux%20Toolkit-764ABC?style=flat-square&logo=redux&logoColor=white) ![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=flat-square&logo=nestjs&logoColor=white) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white) ![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=flat-square&logo=prisma&logoColor=white) ![TypeORM](https://img.shields.io/badge/TypeORM-C73A1D?style=flat-square&logo=typeorm&logoColor=white) ![Docker](https://img.shields.io/badge/Docker-1D63ED?style=flat-square&logo=docker&logoColor=white) ![Stripe](https://img.shields.io/badge/Stripe-635BFF?style=flat-square&logo=stripe&logoColor=white)

| Project | What it is | Parts | Code |
| --- | --- | --- | --- |
| Arma-Fix | Construction sites, staff and site reports for a Swiss company (client work) | App, dashboard, API | Private |
| Car Rental | Booking platform for rental companies and their customers | App, dashboard, API | Private |
| AG Market | Online shop with a staff mode, stock and refunds. [Open the site](https://ag-market.vercel.app) | App, dashboard, API | [App](https://github.com/arditvezaj/ecommerce-app), [dashboard](https://github.com/arditvezaj/ecommerce-dashboard), [API](https://github.com/arditvezaj/ecommerce-backend) |
| Emergency Call | Emergency reports with live alerts for the centers. [Open the demo](https://emergency-call-dashboard.vercel.app) | App, dashboard, API | [App](https://github.com/arditvezaj/emergency-call-app), [dashboard](https://github.com/arditvezaj/emergency-call-dashboard), [API](https://github.com/arditvezaj/emergency-call-backend) |
| QuickBite | Restaurant orders, from the table to the kitchen | App, dashboard, API | [Dashboard](https://github.com/arditvezaj/food-ordering-dashboard) |
| Pawsition | Logic puzzle with a new level every day | Game | [Game](https://github.com/arditvezaj/pawsition) |
| Tasks | Task manager that works offline | App | [App](https://github.com/arditvezaj/task-manager-app) |
| Movie Discovery | Films by category, with search and saved details | App | [App](https://github.com/arditvezaj/movie-discovery-app) |
| N.N.SH. DITI | Company website with a 3D house that builds itself. [Open the site](https://www.nnsh-diti.com) | Website | Private |
| Novel Innenausbau | Website of a Swiss interior builder. [Open the site](https://www.novel-ag.ch) | Website | Private |
| Invoice Checkout | VAT and invoice splitting without rounding errors. [Open it](https://invoice-checkout.vercel.app) | Web tool | [Code](https://github.com/arditvezaj/invoice-checkout) |
| Leave calculator | Annual leave under Kosovo's Labour Law. [Open it](https://kosovo-leave-calculator.vercel.app) | Web tool | [Code](https://github.com/arditvezaj/kosovo-leave-calculator) |
| SpaceX Explorer | 205 launches to search, filter and save. [Open the site](https://spacexx-explorer.vercel.app) | Website | [Code](https://github.com/arditvezaj/spacex-explorer) |

## How it's built

- Next.js 16 with the App Router and static output, React 19 with the React Compiler, TypeScript and Tailwind CSS 4
- Mona Sans through `next/font`, icons from Lucide
- No animation or UI library: the phone uses the Web Animations API, and the small-screen views use native `<dialog>` and `popover`

## Run it

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Serves the production build |
| `npm run check` | Lint, type check and production build |

## Edit the content

All text, links and projects are in [`src/content/site.ts`](src/content/site.ts), and the labels of buttons and headings in [`src/content/ui.ts`](src/content/ui.ts). The types in [`src/content/types.ts`](src/content/types.ts) explain each field, and the type check tells you when something is missing.

**Languages.** `l("English", "Shqip", "Deutsch")` holds one text in all three languages, so a change and its translations stay together. A plain string is the same everywhere. To add a language, add it in [`src/i18n/locales.ts`](src/i18n/locales.ts) and to `l`, then copy the folder `src/app/de`; the type check lists what is still untranslated. The CV itself is in English only.

**Placeholders.** Nothing is missing at the moment. To mark something for later, import `todo` from `./types` and write `todo("...")`: it shows as a dashed box on the site. To list what is left:

```bash
grep -n 'todo(' src/content/site.ts
```

**CV.** Replace `public/cv/ArditVezaj_CV.pdf`. This repository is public, so use a version without a home address. The phone number is fine, since the contact section shows it too.

**Experience chart.** When time passes, move `chartEnd` in `site.ts` forward.

### Add an app to the phone

Add an entry to `mobileApps` with a PNG icon (or initials) and one of these previews:

| `kind` | Use it when | What to provide |
| --- | --- | --- |
| `live` | The app has a web build that runs without a private server | A URL or a folder in `public/apps` |
| `screens` | The running app can't be published | Screenshots and tap areas, in points of a 393 point wide screen. A tall picture scrolls; `top` and `bottom` are the parts that stay in place |
| `recording` | Only a video exists | A video file and a poster |
| `summary` | Nothing can be shown | A few short topics |

### The embedded apps

These folders in `public/apps` are Expo web exports, each built with `experiments.baseUrl` set to its address. [`next.config.ts`](next.config.ts) sends their inner routes to the right index page.

| Folder | Source | Changes for the portfolio |
| --- | --- | --- |
| `task-manager` | [task-manager-app](https://github.com/arditvezaj/task-manager-app) | None |
| `movie-discovery` | [movie-discovery-app](https://github.com/arditvezaj/movie-discovery-app) | Invented films instead of TMDB, so no key is needed |
| `ag-market` | [ecommerce-app](https://github.com/arditvezaj/ecommerce-app) | Always light, sample shop with drawn product pictures, signed in as a sample customer, language from `?lang=`, no staff mode |
| `emergency-call` | [emergency-call-app](https://github.com/arditvezaj/emergency-call-app) | Always light, sample reports, a fixed position instead of the visitor's, call and text links switched off, language from `?lang=` |
| `quickbite` | Private | Always light, sample restaurant, signed in as a demo guest |
| `pawsition` | [pawsition](https://github.com/arditvezaj/pawsition) | Always light |
| `car-rental` | Private | Always light, runs on its built-in sample data, signed in as a demo customer, language from `?lang=` |

**Sample data.** These apps normally talk to a server. In the portfolio version a small stand-in replaces `fetch` for the address of that server and answers in the browser, with the same rules for prices and status changes. Nothing leaves the page, and everything starts fresh after a reload.

**Scrolling.** Every embedded app loads [`phone-scroll.js`](public/apps/phone-scroll.js), which lets a mouse drag the screen like a finger. Add it to the `<head>` of a new export:

```html
<script src="/apps/phone-scroll.js" defer></script>
```

Exports put fonts in `assets/node_modules`, which Git ignores. Rename that folder to `assets/vendor` and replace the path in the exported files.

## Structure

```text
src/
  content/      All text and project data
  i18n/         The list of languages
  app/          One folder per language, 404 page, sitemap
  site/         The page, its metadata and link preview image, shared by all languages
  components/
    phone/      The phone, its home screen and app previews
    web/        Browser window
    api/        API walkthrough
  lib/          Theme, dates, landscape paths
public/
  apps/         Embedded web builds
  projects/     Screenshots and icons
  cv/           CV for the download button
```

The screenshots show sample data, not real customers or reports. The companies, sites and people on the Arma-Fix screens are invented. Those screens come in English and German, in `public/projects/arma-fix/en` and `de`, and `src/content/arma-fix.ts` says where a tap leads.

## Deploy to Vercel

The site is on Vercel, which publishes every change on `main` by itself.

To deploy your own copy, import the repository at [vercel.com/new](https://vercel.com/new) with the default settings. Link previews and the sitemap use the Vercel address automatically.

To move to your own domain:

1. Add the domain in Vercel, set `NEXT_PUBLIC_SITE_URL` (for example `https://example.com`) and deploy again.
2. Add the new address to the list in `next.config.ts` of the `nnsh-diti` repository. That site only allows known addresses to embed it, so its tab stays empty otherwise.

## Licences and credits

The food photos in the QuickBite demo are from [Unsplash](https://unsplash.com), under the Unsplash License.

The car photos in the Car Rental demo are from Wikimedia Commons under CC BY-SA 4.0: see [credits.txt](public/apps/car-rental/credits.txt).

Mona Sans is by GitHub, under the SIL Open Font License 1.1. `src/assets/mona-sans-bold.ttf` is a reduced copy used only to draw the link preview image.
