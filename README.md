# AI Real Estate Operating System — by Ayesha Qaisar

**Live demo:** https://aychstx.github.io/ai-real-estate-os/
**GitHub:** https://github.com/Aychstx/ai-real-estate-os
**Website:** https://ayeshaqaisar.aychstx.workers.dev
**Contact:** aychstx@gmail.com

One complete operating system for property agencies — properties, leads, site visits, deals, agents, analytics and WhatsApp in a single fast, installable dashboard. Built by **Ayesha Qaisar, Professional Web Developer, Researcher and Mentor**, with a proper multi-file architecture in the latest stack — not a single HTML file.

## Who it is for

Real estate agencies, property dealers and housing-society sales teams still running on registers, screenshots and scattered WhatsApp chats. Every listing, buyer, visit and deal lives in one place, on phone or desktop.

## Features

- **Overview** — hot leads ranked by AI-style score (stage + budget + urgency), upcoming site visits, featured available properties, one-tap WhatsApp follow-up
- **Properties** — houses, flats, plots and commercial listings with city, area, size, beds, price, status (Available / Reserved / Sold / Rented), featured toggle, search and type filters, add/delete, WhatsApp enquiry
- **Leads** — six-stage pipeline (New Lead → Contacted → Visit Scheduled → Negotiation → Closed Won / Lost), budget, preferred area, source, assigned agent, AI score, WhatsApp follow-up
- **Visits** — site-visit scheduling with **double-booking prevention** (same agent, date and time is blocked), WhatsApp reminders, complete/cancel
- **Deals** — offer → token paid → agreement → registry → completed pipeline, token tracking, automatic commission calculation, open deal value, expected and earned commission
- **Agents** — territory, listings, leads, commission earned, sales target progress bars, active/off-duty toggle
- **Analytics** — inventory value by property type, lead pipeline budget by stage, leads by source, commission by agent, printable agency report
- **WhatsApp centre** — personalised templates (new listing alert, visit reminder, price update, deal congratulations, thank you) with preview, one-tap send and message log
- **PWA-ready** — installable on phones like an app, standalone display, offline shell via service worker
- localStorage persistence, fully responsive, brand navy/cream/peach UI

Sample data is clearly labelled for demonstration. This demo does not claim a live WhatsApp API or a live property database.

## Technology

React 19 · TypeScript · Vite · Tailwind CSS 4 · PWA (manifest + service worker)

```
src/
  components/  Header, StatsBar, Overview, Properties, Leads,
               Visits, Deals, Agents, Analytics, WhatsApp panels
  hooks/       useLocalStorage
  lib/         types.ts, data.ts, realestate.ts
  App.tsx      main.tsx  index.css
public/        manifest.webmanifest, sw.js, icon.svg
```

## Run locally

```bash
npm install
npm run dev
npm run build   # production build into dist/
```

## Custom version for your agency

The custom full-stack version adds agent and admin logins with roles, a cloud database, a public property portal with photos and maps, online token payments, WhatsApp Business API automation, and reports. Credible pricing: smaller agency setup **PKR 40,000–80,000**; full business system **PKR 80,000–150,000+**. No sale is guaranteed — the demo above shows exactly what you get.

Order yours: **aychstx@gmail.com**

## Rights

Copyright © 2026 Ayesha Qaisar. All Rights Reserved. No use, copy, reproduction, modification, distribution, publishing, sale, sublicensing or commercial use without prior written permission from Ayesha Qaisar and clear credit to the author. Viewing the live demo or this repository for evaluation purposes only is permitted.
