// Generates the static site (HTML, sitemap, robots, llms.txt) from src/menu-data.mjs.
// Usage: node build.mjs
import { writeFileSync } from 'node:fs';
import { categories, menuNotices, homePhotos } from './src/menu-data.mjs';

const SITE = {
  name: "Little Sami's",
  url: 'https://littlesamis.com',
  phone1: '(508) 436-4766',
  phone2: '(508) 436-4767',
  tel1: '+15084364766',
  tel2: '+15084364767',
  email: 'littlesamis@outlook.com',
  street: '1145 West Chestnut Street',
  city: 'Brockton',
  state: 'MA',
  zip: '02301',
  facebook: 'https://www.facebook.com/littlesamiskitchen',
  updated: '2026-11-29',
};
const MAPS = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${SITE.street}, ${SITE.city}, ${SITE.state} ${SITE.zip}`);

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const abs = (p) => (/^(\/|https?:)/.test(p) ? p : '/' + p);
const money = (n) => '$' + n.toFixed(2);
const json = (o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`;

/* ---------- shared layout ---------- */
const cardLogos = `<ul class="cards"><li><img src="/assets/cards/amex.svg" width="60" height="38" alt="American Express"></li><li><img src="/assets/cards/mastercard.svg" width="60" height="38" alt="Mastercard"></li><li><img src="/assets/cards/visa.svg" width="60" height="38" alt="Visa"></li></ul>`;

const MAP_EMBED = 'https://www.google.com/maps?q=' + encodeURIComponent(`${SITE.name}, ${SITE.street}, ${SITE.city}, ${SITE.state} ${SITE.zip}`) + '&z=16&output=embed';
const mapBlock = `<div class="map sign-photo" data-map-src="${MAP_EMBED}" data-map-title="Map showing Little Sami’s at ${SITE.street}, ${SITE.city}, ${SITE.state}">
  <div class="map-placeholder block">
    <p class="map-addr"><strong>${SITE.name}</strong><br>${SITE.street}<br>${SITE.city}, ${SITE.state} ${SITE.zip}</p>
    <div class="btn-row">
      <button type="button" class="btn" data-load-map>Show the map</button>
      <a class="btn btn-ghost" href="${MAPS}" rel="noopener">Open in Google Maps</a>
    </div>
    <p class="map-note">The map is provided by Google. It loads only when you press “Show the map”.</p>
  </div>
</div>`;

const NAV = [
  ['/', 'Home', 'home'],
  ['/menu', 'Menu', 'menu'],
  ['/catering', 'Catering', 'catering'],
  ['/contact', 'Contact', 'contact'],
];

const earlyPrefs = `<script>(function(){try{var d={size:'0',contrast:'normal',font:'standard',spacing:'normal',links:'normal',focus:'normal',motion:'normal'},s=JSON.parse(localStorage.getItem('ls-a11y')||'null'),h=document.documentElement;if(!s){s=d;if(window.matchMedia){if(matchMedia('(prefers-contrast: more)').matches)s=Object.assign({},d,{contrast:'high'});if(matchMedia('(prefers-reduced-motion: reduce)').matches)s=Object.assign({},s,{motion:'reduce'});}}s=Object.assign({},d,s);h.setAttribute('data-size',s.size);h.setAttribute('data-contrast',s.contrast==='high'?'high':'normal');h.setAttribute('data-font',s.font==='easy'?'easy':'standard');h.setAttribute('data-spacing',s.spacing==='roomy'?'roomy':'normal');h.setAttribute('data-links',s.links==='underline'?'underline':'normal');h.setAttribute('data-focus',s.focus==='strong'?'strong':'normal');h.setAttribute('data-motion',s.motion==='reduce'?'reduce':'normal');}catch(e){}})();</script>`;

