# Rikkardo L. Tobing — Portfolio Monograph

Full-Stack Web & Systems Engineer portfolio built with **Next.js (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion** — designed with an abstract artist monograph aesthetic (raw linen canvas, mineral pigments, interactive generative `<canvas>` studies, and an obsidian photography darkroom).

## Routes

- `/` — Main Exhibition Monograph (Hero + Interactive Generative Canvas, Practice & Tech Index, Selected Works, Darkroom Preview, Curriculum & Credentials, Commission & Correspondence Desk)
- `/works` — Complete Catalogue of 23 Works (category filters, live search, Gallery Plates & Archival Index toggle)
- `/works/[id]` — Static Case Study Monographs for all 23 works
- `/photography` — The Darkroom: 9 Jakarta Visual Stories with keyboard-accessible lightbox
- `/photography/[id]` — Photographic Plate & Visual Essay pages

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Vercel Deployment

```bash
npm run build
npm run start
```

Push to your connected GitHub branch or deploy directly with `vercel --prod`. Legacy `.html` routes (`index.html`, `drivefolio.html`, `stories.html`, `project.html`, `article.html`) automatically redirect to their App Router equivalents.
