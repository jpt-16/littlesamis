// Generates the static site (HTML, sitemap, robots, llms.txt) from src/menu-data.mjs.
// Usage: node build.mjs
import { writeFileSync } from 'node:fs';
import { categories, menuNotices } from './src/menu-data.mjs';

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
const money = (n) => '$' + n.toFixed(2);
const json = (o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`;

/* ---------- shared layout ---------- */
const NAV = [
  ['index.html', 'Home', 'home'],
  ['menu.html', 'Menu', 'menu'],
  ['catering.html', 'Catering', 'catering'],
  ['contact.html', 'Contact', 'contact'],
];

const earlyPrefs = `<script>(function(){try{var d={size:'0',contrast:'normal',font:'standard',spacing:'normal',links:'normal',focus:'normal',motion:'normal'},s=JSON.parse(localStorage.getItem('ls-a11y')||'null'),h=document.documentElement;if(!s){s=d;if(window.matchMedia){if(matchMedia('(prefers-contrast: more)').matches)s=Object.assign({},d,{contrast:'high'});if(matchMedia('(prefers-reduced-motion: reduce)').matches)s=Object.assign({},s,{motion:'reduce'});}}s=Object.assign({},d,s);h.setAttribute('data-size',s.size);h.setAttribute('data-contrast',s.contrast==='high'?'high':'normal');h.setAttribute('data-font',s.font==='easy'?'easy':'standard');h.setAttribute('data-spacing',s.spacing==='roomy'?'roomy':'normal');h.setAttribute('data-links',s.links==='underline'?'underline':'normal');h.setAttribute('data-focus',s.focus==='strong'?'strong':'normal');h.setAttribute('data-motion',s.motion==='reduce'?'reduce':'normal');}catch(e){}})();</script>`;

function layout({ file, key, title, description, body, schema = [], ogImage = '/assets/logo.jpg', noindex = false, breadcrumb = null }) {
  const url = `${SITE.url}/${file === 'index.html' ? '' : file}`;
  const crumbs = breadcrumb
    ? json({
        '@context': 'https://schema.org', '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url + '/' },
          { '@type': 'ListItem', position: 2, name: breadcrumb, item: url },
        ],
      })
    : '';
  return `<!doctype html>
<html lang="en" data-size="0" data-contrast="normal">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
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
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="preload" href="fonts/atkinson-hyperlegible-next-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/oswald-latin-700-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="css/site.css">
${earlyPrefs}
${schema.map(json).join('\n')}
${crumbs}
</head>
<body>
<a class="skip-link" href="#main">Skip to main content</a>
<header class="site-header">
  <div class="wrap header-inner">
    <a class="brand" href="index.html" aria-label="Little Sami's, home"><img src="assets/logo.jpg" width="170" height="88" alt="Little Sami's"></a>
    <nav class="nav" aria-label="Main">
      ${NAV.map(([href, label, k]) => `<a href="${href}"${k === key ? ' aria-current="page"' : ''}>${label}</a>`).join('\n      ')}
      <a class="btn" href="tel:${SITE.tel1}">Call ${SITE.phone1}</a>
    </nav>
  </div>
</header>
<main id="main" tabindex="-1">
${body}
</main>
<footer class="site-footer">
  <div class="wrap footer-grid">
    <div>
      <h2>Visit us</h2>
      <address>${SITE.name}<br>${SITE.street}<br>${SITE.city}, ${SITE.state} ${SITE.zip}<br><a href="${MAPS}" rel="noopener">Get directions</a></address>
    </div>
    <div>
      <h2>Order &amp; contact</h2>
      <ul>
        <li><a href="tel:${SITE.tel1}">${SITE.phone1}</a></li>
        <li><a href="tel:${SITE.tel2}">${SITE.phone2}</a></li>
        <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
        <li><a href="${SITE.facebook}" rel="noopener">Facebook: @littlesamiskitchen</a></li>
      </ul>
    </div>
    <div>
      <h2>Hours</h2>
      <p>Monday–Saturday<br>11 am – 8:30 pm<br>Closed Sunday</p>
      <p>Delivery Monday–Friday<br>11 am – 1 pm · $30 minimum</p>
    </div>
    <div>
      <h2>More</h2>
      <ul>
        <li><a href="menu.html">Menu</a></li>
        <li><a href="catering.html">Catering</a></li>
        <li><a href="contact.html">Contact</a></li>
        <li><a href="privacy.html">Privacy policy</a></li>
        <li><a href="accessibility.html">Accessibility</a></li>
        <li><button type="button" class="link-btn" data-open-a11y>Accessibility preferences</button></li>
      </ul>
    </div>
  </div>
  <div class="wrap footer-base">© ${new Date(SITE.updated).getFullYear()} ${SITE.name}. Burgers, sandwiches, pizza &amp; more in ${SITE.city}, ${SITE.state}.</div>
</footer>
<script src="js/site.js" defer></script>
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
  hasMenu: SITE.url + '/menu.html',
  sameAs: [SITE.facebook],
};