function layout({ file, key, title, description, body, schema = [], ogImage = '/assets/logo.jpg', noindex = false, breadcrumb = null }) {
  const url = `${SITE.url}/${file === 'index.html' ? '' : file.replace(/\.html$/, '')}`;
  const crumbs = breadcrumb
    ? json({
        '@context': 'https://schema.org', '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url + '/' },
          { '@type': 'ListItem', position: 2, name: breadcrumb, item: url },
        ],
      })
    : '';
  const webpage = json({
    '@context': 'https://schema.org', '@type': 'WebPage', '@id': url + '#webpage', url, name: title, description,
    inLanguage: 'en-US', datePublished: SITE.updated, dateModified: SITE.updated,
    isPartOf: { '@id': SITE.url + '/#website' }, about: { '@id': SITE.url + '/#restaurant' },
  });
  return `<!doctype html>
<html lang="en" data-size="0" data-contrast="normal">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<meta name="author" content="${SITE.name}">
<meta property="article:published_time" content="${SITE.updated}">
<meta property="article:modified_time" content="${SITE.updated}">
<meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}">
<meta name="theme-color" content="#121010">
<meta name="format-detection" content="telephone=yes">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE.url}${ogImage}">
<meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${SITE.url}${ogImage}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/fonts/atkinson-hyperlegible-next-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/oswald-latin-700-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/site.css">
${earlyPrefs}
${schema.map(json).join('\n')}
${crumbs}
${webpage}
</head>
<body>
<a class="skip-link" href="#main">Skip to main content</a>
<header class="site-header">
  <div class="wrap header-inner">
    <a class="brand" href="/" aria-label="Little Sami's, home"><img src="/assets/logo.jpg" width="170" height="88" alt="Little Sami's"></a>
    <nav class="nav" aria-label="Main">
      ${NAV.map(([href, label, k]) => `<a href="${href}"${k === key ? ' aria-current="page"' : ''}>${label}</a>`).join('\n      ')}
    </nav>
  </div>
</header>
<div class="checker thin" aria-hidden="true"></div>
<main id="main" tabindex="-1">
${body}
</main>
<div class="checker" aria-hidden="true"></div>
<footer class="site-footer">
  <div class="wrap footer-grid">
    <div>
      <h2>Visit</h2>
      <address>${SITE.street}<br>${SITE.city}, ${SITE.state} ${SITE.zip}<br><a href="${MAPS}" rel="noopener">Directions</a></address>
    </div>
    <div>
      <h2>Call or write</h2>
      <ul>
        <li><a href="tel:${SITE.tel1}">${SITE.phone1}</a></li>
        <li><a href="tel:${SITE.tel2}">${SITE.phone2}</a></li>
        <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
        <li><a href="${SITE.facebook}" rel="noopener">Facebook</a></li>
      </ul>
    </div>
    <div>
      <h2>Hours</h2>
      <p>Monday to Saturday<br>11 am – 8:30 pm<br>Closed Sunday</p>
    </div>
    <div>
      <h2>Site</h2>
      <ul>
        <li><a href="/menu">Menu</a></li>
        <li><a href="/catering">Catering</a></li>
        <li><a href="/contact">Contact</a></li>
        <li><a href="/privacy">Privacy policy</a></li>
        <li><a href="/accessibility">Accessibility</a></li>
        <li><button type="button" class="link-btn" data-open-a11y>Accessibility preferences</button></li>
      </ul>
    </div>
  </div>
  <div class="wrap footer-base"><p>© ${new Date(SITE.updated).getFullYear()} ${SITE.name}. Free WiFi for guests.</p><div class="cards-wrap"><span>We take</span>${cardLogos}</div></div>
</footer>
<aside class="callbar" aria-label="Call to order"><a href="tel:${SITE.tel1}">Call to order<br>${SITE.phone1}</a></aside>
<script src="/js/site.js" defer></script>
</body>
</html>
`;
}

/* ---------- structured data ---------- */
const restaurantSchema = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  '@id': SITE.url + '/#restaurant',
  name: SITE.name,
  alternateName: "Little Sami's Kitchen",
  slogan: 'Doing it the right way',
  description: "Little Sami's is a Brockton, Massachusetts restaurant serving burgers, sandwiches, pizza, subs, mac and cheese, salads, dinners and more.",
  url: SITE.url + '/',
  image: [SITE.url + '/assets/storefront.jpg', SITE.url + '/assets/photo-1.jpg', SITE.url + '/assets/logo.jpg'],
  logo: SITE.url + '/assets/logo.jpg',
  telephone: '+1-508-436-4766',
  email: SITE.email,
  address: { '@type': 'PostalAddress', streetAddress: SITE.street, addressLocality: SITE.city, addressRegion: SITE.state, postalCode: SITE.zip, addressCountry: 'US' },
  hasMap: MAPS,
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '11:00', closes: '20:30' },
  ],
  servesCuisine: ['American', 'Pizza', 'Sandwiches', 'Burgers', 'Italian-American', 'Greek'],
  paymentAccepted: 'American Express, Mastercard, Visa',
  amenityFeature: [{ '@type': 'LocationFeatureSpecification', name: 'Free WiFi', value: true }],
  areaServed: { '@type': 'City', name: 'Brockton, MA' },
  hasMenu: SITE.url + '/menu',
  sameAs: [SITE.facebook],
};

