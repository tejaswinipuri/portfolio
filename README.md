# Tejaswini Puri — Portfolio

Static site: plain HTML, CSS and JavaScript. No build step.

## Run locally
    python3 -m http.server 8000
Open http://localhost:8000

## Files
- `index.html` — all pages (Home, Work, About, case studies), switched by the URL hash
- `about.html`, `spatialair.html` — standalone versions of those two pages (not linked from the home page)
- `styles.css` — design tokens, layout, components
- `main.js` — menu, scroll effects, gallery
- `assets/`, `fonts/` — images and fonts

## Deploy on Vercel
Add New > Project > import this repo. Framework preset: **Other**. Build command and output directory: leave empty.

## To do
- [ ] After the first deploy, make `og:image` a full URL (`https://<site>.vercel.app/assets/social-preview.jpg`)
