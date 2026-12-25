# Satria Barintama Suryaputra — Portfolio

Single-page portfolio built with React, Vite, TypeScript, Tailwind CSS, and Framer Motion. No backend.

## Section order

Hero → Background (Experience & Credentials) → Selected Projects (including Superstore Executive BI Dashboard) → Skills → Contact.

The Superstore Tableau Public dashboard mounts interactively on load (no launch button required), using `/assets/superstore-dashboard.png` as a loading and fallback backdrop.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the build locally
```

> **Windows PowerShell note:** if execution policy blocks `npm`, use `npm.cmd` (for example `npm.cmd install` and `npm.cmd run dev`).

## Deploy for free on Vercel (via GitHub)

1. Push this folder to a GitHub repository. `assets_raw/`, `node_modules/`, and `dist/` are git-ignored; `public/assets/` is tracked.
2. On vercel.com choose **Add New → Project** and import the repository.
3. Framework preset: **Vite**. Build command `npm run build`, output directory `dist`. Deploy.

GitHub Pages: set `base: '/<repo-name>/'` in `vite.config.ts`, run `npm run build`, and publish `dist/`.

## Replace the photo or CV

- **Photo:** replace `public/assets/profile.png`. If the new file has a different extension, update `assets.profile` in `src/data/content.ts`.
- **CV:** replace `public/assets/CV_Satria_Barintama_Suryaputra.pdf` with a PDF of the same name. All "Download CV" buttons point to it.
- **Dashboard preview:** `public/assets/superstore-dashboard.png`.

Verified links, project text, and Tableau embed settings live in `src/data/content.ts`.