const websiteSchema = {
  '@context': 'https://schema.org', '@type': 'WebSite', '@id': SITE.url + '/#website',
  name: SITE.name, url: SITE.url + '/', inLanguage: 'en-US', publisher: { '@id': SITE.url + '/#restaurant' },
};

const menuSchema = {
  '@context': 'https://schema.org',
  '@type': 'Menu',
  name: "Little Sami's Menu",
  url: SITE.url + '/menu',
  inLanguage: 'en-US',
  provider: { '@id': SITE.url + '/#restaurant' },
  hasMenuSection: categories.map((c) => ({
    '@type': 'MenuSection',
    name: c.title,
    hasMenuItem: c.groups.flatMap((g) =>
      g.items.map((i) => ({
        '@type': 'MenuItem',
        name: i.name,
        ...(i.desc ? { description: i.desc } : {}),
        offers: { '@type': 'Offer', price: i.prices[0].toFixed(2), priceCurrency: 'USD' },
      }))
    ),
  })),
};

/* ---------- pieces ---------- */
const hoursList = `<table class="hours"><caption class="visually-hidden">Opening hours</caption><tbody>
  <tr><th scope="row">Monday to Saturday</th><td>11 am – 8:30 pm</td></tr>
  <tr><th scope="row">Sunday</th><td>Closed</td></tr>
</tbody></table>`;

function priceHtml(item, labels) {
  return item.prices.map((p, i) => {
    const lbl = labels && labels[i] ? `<span class="lbl">${esc(labels[i])}</span>` : '';
    return `<span class="p">${lbl}${money(p)}</span>`;
  }).join('');
}

function itemInner(item, labels) {
  return `<span class="item-top"><span class="item-name">${esc(item.name)}</span><span class="dots" aria-hidden="true"></span><span class="prices">${priceHtml(item, labels)}</span></span>${item.desc ? `<span class="item-desc">${esc(item.desc)}</span>` : ''}`;
}
const menuItem = (item, labels) => `<li class="item${item.featured ? ' boxed' : ''}">${itemInner(item, labels)}</li>`;
const pickItem = (c, g, item) => {
  const name = c.id === 'pizza' ? item.name + ' pizza' : c.id === 'salads' ? item.name + ' salad' : item.name;
  return `<li class="item"><a class="item-link" href="/menu#${c.id}">${itemInner({ ...item, name }, g.labels)}</a></li>`;
};

function menuCategory(c) {
  const photos = (c.photos || []).length
    ? `<div class="menu-photos">${c.photos.map((p) => `<figure><img src="${esc(abs(p.src))}" width="${p.w || 1200}" height="${p.h || 900}" loading="lazy" alt="${esc(p.alt)}">${p.caption ? `<figcaption>${esc(p.caption)}</figcaption>` : ''}</figure>`).join('')}</div>`
    : '';
  const groups = c.groups.map((g) => `<div class="menu-group">${g.title ? `<h3>${esc(g.title)}</h3>` : ''}${g.desc ? `<p class="group-desc">${esc(g.desc)}</p>` : ''}<ul class="items">${g.items.map((i) => menuItem(i, g.labels)).join('')}</ul></div>`).join('');
  return `<section class="menu-cat" id="${c.id}" aria-labelledby="h-${c.id}">
<h2 id="h-${c.id}">${esc(c.title)}</h2>${c.note ? `<p class="cat-note">${esc(c.note)}</p>` : ''}
${photos}${groups}${(c.extras || []).map((e) => `<p class="extras">${esc(e)}</p>`).join('')}
</section>`;
}

const pages = {};

/* ---------- Home ---------- */
const picks = categories.flatMap((c) => c.groups.flatMap((g) => g.items.filter((i) => i.featured).map((i) => ({ c, g, i }))));

