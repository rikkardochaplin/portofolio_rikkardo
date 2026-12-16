# Rikkardo L. Tobing — Freelance Full-Stack Web & Systems Engineer

> **Beyond Code. Across Technology.**  
> Live portfolio: [https://www.rikkardotobing.my.id/](https://www.rikkardotobing.my.id/)

---

## Overview

Personal engineering portfolio of **Rikkardo L. Tobing**, a **Remote Freelance Full-Stack Web & Systems Engineer** based in **Jakarta, Indonesia (UTC+7)**, focusing on:
- **Full-Stack SaaS & Web Apps** (Next.js 15/16, React, TypeScript, Supabase PostgreSQL RLS, Firebase)
- **Enterprise WordPress & Technical SEO** (WordPress Multisite, PHP 8.x, Core Web Vitals, Cloudflare CDN)
- **Workflow Automation & Internal Tools** (ExcelJS, jsPDF, Recharts, QR Check-In, REST APIs)
- **Applied AI & Systems Operations** (Python, FastAPI, Gemini/OpenAI, Microsoft Azure, Mimecast, Docker)

---

## Pages & Architecture

- [`index.html`](index.html) — Focused 5-section freelance landing page (`Hero`, `Services & Capabilities`, `Selected Work (6)`, `Experience & Credentials`, `Contact`).
- [`stories.html`](stories.html) — Dedicated Photography & Visual Stories gallery with category filters and fullscreen lightbox.
- [`project.html`](project.html) — Case study reader (`?id=<slug>`) covering all 23 projects.
- [`article.html`](article.html) — Visual Story reader (`?id=<slug>`) for all 9 Jakarta photo essays.
- [`drivefolio.html`](drivefolio.html) — Searchable, filterable archive of all 23 projects.
- [`js/data.js`](js/data.js) — Centralized data store for all 23 projects, 9 visual stories, experience, education, and certifications.
- [`js/main.js`](js/main.js) — Navigation drawer, reveal animations, story filters, photography lightbox, and contact form handler.
- [`css/style.css`](css/style.css), [`css/ledger.css`](css/ledger.css), and [`css/afterimage.css`](css/afterimage.css) — Shared behavior styles, base editorial layouts, and the Afterimage art direction.

---

## Local Development

Start a local static server:
```bash
python -m http.server 8080
```
Open `http://localhost:8080`.

Deployment notes: [`docs/DEPLOYMENT_GUIDE.md`](docs/DEPLOYMENT_GUIDE.md).