const menuSchema = {
  '@context': 'https://schema.org',
  '@type': 'Menu',
  name: "Little Sami's Menu",
  url: SITE.url + '/menu.html',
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

const faqs = [
  ['What are Little Sami’s hours?', 'We are open Monday through Saturday from 11 am to 8:30 pm. We are closed on Sundays.'],
  ['Where is Little Sami’s located?', `We are at ${SITE.street}, ${SITE.city}, ${SITE.state} ${SITE.zip}.`],
  ['How do I place an order?', `Call us at ${SITE.phone1} or ${SITE.phone2}. You can also eat in at our ${SITE.city} restaurant.`],
  ['Does Little Sami’s deliver?', 'Yes. We deliver Monday through Friday from 11 am to 1 pm, with a $30 minimum for delivery.'],
  ['What forms of payment do you accept?', 'We accept American Express, Mastercard and Visa.'],
  ['What is on the menu?', 'Burgers, subs, signature sandwiches, chicken roll ups, pizza, mac and cheese, dinners, salads, soups, burritos, quesadillas, pasta, stir fry, wings and other starters, sides and desserts.'],
  ['Do you have vegetarian or gluten-free options?', 'We have a veggie sub, garden, Greek and other salads, eggplant parmesan, pasta, and mac and cheese. Veggie or turkey burgers can be substituted at no extra charge, and gluten free wraps are available for roll ups. If anyone in your party has a food allergy, please tell your server before ordering.'],
  ['Do you offer catering?', 'Our catering menu is coming soon. Call or email us with your event details in the meantime.'],
  ['Is there WiFi?', 'Yes, free WiFi is available.'],
];
const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
};

/* ---------- pieces ---------- */
const hoursList = `<ul class="hours-list">
  <li data-day="1"><span>Monday</span><span>11 am – 8:30 pm</span></li>
  <li data-day="2"><span>Tuesday</span><span>11 am – 8:30 pm</span></li>
  <li data-day="3"><span>Wednesday</span><span>11 am – 8:30 pm</span></li>
  <li data-day="4"><span>Thursday</span><span>11 am – 8:30 pm</span></li>
  <li data-day="5"><span>Friday</span><span>11 am – 8:30 pm</span></li>
  <li data-day="6"><span>Saturday</span><span>11 am – 8:30 pm</span></li>
  <li data-day="0"><span>Sunday</span><span>Closed</span></li>
</ul>`;

function priceHtml(item, labels) {
  return item.prices.map((p, i) => {
    const lbl = labels && labels[i] ? `<span class="lbl">${esc(labels[i])}</span>` : '';
    return `<span class="p">${lbl}${money(p)}</span>`;
  }).join('');
}

function menuItem(item, labels) {
  return `<li class="item${item.featured ? ' featured-item' : ''}"><div class="item-top"><p class="item-name">${esc(item.name)}${item.featured ? '<span class="flag">Featured</span>' : ''}</p><p class="prices" style="margin-block:0">${priceHtml(item, labels)}</p></div>${item.desc ? `<p class="item-desc">${esc(item.desc)}</p>` : ''}</li>`;
}