pages['index.html'] = layout({
  file: 'index.html', key: 'home',
  title: "Little Sami's – Burgers, Sandwiches & Pizza in Brockton, MA",
  description: "Little Sami's in Brockton, MA serves burgers, subs, pizza, mac and cheese, salads and dinners. Open Mon–Sat 11 am–8:30 pm. Call (508) 436-4766 to order.",
  ogImage: '/assets/photo-1.jpg',
  schema: [restaurantSchema, websiteSchema],
  body: `
<section class="block hero" aria-labelledby="hero-title">
  <div class="wrap hero-grid">
    <div>
      <h1 id="hero-title">Pulled pork cooked for five hours. Mac &amp; cheese eleven ways.</h1>
      <p class="lede">Burgers, sandwiches, pizza, subs and dinners in Brockton. The roast beef and turkey are cooked fresh every day. Eat in, or call to order.</p>
      <p class="contact-line"><a href="tel:${SITE.tel1}">${SITE.phone1}</a><small>${SITE.street}, ${SITE.city}, ${SITE.state} ${SITE.zip}</small></p>
      <p class="status"><span data-status>Open Monday to Saturday, 11 am – 8:30 pm</span></p>
      <div class="btn-row"><a class="btn" href="/menu">See the menu</a><a class="btn btn-ghost" href="${MAPS}" rel="noopener">Get directions</a></div>
    </div>
    <div class="hero-photo"><img class="sign-photo" src="/assets/photo-1.webp" width="1024" height="576" alt="The dining room at Little Sami’s: red walls, a black-and-white checkered floor and plenty of tables" fetchpriority="high"></div>
  </div>
</section>

${homePhotos.length ? `<section class="section" aria-label="Food photos"><div class="wrap photos">${homePhotos.map((p) => `<figure><img class="sign-photo" src="${esc(abs(p.src))}" width="${p.w || 1200}" height="${p.h || 900}" loading="lazy" alt="${esc(p.alt)}">${p.caption ? `<figcaption>${esc(p.caption)}</figcaption>` : ''}</figure>`).join('')}</div></section>` : ''}

<section class="section" aria-labelledby="visit-title">
  <div class="wrap two-col">
    <div>
      <h2 id="visit-title">Hours and delivery</h2>
      ${hoursList}
      <p style="margin-top:1.5rem"><strong>Delivery</strong> is Monday to Friday, 11 am to 1 pm, with a $30 minimum. Call to order.</p>
      <p><strong>Allergies?</strong> Tell your server when you order.</p>
      <p>Free WiFi if you’re staying a while.</p>
      <div class="cards-wrap"><span>We take</span>${cardLogos}</div>
    </div>
    <figure class="visit-photo"><img class="sign-photo" src="/assets/storefront.webp" width="1100" height="619" loading="lazy" alt="Little Sami’s storefront at 1145 West Chestnut Street in Brockton, with the red sign above the door"><figcaption>${SITE.street}, ${SITE.city}. <a href="${MAPS}" rel="noopener">Directions</a></figcaption></figure>
  </div>
</section>

<section class="section" style="padding-top:0" aria-labelledby="map-title">
  <div class="wrap">
    <h2 id="map-title">Find us</h2>
    ${mapBlock}
  </div>
</section>

<section class="section soft" aria-labelledby="menu-title">
  <div class="wrap">
    <h2 id="menu-title" class="rule-title">From the menu</h2>
    <ul class="items" style="margin-top:.5rem">
${picks.map(({ c, g, i }) => '      ' + pickItem(c, g, i)).join('\n')}
    </ul>
    <p class="browse">That’s a start. There’s also ${categories.filter((c) => !['signature', 'burgers'].includes(c.id)).map((c, n, arr) => `<a href="/menu#${c.id}">${esc(c.nav.toLowerCase())}</a>${n < arr.length - 2 ? ', ' : n === arr.length - 2 ? ' and ' : ''}`).join('')}. <a href="/menu"><strong>See the whole menu with prices.</strong></a></p>
  </div>
</section>`,
});

