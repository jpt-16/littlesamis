# Little Sami's website

Static site (no framework, no tracking, no third-party requests).

- `src/menu-data.mjs` — the whole menu. Edit prices/items here.
- `build.mjs` — generates all `.html` pages, `sitemap.xml`, `robots.txt`, `llms.txt`, `favicon.svg`.
- `css/site.css`, `js/site.js` — styles and behaviour (accessibility panel, open-now status, menu search, contact form).

After changing the menu or page copy: `node build.mjs`

Preview: `npx serve .` (serves clean URLs like /menu; a plain `python3 -m http.server` will not)
Deploy: upload the repo root to any static host (Vercel, Netlify, GitHub Pages…).

## Adding food photos
There are no food photos yet. To add them, put the files in `assets/food/` and add a `photos` list to a category in `src/menu-data.mjs`:

    photos: [{ src: 'assets/food/smokey.jpg', alt: 'The Smokey burger with pulled pork', caption: 'The Smokey', w: 1200, h: 900 }]

then run `node build.mjs`. For the home page, add the same kind of entries to `homePhotos` (three shots of the Smokey, the mac & cheese and a pizza) and they appear between the hero and the hours. To replace the storefront photo, overwrite `assets/storefront.jpg` (a sunny or evening shot with the sign lit). One or two big photos per category (Burgers, Mac & cheese, Pizza) works best. Shoot next to a window, real food on a real plate.

## Things the owner should confirm
- Subs price columns are labelled Small / Large and soups Cup / Bowl / Quart (the printed menu photo did not show column headings).
- Facebook link (`facebook.com/littlesamiskitchen`) is built from the handle on the old site.
- Privacy policy is a plain-language draft; have it reviewed before relying on it.
- Add something in the owner's own words (where the name came from, how long on West Chestnut Street) to the home page; nothing is invented here.
- Catering page says "coming soon", as on the old site.
