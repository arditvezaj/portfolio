# Ardit Vezaj, portfolio

Portfolio of a full-stack engineer working with React Native, Next.js and NestJS. The apps run inside a working phone, the web projects open in a browser window, and the backend section walks through a real API route.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshot-dark.webp">
  <img src="docs/screenshot-light.webp" alt="Home page: a short introduction on the left and an interactive iPhone with app icons on the right">
</picture>

## Tech

- Next.js 16 (App Router, static output) and React 19
- TypeScript
- Tailwind CSS 4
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

All text, links and projects are in [`src/content/site.ts`](src/content/site.ts). The types in [`src/content/types.ts`](src/content/types.ts) explain each field, and the type check tells you when something is missing.

**Placeholders.** `todo("...")` marks something that still has to be filled in and shows as a dashed box on the site. Replace the call with a normal string. To list what is left:

```bash
grep -n 'todo("' src/content/site.ts
```

**CV.** Replace `public/cv/Ardit-Vezaj-CV.pdf`. This repository is public, so use a version without a phone number or home address.

**Experience chart.** When time passes, move `chartEnd` in `site.ts` forward.

### Add an app to the phone

Add an entry to `mobileApps` with a PNG icon (or initials) and one of these previews:

| `kind` | Use it when | What to provide |
| --- | --- | --- |
| `live` | The app has a web build that runs without a private server | A URL or a folder in `public/apps` |
| `screens` | The app needs a server that is not public | Screenshots and tap areas, in percent of the image |
| `recording` | Only a video exists | A video file and a poster |
| `summary` | Nothing can be shown | A few short topics |

### The embedded Task Manager

`public/apps/task-manager` is the Expo web export of [task-manager-app](https://github.com/arditvezaj/task-manager-app), built with `experiments.baseUrl` set to `/apps/task-manager`. Its routes are rewritten in [`next.config.ts`](next.config.ts).

## Structure

```text
src/
  content/      All text and project data
  app/          Page, metadata, link preview image, sitemap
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

The screenshots show sample data, not real customers or reports.

## Deploy to Vercel

1. Import this repository at [vercel.com/new](https://vercel.com/new). The default settings work.
2. Deploy. Link previews and the sitemap use the Vercel address automatically.
3. With your own domain, set `NEXT_PUBLIC_SITE_URL` (for example `https://example.com`) and deploy again.

## Licences

Mona Sans is by GitHub, under the SIL Open Font License 1.1. `src/assets/mona-sans-bold.ttf` is a reduced copy used only to draw the link preview image.