/* ---------- Menu ---------- */
pages['menu.html'] = layout({
  file: 'menu.html', key: 'menu', breadcrumb: 'Menu',
  title: "Little Sami's Menu: Burgers, Subs, Pizza | Brockton, MA",
  description: "Full Little Sami's menu with prices: house burgers, signature sandwiches, subs, pizza, mac and cheese, steak tips, salads, burritos, stir fry and desserts in Brockton, MA.",
  schema: [restaurantSchema, menuSchema],
  body: `
<section class="block page-head">
  <div class="wrap">
    <h1>Menu</h1>
    <p>To order, call <a href="tel:${SITE.tel1}">${SITE.phone1}</a>. Add state meal tax to all prices.</p>
    <div class="btn-row"><button type="button" class="btn btn-ghost" onclick="window.print()">Print the menu</button></div>
  </div>
</section>
<div class="wrap menu-search">
  <form class="search-row" role="search" aria-label="Search the menu" action="#" onsubmit="return false">
    <label for="menu-search">Search</label>
    <input id="menu-search" type="search" placeholder="chicken, vegetarian, pizza…" autocomplete="off">
  </form>
  <p id="result-count" class="result-count" role="status" aria-live="polite"></p>
</div>
<div class="menu-tools">
  <div class="wrap">
    <nav aria-label="Menu sections"><ul class="menu-nav">
${categories.map((c) => `      <li><a href="#${c.id}">${esc(c.nav)}</a></li>`).join('\n')}
    </ul></nav>
  </div>
</div>
<div class="wrap section" style="padding-top:2rem">
${categories.map(menuCategory).join('\n')}
<p id="no-results" class="no-results" hidden>Nothing on the menu matches that. Try a shorter word, or call us at <a href="tel:${SITE.tel1}">${SITE.phone1}</a>.</p>
<div class="menu-notices">
${menuNotices.map((n) => `  <p>${esc(n)}</p>`).join('\n')}
</div>
</div>`,
});

/* ---------- Catering ---------- */
pages['catering.html'] = layout({
  file: 'catering.html', key: 'catering', breadcrumb: 'Catering',
  title: "Catering in Brockton, MA | Little Sami's Restaurant",
  description: "Little Sami's catering menu in Brockton, MA is coming soon. Planning a party, office lunch or event? Call (508) 436-4766 or email us with your details.",
  schema: [restaurantSchema],
  body: `
<section class="block page-head">
  <div class="wrap">
    <h1>Catering</h1>
    <p>Our catering menu is coming soon.</p>
  </div>
</section>
<div class="wrap section">
  <div class="prose">
    <p>If you’re planning a party, an office lunch or an event, call us or send an email with the date and how many people. We’ll get back to you.</p>
    <p><a href="tel:${SITE.tel1}">${SITE.phone1}</a><br><a href="mailto:${SITE.email}?subject=Catering%20inquiry">${SITE.email}</a></p>
  </div>
</div>`,
});

/* ---------- Contact ---------- */
const contactBody = `
<section class="block page-head">
  <div class="wrap">
    <h1>Contact Little Sami’s</h1>
    <p>The fastest way to reach us, or to order, is by phone.</p>
  </div>
</section>
<div class="wrap section">
  <div class="two-col">
    <div>
      <h2>Get in touch</h2>
      <dl class="details">
        <dt>Phone &amp; orders</dt>
        <dd><a href="tel:${SITE.tel1}">${SITE.phone1}</a><br><a href="tel:${SITE.tel2}">${SITE.phone2}</a></dd>
        <dt>Email</dt>
        <dd><a href="mailto:${SITE.email}">${SITE.email}</a></dd>
        <dt>Address</dt>
        <dd>${SITE.street}<br>${SITE.city}, ${SITE.state} ${SITE.zip}<br><a href="${MAPS}" rel="noopener">Get directions in Google Maps</a></dd>
        <dt>Facebook</dt>
        <dd><a href="${SITE.facebook}" rel="noopener">@littlesamiskitchen</a></dd>
        <dt>Delivery</dt>
        <dd>Monday–Friday, 11 am – 1 pm. $30 minimum.</dd>
      </dl>
      <h3 style="margin-top:2rem">Hours</h3>
      ${hoursList}
    </div>
    <div>
      <h2>Send a message</h2>
      <p id="form-status" class="form-status" role="status" aria-live="polite" tabindex="-1"></p>
      <form class="form" id="contact-form" action="https://formsubmit.co/${SITE.email}" method="post" data-ajax="https://formsubmit.co/ajax/${SITE.email}">
        <input type="hidden" name="_subject" value="Message from littlesamis.com">
        <input type="hidden" name="_captcha" value="false">
        <input type="hidden" name="_template" value="table">
        <input type="hidden" name="_next" value="${SITE.url}/contact?sent=1">
        <div class="trap" aria-hidden="true"><label>Leave this empty<input type="text" name="_honey" tabindex="-1" autocomplete="off"></label></div>
        <div class="field"><label for="f-name">Your name</label><input id="f-name" name="name" type="text" autocomplete="name" enterkeyhint="next" required></div>
        <div class="field"><label for="f-email">Your email</label><input id="f-email" name="email" type="email" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="next" required></div>
        <div class="field"><label for="f-msg">Message</label><textarea id="f-msg" name="message" aria-describedby="f-hint" required></textarea>
          <p class="hint" id="f-hint">Your message is emailed to us. For orders, please call.</p></div>
        <button class="btn" type="submit" id="form-send">Send message</button>
      </form>
    </div>
  </div>
  <h2 id="map-title" style="margin-top:3rem">Find us</h2>
  ${mapBlock}
</div>`;
pages['contact.html'] = layout({
  file: 'contact.html', key: 'contact', breadcrumb: 'Contact',
  title: "Contact & Directions | Little Sami's, Brockton, MA",
  description: "Call (508) 436-4766 or (508) 436-4767, email littlesamis@outlook.com, or visit Little Sami's at 1145 West Chestnut Street, Brockton, MA 02301. Open Mon–Sat 11 am–8:30 pm.",
  schema: [restaurantSchema],
  body: contactBody,
});

