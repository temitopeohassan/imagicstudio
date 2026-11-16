# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

iMagic Studio marketing/blog site — a React 18 single-page app built with **Vite** (migrated from Create React App). JavaScript + JSX, no TypeScript. Currently a **blog-only app**: the older marketing pages (Home/About/Services/Contact/Quote/socials) were removed.

## Commands

- `npm run dev` (alias `npm start`) — Vite dev server on **http://localhost:3000**
- `npm run build` — production build to `dist/`
- `npm run preview` — serve the built `dist/` locally
- No test runner and no lint script are configured. `npm run build` is the main correctness check.

## Gotchas

- **JSX lives in `.js` files.** Carried over from CRA. Vite/esbuild only treats `.jsx`/`.tsx` as JSX by default, so `vite.config.js` configures esbuild to load `src/**/*.js` as JSX (`esbuild.loader` + `optimizeDeps.esbuildOptions.loader`). Don't remove that config or `.js` components will fail to build. New files may use `.js` or `.jsx`.
- **`index.html` is at the project root**, not in `public/` (Vite convention). It loads the app via `<script type="module" src="/src/main.jsx">`. `src/main.jsx` is the entry point.
- **Env vars use the `VITE_` prefix** and are read via `import.meta.env.VITE_*` (not `process.env.REACT_APP_*`). Paystack/EmailJS were removed with the marketing pages; re-add keys with this convention. `.env*` files are gitignored — never commit or hardcode keys.

## Architecture

- Routing: `react-router-dom` v6 in `src/App.js`. Routes: `/` and `/blog` (listing), `/blog/:slug`, and `/admin`, `/admin/new`, `/admin/edit/:id`. **Admin is intentionally unlinked from the nav** — reach it by URL.
- **Blog data is client-side only**, stored in `localStorage` (key `imagic_blog_posts`) via `src/utils/blogStore.js`, which seeds sample posts on first load. There is no backend/database; the admin dashboard/editor mutate that store, so posts are per-browser.
- Styling: a single custom stylesheet `src/assets/css/theme.css` (no Bootstrap/Sass). Icons via `react-icons`.

## Workflow

- Commit directly to `master` (solo/small-project flow); no PR required. Remote is GitHub (`gh` CLI available).