function menuCategory(c) {
  const groups = c.groups.map((g) => `<div class="menu-group">${g.title ? `<h3>${esc(g.title)}</h3>` : ''}${g.desc ? `<p class="group-desc">${esc(g.desc)}</p>` : ''}<ul class="items">${g.items.map((i) => menuItem(i, g.labels)).join('')}</ul></div>`).join('');
  return `<section class="menu-cat" id="${c.id}" aria-labelledby="h-${c.id}">
<header><h2 id="h-${c.id}">${esc(c.title)}</h2>${c.note ? `<p>${esc(c.note)}</p>` : ''}</header>
<div class="menu-body">${groups}${(c.extras || []).map((e) => `<p class="extras">${esc(e)}</p>`).join('')}</div>
</section>`;
}

const pages = {};

/* ---------- Home ---------- */
const featuredCards = categories.flatMap((c) =>
  c.groups.flatMap((g) => g.items.filter((i) => i.featured).map((i) => ({ c, g, i })))
).map(({ c, g, i }) => `<article class="feature"><p class="cat">${esc(c.nav)}</p><h3>${esc(i.name)}</h3>${i.desc ? `<p>${esc(i.desc)}</p>` : ''}<p class="price">${money(i.prices[0])}${i.prices.length > 1 ? ' and up' : ''}</p><a href="menu.html#${c.id}">See ${esc(c.nav.toLowerCase())}<span class="visually-hidden"> on the menu</span></a></article>`).join('\n');

pages['index.html'] = layout({
  file: 'index.html', key: 'home',
  title: "Little Sami's – Burgers, Sandwiches & Pizza in Brockton, MA",
  description: "Little Sami's in Brockton, MA serves burgers, subs, pizza, mac and cheese, salads and dinners. Open Mon–Sat 11 am–8:30 pm. Call (508) 436-4766 to order.",
  ogImage: '/assets/photo-1.jpg',
  schema: [restaurantSchema, faqSchema],
  body: `
<section class="dark hero" aria-labelledby="hero-title">
  <div class="wrap hero-grid">
    <div>
      <p class="eyebrow">Brockton, Massachusetts · Doing it the right way</p>
      <p class="status" data-state="unknown"><span data-status>Open Monday–Saturday, 11 am – 8:30 pm</span></p>
      <h1 id="hero-title">Little Sami’s: burgers, sandwiches, pizza <em>&amp; more</em></h1>
      <p class="lede">Hand-built burgers, signature sandwiches, pizza, subs and our famous mac &amp; cheese at ${SITE.street} in ${SITE.city}. Eat in, call ahead, or get delivery on weekday lunch.</p>
      <div class="btn-row">
        <a class="btn" href="tel:${SITE.tel1}">Call to order: ${SITE.phone1}</a>
        <a class="btn btn-ghost" href="menu.html">See the full menu</a>
      </div>
    </div>
    <div class="hero-photo"><img src="assets/photo-1.jpg" width="1024" height="576" alt="The dining room at Little Sami’s in Brockton: red walls, black-and-white checkered floor and plenty of tables" fetchpriority="high"></div>
  </div>
</section>

<section class="section" aria-labelledby="info-title">
  <div class="wrap">
    <h2 id="info-title" class="visually-hidden">Hours, delivery and location</h2>
    <div class="info-grid">
      <div class="info-card"><h3>Hours</h3>${hoursList}</div>
      <div class="info-card"><h3>Delivery</h3><p class="big">Monday–Friday<br>11 am – 1 pm</p><p>$30 minimum for delivery. Call to place your order.</p></div>
      <div class="info-card"><h3>Find us</h3><p class="big">${SITE.street}<br>${SITE.city}, ${SITE.state} ${SITE.zip}</p><p><a href="${MAPS}" rel="noopener">Get directions in Google Maps</a></p><p>Free WiFi for guests.</p></div>
      <div class="info-card"><h3>Call to order</h3><p class="big"><a href="tel:${SITE.tel1}">${SITE.phone1}</a><br><a href="tel:${SITE.tel2}">${SITE.phone2}</a></p><p>We accept American Express, Mastercard and Visa.</p></div>
    </div>
  </div>
</section>

<section class="section" style="padding-top:0" aria-labelledby="fav-title">
  <div class="wrap">
    <h2 id="fav-title">Featured on our menu</h2>
    <p>Dishes we highlight on the printed menu. Pulled pork, salmon, Greek pizza and more.</p>
    <div class="featured">
${featuredCards}
    </div>
  </div>
</section>

<section class="section" style="padding-top:0" aria-labelledby="browse-title">
  <div class="wrap">
    <h2 id="browse-title">What’s on the menu</h2>
    <p>Pick a category to jump straight to it, or <a href="menu.html">open the whole menu</a>.</p>
    <ul class="tiles">
${categories.map((c) => `      <li><a href="menu.html#${c.id}">${esc(c.nav)}</a></li>`).join('\n')}
    </ul>
  </div>
</section>

<section class="section" style="padding-top:0" aria-labelledby="place-title">
  <div class="wrap">
    <h2 id="place-title">Come on in</h2>
    <div class="photos">
      <figure><img src="assets/storefront.jpg" width="1100" height="619" loading="lazy" alt="Little Sami’s storefront at 1145 West Chestnut Street in Brockton, with the red Little Sami’s sandwiches and burgers sign above the door"><figcaption>Find us at ${SITE.street}, ${SITE.city}.</figcaption></figure>
      <figure><img src="assets/photo-2.jpg" width="1067" height="800" loading="lazy" alt="The Little Sami’s logo painted on a red wall inside the restaurant"><figcaption>Sandwiches, burgers, pizza &amp; more.</figcaption></figure>
    </div>
  </div>
</section>

<section class="section" style="padding-top:0" aria-labelledby="faq-title">
  <div class="wrap prose">
    <h2 id="faq-title">Quick answers</h2>
${faqs.map(([q, a]) => `    <h3>${esc(q)}</h3>\n    <p>${esc(a)}</p>`).join('\n')}
  </div>
</section>

<section class="band" aria-label="Order">
  <div class="wrap section band-inner">
    <p><strong>Hungry?</strong> Call ${SITE.phone1} or ${SITE.phone2}.</p>
    <div class="btn-row"><a class="btn" href="tel:${SITE.tel1}">Call now</a><a class="btn btn-ghost" href="menu.html">View menu</a></div>
  </div>
</section>`,
});