/* ---------- Privacy ---------- */
pages['privacy.html'] = layout({
  file: 'privacy.html', key: 'privacy', breadcrumb: 'Privacy Policy',
  title: "Privacy Policy | Little Sami's Restaurant, Brockton MA",
  description: "How littlesamis.com handles your information. No accounts, no ads, no tracking cookies, and no analytics.",
  schema: [restaurantSchema],
  body: `
<section class="block page-head"><div class="wrap"><h1>Privacy policy</h1><p>Plain-language summary of what this website does and doesn’t do with your information.</p></div></section>
<div class="wrap section"><div class="prose">
<p class="updated">Effective ${new Date(SITE.updated + 'T12:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>

<div class="note"><p><strong>The short version:</strong> this website has no accounts, no ads, no tracking cookies and no analytics. We don’t sell your information. If you email or call us, we use what you tell us to reply to you or fill your order.</p></div>

<h2>Who we are</h2>
<p>${SITE.name} is a restaurant at ${SITE.street}, ${SITE.city}, ${SITE.state} ${SITE.zip}. You can reach us at <a href="mailto:${SITE.email}">${SITE.email}</a> or ${SITE.phone1}.</p>

<h2>What information we collect</h2>
<h3>Information you give us</h3>
<ul>
  <li><strong>By phone:</strong> when you order or ask a question, we may take your name, phone number, and delivery address (for deliveries) so we can prepare and deliver your order.</li>
  <li><strong>By email or the contact form:</strong> when you press “Send message” on our <a href="/contact">contact page</a>, the name, email address and message you typed are sent to FormSubmit (formsubmit.co), a form-forwarding service, which emails them to us. FormSubmit’s own privacy policy applies to that step. If you’d rather not use it, you can email or call us directly.</li>
</ul>
<h3>Information stored on your device</h3>
<p>If you use the Accessibility preferences button, the website saves your choices (such as text size or high contrast) in your browser’s local storage under the name <code>ls-a11y</code>, so they are remembered the next time you visit. This stays on your device. We don’t receive it, and you can clear it with “Reset to default” or by clearing your browser’s site data.</p>
<h3>Information we do not collect</h3>
<ul>
  <li>We don’t use analytics, advertising or social media tracking scripts.</li>
  <li>The Google map only loads if you press “Show the map” (see “Links to other websites and the map” below).</li>
  <li>We don’t set advertising or tracking cookies.</li>
  <li>We don’t ask you to create an account or collect payment details through this website. Payment is taken in person or when you place an order with us.</li>
  <li>Fonts and images on this site are served from the site itself, not from third-party font or image services. The only exceptions are the map, if you choose to load it, and the contact form when you send a message.</li>
</ul>
<h3>Server logs</h3>
<p>Like most websites, the company that hosts this site may keep standard technical logs (such as IP address, browser type and the pages requested) for security and to keep the site running. We don’t use these logs to identify individual visitors.</p>

<h2>How we use information</h2>
<ul>
  <li>To take, prepare and deliver your order.</li>
  <li>To reply to your questions, catering inquiries and feedback.</li>
  <li>To meet legal, tax and food-safety obligations.</li>
</ul>

<h2>Who we share it with</h2>
<p>We don’t sell or rent your personal information. We share it only with people who help us serve you (for example, a delivery driver who needs your address, or a payment processor handling a card payment), or where the law requires it.</p>

<h2>Links to other websites and the map</h2>
<p>The home and contact pages include a Google Map. It does not load when you open the page. Nothing is sent to Google until you press “Show the map”. When you do, Google’s servers receive your IP address and browser details, and Google may set cookies, under <a href="https://policies.google.com/privacy" rel="noopener">Google’s privacy policy</a>. If you’d rather not load it, use the “Open in Google Maps” link or the address above it.</p>
<p>Our pages also link to other services we don’t control, such as Facebook. If you follow those links, the other service’s privacy policy applies, and it may collect information about your visit.</p>

<h2>How long we keep information</h2>
<p>We keep order and inquiry information only as long as we need it for the purposes above, or as the law requires.</p>

<h2>Your choices</h2>
<p>You can ask us what information we hold about you, ask us to correct or delete it, or ask us to stop contacting you, by emailing <a href="mailto:${SITE.email}">${SITE.email}</a> or calling ${SITE.phone1}. We’ll respond as soon as we reasonably can.</p>

<h2>Children</h2>
<p>This website is not directed at children under 13, and we don’t knowingly collect personal information from them.</p>

<h2>Changes to this policy</h2>
<p>If we change how this website handles information, we’ll update this page and the effective date above.</p>

<h2>Contact</h2>
<p>Questions about this policy? Email <a href="mailto:${SITE.email}">${SITE.email}</a> or write to ${SITE.name}, ${SITE.street}, ${SITE.city}, ${SITE.state} ${SITE.zip}.</p>
</div></div>`,
});

