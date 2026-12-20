# Cycling Batteries Website

Marketing website for **Cycling Batteries Corporation** — "The Emobility Revolution". Built with Next.js (App Router), TypeScript, and Framer Motion.

**Live demo:** https://cycle-ui.vercel.app

![Hero image](public/img/hero-bear.jpg)

## About

This site presents Cycling Batteries' fast-charging e-bike battery products — FaZtBatts, the COMBO battery-and-charger, and SolaRose off-grid solar charging — under the banner *"Cool Earth Fast."* All copy lives in one place (`lib/config.ts`) so text, stats, and product details can change without touching components.

## Features

- Animated landing sections: hero, marquee, mission, stats, product "revolutions", how it works, audiences, gallery, videos, team, and FAQ
- Scroll progress bar, cursor glow, and reveal-on-scroll animations (Framer Motion)
- Optional launch countdown, driven by an environment variable
- Email signup API (`POST /api/subscribe`) with validation and de-duplication
- Fully typed with TypeScript; responsive layout

## Tech stack

| Layer    | Technology                       |
| -------- | -------------------------------- |
| Framework| Next.js 16 (App Router)          |
| UI       | React 19                         |
| Language | TypeScript 7                     |
| Animation| Framer Motion 15                 |

## Getting started

Prerequisites: Node.js 20.9 or newer and npm.

```bash
git clone https://github.com/jooydebnath/cycle-ui.git
cd cycle-ui
npm install
npm run dev        # http://localhost:3000
```

Production:

```bash
npm run build
npm start
```

## Environment variables

Copy `.env.example` to `.env.local` and fill in values as needed:

| Variable                   | Required | Description                                            |
| -------------------------- | -------- | ------------------------------------------------------ |
| `NEXT_PUBLIC_LAUNCH_DATE`  | No       | ISO date (e.g. `2027-03-01T00:00:00Z`) — shows the launch countdown when set |

## Project structure

```
app/
  layout.tsx          Root layout
  page.tsx            Page composition
  globals.css         Global styles
  api/subscribe/      Email signup API route
components/           Page sections (Hero, Mission, Stats, Revolutions, Faq, Signup, ...)
lib/
  config.ts           All site copy, stats, and product content
public/img/           Images used by the site
legacy-static/        Earlier plain HTML/CSS/JS version of the site
```

## Email signup API

`POST /api/subscribe` accepts JSON `{ "name": "...", "email": "..." }`, validates both fields, ignores duplicate emails, and appends new subscribers to `data/subscribers.json` (created automatically; gitignored). Note this requires a writable server filesystem.

## Deployment

The site is deployed on Vercel. For other hosts, run `npm run build` and serve the output with `npm start`.

## License

Private project (`"private": true` in `package.json`) — all rights reserved.
