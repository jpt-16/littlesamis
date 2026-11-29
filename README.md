# Little Sami's website

Static site (no framework, no tracking, no third-party requests).

- `src/menu-data.mjs` — the whole menu. Edit prices/items here.
- `build.mjs` — generates all `.html` pages, `sitemap.xml`, `robots.txt`, `llms.txt`, `favicon.svg`.
- `css/site.css`, `js/site.js` — styles and behaviour (accessibility panel, open-now status, menu search, contact form).

After changing the menu or page copy: `node build.mjs`

Preview: `python3 -m http.server 8000` then open http://localhost:8000
Deploy: upload the repo root to any static host (Vercel, Netlify, GitHub Pages…).

## Things the owner should confirm
- Subs price columns are labelled Small / Large and soups Cup / Bowl / Quart (the printed menu photo did not show column headings).
- Facebook link (`facebook.com/littlesamiskitchen`) is built from the handle on the old site.
- Privacy policy is a plain-language draft; have it reviewed before relying on it.
- Catering page says "coming soon", as on the old site.