/* ---------- Accessibility ---------- */
pages['accessibility.html'] = layout({
  file: 'accessibility.html', key: 'accessibility', breadcrumb: 'Accessibility',
  title: "Accessibility Statement | Little Sami's, Brockton MA",
  description: "Little Sami's is committed to a website everyone can use. Learn about our accessibility features and preferences, and how to tell us about a problem.",
  schema: [restaurantSchema],
  body: `
<section class="block page-head"><div class="wrap"><h1>Accessibility</h1><p>We want everyone to be able to see our menu, find our hours and get in touch.</p></div></section>
<div class="wrap section"><div class="prose">
<p class="updated">Last updated ${new Date(SITE.updated + 'T12:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>

<div class="note">
  <p><strong>Change how this site looks:</strong> use the blue <em>Accessibility</em> button at the bottom-right of every page, or this one.</p>
  <p><button type="button" class="btn" data-open-a11y>Open accessibility preferences</button></p>
</div>

<h2>Our commitment</h2>
<p>${SITE.name} wants this website to work for as many people as possible, including people who use screen readers, keyboards, magnification, voice control or other assistive technology. We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2, Level AA.</p>

<h2>Accessibility preferences</h2>
<p>The Accessibility button opens a panel where you can choose:</p>
<ul>
  <li><strong>Text size:</strong> standard, large, larger or largest.</li>
  <li><strong>Colours:</strong> standard or high contrast (black background, white text, yellow highlights).</li>
  <li><strong>Font:</strong> our standard readable font, or an easy-read font with slightly wider letter spacing.</li>
  <li><strong>Text spacing:</strong> roomier line, letter and word spacing.</li>
  <li><strong>Underline all links</strong>, so links never rely on colour alone.</li>
  <li><strong>Stronger focus outline</strong>, to see where you are when using the keyboard.</li>
  <li><strong>Stop animations and smooth scrolling.</strong></li>
</ul>
<p>Your choices are saved on your device only (see our <a href="/privacy">privacy policy</a>). The site also follows your device’s settings for reduced motion and increased contrast the first time you visit.</p>

<h2>Other features</h2>
<ul>
  <li>A “Skip to main content” link at the top of every page.</li>
  <li>Everything works with a keyboard. Press <kbd>Tab</kbd> to move, <kbd>Enter</kbd> to select and <kbd>Esc</kbd> to close the preferences panel.</li>
  <li>Our menu is real text, not photos of a printed menu, so screen readers, translation tools and text resizing all work. Every price is labelled with its size where there is more than one.</li>
  <li>Menu search and category links to find dishes quickly.</li>
  <li>Large tap targets, clear headings, descriptive link text and text alternatives for images.</li>
  <li>Layouts that adapt to phones, tablets and zoomed-in browsers.</li>
  <li>A print-friendly menu.</li>
</ul>

<h2>Known limitations</h2>
<ul>
  <li>The interactive Google Map and Facebook are run by other companies and have their own accessibility. The address, hours and a directions link are always given as plain text next to the map.</li>
  <li>The “Open now” message uses Eastern time and may not reflect holiday or weather closures. Call us if you’re unsure.</li>
</ul>

<h2>Other ways to order</h2>
<p>If you can’t use this website, you can order, ask about ingredients or allergens, or request a menu read aloud by phone at <a href="tel:${SITE.tel1}">${SITE.phone1}</a> or <a href="tel:${SITE.tel2}">${SITE.phone2}</a>.</p>

<h2>Tell us about a problem</h2>
<p>If something on this site is hard to use, or you need information in another format, please tell us what page you were on and what happened. Email <a href="mailto:${SITE.email}?subject=Website%20accessibility">${SITE.email}</a> or call ${SITE.phone1}. We’ll work to fix it and to get you what you need in the meantime.</p>
</div></div>`,
});