/* ---------- Menu ---------- */
pages['menu.html'] = layout({
  file: 'menu.html', key: 'menu', breadcrumb: 'Menu',
  title: "Menu – Burgers, Subs, Pizza, Mac & Cheese | Little Sami's Brockton, MA",
  description: "Full Little Sami's menu with prices: house burgers, signature sandwiches, subs, pizza, mac and cheese, steak tips, salads, burritos, stir fry and desserts in Brockton, MA.",
  schema: [restaurantSchema, menuSchema],
  body: `
<section class="dark page-head">
  <div class="wrap">
    <h1>Menu</h1>
    <p>Burgers, sandwiches, pizza &amp; more. Prices as printed on our in-store menu. To order, call <a href="tel:${SITE.tel1}">${SITE.phone1}</a> or <a href="tel:${SITE.tel2}">${SITE.phone2}</a>.</p>
    <div class="btn-row"><button type="button" class="btn btn-ghost" onclick="window.print()">Print this menu</button></div>
  </div>
</section>
<div class="menu-tools">
  <div class="wrap menu-tools-inner">
    <form class="search-row" role="search" aria-label="Search the menu" action="#" onsubmit="return false">
      <label for="menu-search">Search the menu</label>
      <input id="menu-search" type="search" placeholder="Try “chicken”, “vegetarian” or “pizza”" autocomplete="off">
    </form>
    <p id="result-count" class="result-count" role="status" aria-live="polite"></p>
    <nav aria-label="Menu categories"><ul class="chips">
${categories.map((c) => `      <li><a href="#${c.id}">${esc(c.nav)}</a></li>`).join('\n')}
    </ul></nav>
  </div>
</div>
<div class="wrap section" style="padding-top:2rem">
${categories.map(menuCategory).join('\n')}
<p id="no-results" class="no-results" hidden>No menu items match your search. Try a shorter word, or call us at <a href="tel:${SITE.tel1}">${SITE.phone1}</a>.</p>
<div class="menu-notices">
${menuNotices.map((n) => `  <p>${esc(n)}</p>`).join('\n')}
</div>
</div>`,
});

