/* Little Sami's — site behaviour. No libraries, no tracking, no network calls.
   1. Accessibility preferences panel (saved only in this browser)
   2. "Open now" status
   3. Menu search
   4. Contact form (sent through FormSubmit) */
(function () {
  'use strict';

  var STORE_KEY = 'ls-a11y';
  var DEFAULTS = { size: '0', contrast: 'normal', font: 'standard', spacing: 'normal', links: 'normal', focus: 'normal', motion: 'normal' };
  var root = document.documentElement;

  function load() {
    var saved = null;
    try { saved = JSON.parse(localStorage.getItem(STORE_KEY)); } catch (e) {}
    return Object.assign({}, DEFAULTS, saved || {});
  }
  function save(prefs) { try { localStorage.setItem(STORE_KEY, JSON.stringify(prefs)); } catch (e) {} }
  function apply(prefs) {
    root.setAttribute('data-size', prefs.size);
    root.setAttribute('data-contrast', prefs.contrast === 'high' ? 'high' : 'normal');
    root.setAttribute('data-font', prefs.font === 'easy' ? 'easy' : 'standard');
    root.setAttribute('data-spacing', prefs.spacing === 'roomy' ? 'roomy' : 'normal');
    root.setAttribute('data-links', prefs.links === 'underline' ? 'underline' : 'normal');
    root.setAttribute('data-focus', prefs.focus === 'strong' ? 'strong' : 'normal');
    root.setAttribute('data-motion', prefs.motion === 'reduce' ? 'reduce' : 'normal');
  }

  /* ---------- 1. Accessibility panel ---------- */
  function buildPanel() {
    var prefs = load();
    apply(prefs);

    var iconSvg = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="currentColor"><path d="M12 2a2.2 2.2 0 1 1 0 4.4A2.2 2.2 0 0 1 12 2Zm8 6.2c0 .6-.4 1.1-1 1.2l-4.6.6v3.2l1.9 6.3a1.1 1.1 0 0 1-2.1.6L12 15.6l-2.2 4.5a1.1 1.1 0 0 1-2.1-.6l1.9-6.3V10l-4.6-.6a1.1 1.1 0 0 1 .3-2.2L12 8l7 -.9c.6 0 1 .5 1 1.1Z"/></svg>';

    var toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'a11y-toggle';
    toggle.id = 'a11y-toggle';
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-controls', 'a11y-panel');
    toggle.innerHTML = iconSvg + '<span>Accessibility</span>';

    // A non-modal <dialog popover>: top layer, page stays usable while it is open
    var native = typeof HTMLElement.prototype.showPopover === 'function';
    var panel = document.createElement('dialog');
    panel.className = 'a11y-panel';
    panel.id = 'a11y-panel';
    panel.setAttribute('aria-labelledby', 'a11y-title');
    if (native) panel.setAttribute('popover', 'manual'); else panel.hidden = true;
    function isOpen() { return native ? panel.matches(':popover-open') : !panel.hidden; }

    function seg(name, legend, options) {
      var html = '<fieldset><legend>' + legend + '</legend><div class="seg">';
      options.forEach(function (o) {
        html += '<label><input type="radio" name="a11y-' + name + '" value="' + o[0] + '"><span>' + o[1] + '</span></label>';
      });
      return html + '</div></fieldset>';
    }
    function sw(name, label) {
      return '<fieldset><legend class="visually-hidden">' + label + '</legend><label class="switch"><input type="checkbox" name="a11y-' + name + '"><span>' + label + '</span></label></fieldset>';
    }

    panel.innerHTML =
      '<h2 id="a11y-title">Accessibility preferences</h2>' +
      '<p class="sub">Changes apply right away and are remembered on this device only.</p>' +
      seg('size', 'Text size', [['0', 'Standard'], ['1', 'Large'], ['2', 'Larger'], ['3', 'Largest']]) +
      seg('contrast', 'Colours', [['normal', 'Standard'], ['high', 'High contrast']]) +
      seg('font', 'Font', [['standard', 'Standard'], ['easy', 'Easy-read']]) +
      seg('spacing', 'Text spacing', [['normal', 'Standard'], ['roomy', 'Roomy']]) +
      sw('links', 'Underline all links') +
      sw('focus', 'Stronger focus outline') +
      sw('motion', 'Stop animations and smooth scrolling') +
      '<div class="a11y-actions"><button type="button" id="a11y-reset">Reset to default</button>' +
      '<a href="/accessibility">Accessibility statement</a>' +
      '<button type="button" id="a11y-close">Close</button></div>';

    document.body.appendChild(toggle);
    document.body.appendChild(panel);

    function sync() {
      var p = load();
      panel.querySelectorAll('input[type=radio]').forEach(function (r) {
        var key = r.name.replace('a11y-', '');
        r.checked = String(p[key]) === r.value;
      });
      var map = { links: 'underline', focus: 'strong', motion: 'reduce' };
      Object.keys(map).forEach(function (k) {
        panel.querySelector('input[name="a11y-' + k + '"]').checked = p[k] === map[k];
      });
    }

    panel.addEventListener('change', function (e) {
      var t = e.target;
      var key = t.name.replace('a11y-', '');
      var p = load();
      if (t.type === 'checkbox') {
        var on = { links: 'underline', focus: 'strong', motion: 'reduce' }[key];
        p[key] = t.checked ? on : 'normal';
      } else {
        p[key] = t.value;
      }
      save(p); apply(p);
    });

    function open() {
      sync();
      if (native) panel.showPopover(); else { panel.hidden = false; panel.setAttribute('open', ''); }
      toggle.setAttribute('aria-expanded', 'true');
      var first = panel.querySelector('input:checked') || panel.querySelector('input');
      if (first) first.focus();
    }
    function close(returnFocus) {
      if (native) panel.hidePopover(); else { panel.hidden = true; panel.removeAttribute('open'); }
      toggle.setAttribute('aria-expanded', 'false');
      if (returnFocus !== false) toggle.focus();
    }
    toggle.addEventListener('click', function () { isOpen() ? close() : open(); });
    panel.querySelector('#a11y-close').addEventListener('click', function () { close(); });
    panel.querySelector('#a11y-reset').addEventListener('click', function () {
      save(Object.assign({}, DEFAULTS)); apply(DEFAULTS); sync();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen()) { e.preventDefault(); close(); }
    });
    /* Close when focus leaves the panel and its button (keyboard users tabbing on) */
    document.addEventListener('focusin', function (e) {
      if (isOpen() && !panel.contains(e.target) && e.target !== toggle) close(false);
    });
    /* Footer link opens the same panel */
    document.querySelectorAll('[data-open-a11y]').forEach(function (b) {
      b.addEventListener('click', function () { if (!isOpen()) open(); else panel.querySelector('input').focus(); });
    });
  }

  /* ---------- 2. Open now ---------- */
  // Mon–Sat 11:00–20:30, Sunday closed (America/New_York)
  function initStatus() {
    var els = document.querySelectorAll('[data-status]');
    if (!els.length || !window.Intl) return;
    var parts;
    try {
      parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
    } catch (e) { return; }
    var get = function (t) { return (parts.filter(function (p) { return p.type === t; })[0] || {}).value; };
    var day = get('weekday');
    var mins = (parseInt(get('hour'), 10) % 24) * 60 + parseInt(get('minute'), 10);
    var open = 11 * 60, close = 20 * 60 + 30;
    var isOpen = day !== 'Sun' && mins >= open && mins < close;
    var text;
    if (isOpen) text = 'Open now until 8:30 pm';
    else if (day !== 'Sun' && mins < open) text = 'Closed now. Opens today at 11 am';
    else if (day === 'Sat' || day === 'Sun') text = 'Closed now. Opens Monday at 11 am';
    else text = 'Closed now. Opens tomorrow at 11 am';
    els.forEach(function (el) { el.textContent = text; el.parentNode.setAttribute('data-state', isOpen ? 'open' : 'closed'); });
    var map = { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 0 };
    document.querySelectorAll('[data-day]').forEach(function (li) {
      if (parseInt(li.getAttribute('data-day'), 10) === map[day]) { li.classList.add('today'); li.setAttribute('aria-current', 'date'); }
    });
  }

  /* ---------- 3. Menu search ---------- */
  function initSearch() {
    var input = document.getElementById('menu-search');
    if (!input) return;
    var cats = Array.prototype.slice.call(document.querySelectorAll('.menu-cat'));
    var count = document.getElementById('result-count');
    var none = document.getElementById('no-results');
    var items = Array.prototype.slice.call(document.querySelectorAll('.menu-cat .item'));
    items.forEach(function (li) { li._t = li.textContent.toLowerCase(); });
    function run() {
      var q = input.value.trim().toLowerCase();
      var terms = q.split(/\s+/).filter(Boolean);
      var shown = 0;
      items.forEach(function (li) {
        var ok = terms.every(function (t) { return li._t.indexOf(t) !== -1; });
        li.hidden = !ok; if (ok) shown++;
      });
      cats.forEach(function (c) {
        var any = c.querySelector('.item:not([hidden])');
        c.hidden = !any;
        c.querySelectorAll('.menu-group').forEach(function (g) { g.hidden = !g.querySelector('.item:not([hidden])'); });
      });
      none.hidden = shown !== 0;
      count.textContent = q ? (shown + (shown === 1 ? ' item matches' : ' items match') + ' “' + input.value.trim() + '”') : '';
    }
    input.addEventListener('input', run);
    input.form && input.form.addEventListener('submit', function (e) { e.preventDefault(); });
  }

  /* ---------- 3b. Menu: mark the section in view in the section list ---------- */
  function initSpy() {
    var nav = document.querySelector('.menu-nav');
    if (!nav || !('IntersectionObserver' in window)) return;
    var links = {};
    nav.querySelectorAll('a').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting || !links[e.target.id]) return;
        Object.keys(links).forEach(function (k) { links[k].removeAttribute('aria-current'); });
        links[e.target.id].setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-15% 0px -75% 0px' });
    document.querySelectorAll('.menu-cat').forEach(function (s) { io.observe(s); });
  }

  /* ---------- 4. Contact form -> FormSubmit (formsubmit.co), emailed to the restaurant ---------- */
  function initForm() {
    var form = document.getElementById('contact-form');
    var status = document.getElementById('form-status');
    if (!form || !status) return;
    function say(msg, kind) {
      status.textContent = msg;
      status.className = 'form-status ' + (kind || '');
      status.focus();
    }
    if (/[?&]sent=1/.test(window.location.search)) {
      say('Message sent. We’ll reply by email.', 'ok');
    }
    form.addEventListener('submit', function (e) {
      var url = form.getAttribute('data-ajax');
      if (!window.fetch || !window.FormData || !url) return; // no JS fetch: normal form post
      e.preventDefault();
      if (form.elements._honey && form.elements._honey.value) return; // spam trap
      var btn = document.getElementById('form-send');
      var label = btn.textContent;
      btn.disabled = true; btn.textContent = 'Sending…';
      fetch(url, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) })
        .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); })
        .then(function (res) {
          if (res.ok && (res.d.success === true || res.d.success === 'true')) {
            form.reset();
            say('Message sent. We’ll reply by email.', 'ok');
          } else { throw new Error('send failed'); }
        })
        .catch(function () {
          say('Message not sent. Call (508) 436-4766 or email littlesamis@outlook.com instead.', 'error');
        })
        .then(function () { btn.disabled = false; btn.textContent = label; });
    });
  }

  /* ---------- 5. Google map: loads only when asked ---------- */
  function initMap() {
    document.querySelectorAll('[data-map-src]').forEach(function (box) {
      var btn = box.querySelector('[data-load-map]');
      if (!btn) return;
      btn.addEventListener('click', function () {
        var f = document.createElement('iframe');
        f.src = box.getAttribute('data-map-src');
        f.title = box.getAttribute('data-map-title');
        f.loading = 'lazy';
        f.referrerPolicy = 'no-referrer-when-downgrade';
        f.allowFullscreen = true;
        box.innerHTML = '';
        box.classList.add('loaded');
        box.appendChild(f);
        f.focus();
      });
    });
  }

  function init() { buildPanel(); initStatus(); initSearch(); initSpy(); initForm(); initMap(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