/* ---------- 404 ---------- */
pages['404.html'] = layout({
  file: '404.html', key: '', noindex: true,
  title: "Page not found | Little Sami's",
  description: "That page couldn't be found. Head to the Little Sami's menu or call (508) 436-4766.",
  body: `<section class="block page-head"><div class="wrap"><h1>Page not found</h1><p>That page doesn’t exist.</p></div></section>
<div class="wrap section"><div class="prose"><p>Try the <a href="/menu">menu</a>, our <a href="/contact">contact page</a>, or go back to the <a href="/">home page</a>. Or call us at <a href="tel:${SITE.tel1}">${SITE.phone1}</a>.</p></div></div>`,
});

/* ---------- write everything ---------- */
for (const [file, html] of Object.entries(pages)) writeFileSync(file, html);

const sitemapPages = ['', 'menu', 'catering', 'contact', 'privacy', 'accessibility'];
writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapPages.map((p) => `  <url><loc>${SITE.url}/${p}</loc><lastmod>${SITE.updated}</lastmod></url>`).join('\n')}
</urlset>
`);
writeFileSync('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);
writeFileSync('favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#c4201a"/><text x="32" y="46" font-family="Arial Black,Impact,sans-serif" font-size="40" font-weight="900" text-anchor="middle" fill="#fff">S</text></svg>\n`);

const llmMenu = categories.map((c) => `- ${c.title}: ${c.groups.flatMap((g) => g.items).slice(0, 5).map((i) => i.name).join(', ')}…`).join('\n');
writeFileSync('llms.txt', `# Little Sami's

> Little Sami's is a restaurant in Brockton, Massachusetts serving burgers, sandwiches, pizza, subs, mac and cheese, salads, dinners and more. Tagline: "Doing it the right way."

- Address: ${SITE.street}, ${SITE.city}, ${SITE.state} ${SITE.zip}
- Phone (orders): ${SITE.phone1}, ${SITE.phone2}
- Email: ${SITE.email}
- Hours: Monday–Saturday 11:00 am – 8:30 pm. Closed Sunday.
- Delivery: Monday–Friday 11:00 am – 1:00 pm, $30 minimum.
- Payment: American Express, Mastercard, Visa. Free WiFi.

## Pages
- [Home](${SITE.url}/): hours, delivery, location, FAQ
- [Menu](${SITE.url}/menu): complete menu with prices
- [Catering](${SITE.url}/catering): catering menu coming soon
- [Contact](${SITE.url}/contact): phone, email, directions
- [Privacy policy](${SITE.url}/privacy)
- [Accessibility](${SITE.url}/accessibility)

## Menu categories
${llmMenu}
`);
console.log('Built', Object.keys(pages).length, 'pages');