/* ---------- Catering ---------- */
pages['catering.html'] = layout({
  file: 'catering.html', key: 'catering', breadcrumb: 'Catering',
  title: "Catering in Brockton, MA | Little Sami's",
  description: "Little Sami's catering menu in Brockton, MA is coming soon. Planning a party, office lunch or event? Call (508) 436-4766 or email us with your details.",
  schema: [restaurantSchema],
  body: `
<section class="dark page-head">
  <div class="wrap">
    <h1>Catering</h1>
    <p>Our catering menu is coming soon.</p>
  </div>
</section>
<div class="wrap section">
  <div class="prose">
    <h2>Planning an event?</h2>
    <p>Planning a party, office lunch or gathering in or around ${SITE.city}? Tell us the date, the number of people and what you have in mind, and we’ll get back to you.</p>
    <div class="callout">
      <p><strong>Call:</strong> <a href="tel:${SITE.tel1}">${SITE.phone1}</a> or <a href="tel:${SITE.tel2}">${SITE.phone2}</a><br><strong>Email:</strong> <a href="mailto:${SITE.email}?subject=Catering%20inquiry">${SITE.email}</a></p>
    </div>
    <h2>While you wait</h2>
    <p>Browse the <a href="menu.html">full menu</a>, including pizza by the half sheet, our <a href="menu.html#pizza">Stimulus Package</a> (3 medium cheese pizzas, a large salad and a 2-liter soda) and <a href="menu.html#sides">starters like wings and mozzarella sticks</a>.</p>
    <div class="btn-row"><a class="btn" href="menu.html">View the menu</a><a class="btn btn-ghost" href="contact.html">Contact us</a></div>
  </div>
</div>`,
});

/* ---------- Contact ---------- */
const contactBody = `
<section class="dark page-head">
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
      <form class="form" id="contact-form" action="mailto:${SITE.email}" method="get" enctype="text/plain">
        <div class="field"><label for="f-name">Your name</label><input id="f-name" name="name" type="text" autocomplete="name" required></div>
        <div class="field"><label for="f-email">Your email</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
        <div class="field"><label for="f-msg">Message</label><textarea id="f-msg" name="message" required></textarea>
          <p class="hint">Sending opens your email app with this message ready to send. We don’t store anything on this site. For orders, please call.</p></div>
        <button class="btn" type="submit">Open email to send</button>
      </form>
    </div>
  </div>
</div>`;
pages['contact.html'] = layout({
  file: 'contact.html', key: 'contact', breadcrumb: 'Contact',
  title: "Contact & Directions | Little Sami's, 1145 W Chestnut St, Brockton, MA",
  description: "Call (508) 436-4766 or (508) 436-4767, email littlesamis@outlook.com, or visit Little Sami's at 1145 West Chestnut Street, Brockton, MA 02301. Open Mon–Sat 11 am–8:30 pm.",
  schema: [restaurantSchema],
  body: contactBody,
});

