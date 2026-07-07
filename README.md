# AWWAL — Investor Prototype

A click-through UX prototype for AWWAL (الأول — "The First"), a premium regional streaming platform. Pure front-end, no backend — built to demo product vision and UI polish to investors.

## Run locally

```bash
npm install
npm start
```

Then open the printed local URL (usually `http://localhost:5173`).

## What's here

- **Home** — cinematic hero banner with autoplay-style gradient loop, plus horizontally-scrolling rows: Continue Watching (with resume progress bars), AWWAL Originals, Latest Releases, Trending Now, and Documentaries.
- **Title Detail** — modal with synopsis, cast, genre/language metadata, Play / Add to List / Share actions, and a season/episode picker for series.
- **Player** — full-screen mock player with working play/pause, click-to-seek scrub bar, volume slider, and fullscreen toggle.
- **Plans** — three subscription tiers (Essential / Premium / Elite) with feature checklists and a highlighted "Most Popular" plan.
- **RTL toggle** — switches the UI chrome (nav, buttons, section headers) into Arabic + right-to-left layout to demonstrate regional readiness. Content stays in the original language, per prototype scope.

All content is hardcoded in [src/data/titles.json](src/data/titles.json). Poster art is CSS gradients — no licensed imagery. Watchlist selections persist to `localStorage`.

## Deploy

Push to a GitHub repo and import it in Vercel (framework preset: Vite) — no configuration needed. Or run:

```bash
npm run build
npx vercel deploy --prebuilt
```

## Stack

React 18 + Vite. Plain CSS (see `src/index.css`) using CSS custom properties for the brand palette (midnight `#0a0e27`, teal `#00d9ff`, gold `#ffd700`). No backend, auth, or payment integration — this is UI/UX only, structured so real APIs can be dropped in behind the existing components later.