/* ---------- Privacy ---------- */
pages['privacy.html'] = layout({
  file: 'privacy.html', key: 'privacy', breadcrumb: 'Privacy Policy',
  title: "Privacy Policy | Little Sami's",
  description: "How littlesamis.com handles your information. No accounts, no ads, no tracking cookies, and no analytics.",
  body: `
<section class="dark page-head"><div class="wrap"><h1>Privacy policy</h1><p>Plain-language summary of what this website does and doesn’t do with your information.</p></div></section>
<div class="wrap section"><div class="prose">
<p class="updated">Effective ${new Date(SITE.updated + 'T12:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>

<div class="callout"><p><strong>The short version:</strong> this website has no accounts, no ads, no tracking cookies and no analytics. We don’t sell your information. If you email or call us, we use what you tell us to reply to you or fill your order.</p></div>

<h2>Who we are</h2>
<p>${SITE.name} is a restaurant at ${SITE.street}, ${SITE.city}, ${SITE.state} ${SITE.zip}. You can reach us at <a href="mailto:${SITE.email}">${SITE.email}</a> or ${SITE.phone1}.</p>

<h2>What information we collect</h2>
<h3>Information you give us</h3>
<ul>
  <li><strong>By phone:</strong> when you order or ask a question, we may take your name, phone number, and delivery address (for deliveries) so we can prepare and deliver your order.</li>
  <li><strong>By email or the contact form:</strong> the form on our <a href="contact.html">contact page</a> doesn’t send anything to a server. It opens your own email app with a message addressed to us. We receive only what you choose to send, and your email provider’s privacy policy applies to the message.</li>
</ul>
<h3>Information stored on your device</h3>
<p>If you use the Accessibility preferences button, the website saves your choices (such as text size or high contrast) in your browser’s local storage under the name <code>ls-a11y</code>, so they are remembered the next time you visit. This stays on your device. We don’t receive it, and you can clear it with “Reset to default” or by clearing your browser’s site data.</p>
<h3>Information we do not collect</h3>
<ul>
  <li>We don’t use analytics, advertising or social media tracking scripts.</li>
  <li>We don’t set advertising or tracking cookies.</li>
  <li>We don’t ask you to create an account or collect payment details through this website. Payment is taken in person or when you place an order with us.</li>
  <li>Fonts and images on this site are served from the site itself, not from third-party font or image services.</li>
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

<h2>Links to other websites</h2>
<p>Our pages link to services we don’t control, such as Google Maps (directions) and Facebook. If you follow those links, the other service’s privacy policy applies, and it may collect information about your visit.</p>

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
  title: "Accessibility Statement | Little Sami's",
  description: "Little Sami's is committed to a website everyone can use. Learn about our accessibility features and preferences, and how to tell us about a problem.",
  body: `
<section class="dark page-head"><div class="wrap"><h1>Accessibility</h1><p>We want everyone to be able to see our menu, find our hours and get in touch.</p></div></section>
<div class="wrap section"><div class="prose">
<p class="updated">Last updated ${new Date(SITE.updated + 'T12:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>

<div class="callout">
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
<p>Your choices are saved on your device only (see our <a href="privacy.html">privacy policy</a>). The site also follows your device’s settings for reduced motion and increased contrast the first time you visit.</p>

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
  <li>Google Maps and Facebook, which we link to, are run by other companies and have their own accessibility.</li>
  <li>The “Open now” message uses Eastern time and may not reflect holiday or weather closures. Call us if you’re unsure.</li>
</ul>

<h2>Other ways to order</h2>
<p>If you can’t use this website, you can order, ask about ingredients or allergens, or request a menu read aloud by phone at <a href="tel:${SITE.tel1}">${SITE.phone1}</a> or <a href="tel:${SITE.tel2}">${SITE.phone2}</a>.</p>

<h2>Tell us about a problem</h2>
<p>If something on this site is hard to use, or you need information in another format, please tell us what page you were on and what happened. Email <a href="mailto:${SITE.email}?subject=Website%20accessibility">${SITE.email}</a> or call ${SITE.phone1}. We’ll work to fix it and to get you what you need in the meantime.</p>
</div></div>`,
});

/* ---------- 404 and old-URL redirect ---------- */
pages['404.html'] = layout({
  file: '404.html', key: '', noindex: true,
  title: "Page not found | Little Sami's",
  description: "That page couldn't be found. Head to the Little Sami's menu or call (508) 436-4766.",
  body: `<section class="dark page-head"><div class="wrap"><h1>Page not found</h1><p>Sorry, that page doesn’t exist.</p></div></section>
<div class="wrap section"><div class="prose"><p>Try the <a href="menu.html">menu</a>, our <a href="contact.html">contact page</a>, or go back to the <a href="index.html">home page</a>. Or call us at <a href="tel:${SITE.tel1}">${SITE.phone1}</a>.</p></div></div>`,
});
pages['contact-172601.html'] = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Contact | Little Sami's</title><link rel="canonical" href="${SITE.url}/contact.html"><meta http-equiv="refresh" content="0; url=contact.html"><meta name="robots" content="noindex"></head><body><p><a href="contact.html">Contact Little Sami’s</a></p></body></html>
`;

/* ---------- write everything ---------- */
for (const [file, html] of Object.entries(pages)) writeFileSync(file, html);

const sitemapPages = ['', 'menu.html', 'catering.html', 'contact.html', 'privacy.html', 'accessibility.html'];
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
- [Menu](${SITE.url}/menu.html): complete menu with prices
- [Catering](${SITE.url}/catering.html): catering menu coming soon
- [Contact](${SITE.url}/contact.html): phone, email, directions
- [Privacy policy](${SITE.url}/privacy.html)
- [Accessibility](${SITE.url}/accessibility.html)

## Menu categories
${llmMenu}
`);
console.log('Built', Object.keys(pages).length, 'pages');
