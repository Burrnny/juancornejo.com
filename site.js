/* juancornejo.com — idioma, carruseles de capturas y apariciones al hacer scroll */
(function () {
  'use strict';

  // Anti-clickjacking: GitHub Pages no permite cabeceras, así que es el mejor esfuerzo en cliente.
  try { if (window.top !== window.self) { window.top.location = window.self.location; } } catch (e) {}

  const root = document.documentElement;
  root.classList.add('js');
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- idioma ----------
     El español vive en el HTML y se captura al cargar; el inglés se define aquí. */
  const I18N = { es: {}, en: {
    'meta.title': 'Juan Cornejo · Apps for real businesses',
    'meta.desc': 'I design and build complete app systems for businesses in Mexico and the US: the app your customers see, the app your team runs on and the server that connects them.',

    'nav.skip': 'Skip to the work',
    'nav.work': 'Work', 'nav.process': 'How I work', 'nav.contact': 'Contact', 'nav.cta': 'Write to me',

    'hero.p1': 'Native apps for iPhone, iPad and Android',
    'hero.p2': 'Businesses in Mexico and the US',
    'hero.h1': 'Apps real businesses use every day.',
    'hero.sub': 'I design and build complete systems: the app your customers see, the app your team runs on, and the server that connects them.',
    'hero.cta1': 'Let’s talk about your app', 'hero.cta2': 'See the work',
    'hero.ca.t': '11 native apps',
    'hero.cb.t': 'In daily use', 'hero.cb.s': 'El Compa · 2 locations',

    'idx.eyebrow': 'Portfolio',
    'idx.h2': 'Seven projects, <span class="dim">eleven apps.</span>',
    'idx.mg': 'Barbershop', 'idx.sm': 'Italian restaurant', 'idx.sb': 'Home cleaning', 'idx.ec': 'Taquerías',
    'idx.ha': 'Aesthetics spa', 'idx.ho': 'Hours and billing', 'idx.bj': 'Strategy trainer',

    'bd.eyebrow': 'What I build',
    'bd.h2': 'A complete system, <span class="dim">not just an app.</span>',
    'bd.t1t': 'Your customers’ app', 'bd.t1d': 'They book, order, pay and earn points from their phone.',
    'bd.t2t': 'Your team’s app', 'bd.t2d': 'Schedule, inventory, payments and cash closes on iPhone, iPad or Android.',
    'bd.t3t': 'The server that connects them', 'bd.t3d': 'Data lives in one place and everyone sees only what they should.',
    'bd.t4t': 'Published and running', 'bd.t4d': 'Your app in the store and in use, with notifications and support.',

    'pj.eyebrow': 'Work',
    'pj.h2': 'Every project, <span class="dim">up close.</span>',
    'pj.note': 'All screenshots use sample data: they don’t show any business’s or customer’s real information.',

    'ui.client': 'Customer app', 'ui.business': 'Business app',
    'ui.seen': 'what your customers see', 'ui.runs': 'what the business runs on',
    'ui.appstore': 'On the App Store', 'ui.dev': 'In development', 'ui.bilingual': 'Spanish + English',

    /* Magnate */
    'mg.kicker': 'Barbershop · Tlaxcalancingo, Puebla, Mexico',
    'mg.pitch': 'Two apps for a barbershop: clients book, join the waitlist and earn points; the business checks out, closes the register and runs its team from an iPhone or the front-desk iPad.',
    'mg.chip1': 'iPhone, iPad and Android',
    'mg.a1': 'Clients book, move or cancel, tap “I’m here” or “running late”, repeat their usual service and earn points and rewards.',
    'mg.a2': 'Agenda, tickets, approvals, cash closes, inventory, catalog and prices, and the team, by role; on iPad, a front desk with agenda, sales and register.',
    'mg.f1': 'Waitlist: clients hear when a slot opens.',
    'mg.f2': 'Elite membership with services included every month.',
    'mg.f3': 'An agenda showing who paid, who didn’t show and who’s in the chair.',
    'mg.f4': 'Weekly close with each barber’s commission.',

    /* San Marco */
    'sm.kicker': 'Italian restaurant · Atlixco, Puebla, Mexico',
    'sm.pitch': 'A loyalty program turned into a game — a level tower, a roulette and a photo puzzle — plus reservations with live negotiation and an operations panel the restaurant runs on iPad.',
    'sm.chip1': '2 iOS apps', 'sm.chip3': 'iPhone and iPad',
    'sm.a1': 'Digital menu, reservations and takeout, points for visits and spending, level rewards, roulette and puzzle.',
    'sm.a2': 'Live table map, counter-offer reservations, coupon scanner, push campaigns and staff accounts with 14 permissions.',
    'sm.f1': '15-level tower: every visit earns points.',
    'sm.f2': 'Bronze, Silver and Gold roulette; the server picks the prize.',
    'sm.f3': 'A 15-piece photo puzzle that rewards wine.',
    'sm.f4': 'Reservations with a counter-offer of time or area.',
    'sm.c1': 'what your diners see', 'sm.c2': 'tables, coupons and reservations',

    /* ShineBright */
    'sb.kicker': 'Home cleaning · Los Angeles, US',
    'sb.pitch': 'Two native apps on a custom design system: clients book, negotiate their quote, pay and chat; the business runs schedule, CRM, coupons and metrics.',
    'sb.chip1': '2 iOS apps',
    'sb.a1': 'Multi-step booking, negotiable quotes, Zelle payment with receipt, live chat and a loyalty pass.',
    'sb.a2': 'Today’s schedule, calendar with blocked slots, CRM with notes, coupons, payment confirmation, push broadcasts and metrics.',
    'sb.f1': 'Quotes the client accepts with one tap.',
    'sb.f2': 'Payments with receipt and business confirmation.',
    'sb.f3': 'Recurring cleanings that re-book themselves.',
    'sb.f4': 'Reminders the evening before and the morning of every visit.',

    /* El Compa */
    'ec.kicker': 'Taquerías · 2 locations · Puebla, Mexico',
    'ec.pitch': 'The owner runs everything from an iPhone; branch managers work from Android. Traffic-light inventory, weekly payroll and cash closes, with the server as the single source of truth.',
    'ec.chip1': 'Native iOS + Android', 'ec.chip2': 'In production · daily use',
    'ec.k1': 'Owner app · iOS', 'ec.k2': 'Manager app · Android',
    'ec.a1': 'Six-level traffic-light inventory, weekly payroll, employees and vacations, suppliers and cash closes with charts.',
    'ec.a2': 'Daily inventory capture inside time windows, payment submission and reports to the owner.',
    'ec.f1': 'Stock traffic light per product and per location.',
    'ec.f2': 'Time comes from the server, not the phone.',
    'ec.f3': 'Every Sunday payroll closes and stays audited.',
    'ec.f4': 'What happens at a location reaches the owner right away.',
    'ec.c1': 'iOS · the owner', 'ec.c2': 'Android · branch managers',

    /* Harli Studio */
    'ha.kicker': 'Aesthetics spa · San Andrés Cholula, Puebla, Mexico',
    'ha.pitch': 'The spa’s schedule, clients, packages and payments in one app, with one view for the manager and another for the front-desk lead.',
    'ha.chip1': 'iPhone and iPad',
    'ha.a1': 'Daily appointments, clients with their history, session packages and payments with weekly and monthly closes.',
    'ha.f1': 'Manager and front-desk roles.',
    'ha.f2': 'Session packages, with the session number on each appointment.',
    'ha.f3': 'Keeps working without internet.',
    'ha.f4': 'On iPad, list and detail side by side.',
    'ha.c1': 'Today’s appointments', 'ha.c2': 'Packages and services',

    /* Horalia */
    'ho.kicker': 'Hours and billing · iPhone',
    'ho.pitch': 'Track the hours you work for each family, see what you’re owed and close the tab with a receipt you can share. Everything is stored in your own iCloud account.',
    'ho.k1': 'For people who work by the hour',
    'ho.a1': 'A rate per family, night shifts, multi-day jobs and a numbered receipt shared as a PDF.',
    'ho.f1': 'What each family owes you, at a glance.',
    'ho.f2': 'Calendar with upcoming entries and errands.',
    'ho.f3': 'Inventory with its own close and photos of receipts.',
    'ho.f4': 'Everything in your iCloud: no server, no account, no ads.',
    'ho.link': 'See Horalia’s page',
    'ho.c1': 'What’s pending', 'ho.c2': 'Log activity', 'ho.c3': 'Shareable receipt',

    /* Escuela de Blackjack */
    'bj.kicker': 'Strategy trainer · iPhone and iPad',
    'bj.name': 'Blackjack School',
    'bj.pitch': 'Perfect strategy for five blackjack variants, with the why behind every play. No money, no betting and no ads.',
    'bj.chip1': 'iPhone and iPad',
    'bj.f1': 'Five blackjack variants.', 'bj.f2': 'The why behind every play.',
    'bj.f3': 'No money and no betting.', 'bj.f4': 'No ads.',
    'bj.link': 'See the app’s page',
    'bj.c1': 'Practice', 'bj.c2': 'Ideal strategy', 'bj.c3': 'Probability lab',

    /* Cómo trabajo */
    'pr.eyebrow': 'How I work',
    'pr.h2': 'From your business <span class="dim">to the store.</span>',
    'pr.s1t': 'Discovery inside your business', 'pr.s1d': 'I sit with the owner and their real operation: tips, capture windows, tables that merge, POS receipts. The app’s rules come from there, not from a template.',
    'pr.s2t': 'Pricing that fits your business', 'pr.s2d': 'Every project is quoted to fit your business and your real needs, with no inflated packages and no features you’ll never use.',
    'pr.s3t': 'Real quality, real usefulness', 'pr.s3d': 'Native, fast apps your team and your customers use every day because they actually help.',
    'pr.s4t': 'More than you imagined', 'pr.s4d': 'I’ll propose features you hadn’t imagined — a puzzle that rewards wine, a traffic-light inventory, a payroll that closes itself — so your app delivers more than you asked for.',
    'pr.s5t': 'Published and running', 'pr.s5d': 'Your app in the store, with notifications and support. The deliverable isn’t a file: it’s your business running on its app.',

    /* Contacto */
    'ct.eyebrow': 'Contact',
    'ct.h2': 'Does your business need <span class="dim">its own app?</span>',
    'ct.p': 'Tell me what your business does and I’ll propose what its system could look like, no strings attached, in your language.',
    'ct.cta': 'Write to me',
    'ft.made': '© 2026 Juan Cornejo — handmade, like everything above.'
  } };

  const textEls = () => document.querySelectorAll('[data-i18n]');

  function captureSpanish() {
    textEls().forEach(el => { I18N.es[el.getAttribute('data-i18n')] = el.innerHTML; });
    I18N.es['meta.title'] = document.title;
    const md = document.querySelector('meta[name="description"]');
    I18N.es['meta.desc'] = md ? md.getAttribute('content') : '';
    document.querySelectorAll('img[data-alt-en]').forEach(im => im.setAttribute('data-alt-es', im.alt));
  }

  function setLang(lang) {
    root.lang = lang;
    try { localStorage.setItem('resume-lang', lang); } catch (e) {}
    const dict = I18N[lang];
    textEls().forEach(el => {
      const k = el.getAttribute('data-i18n');
      if (dict[k] !== undefined) el.innerHTML = dict[k];
    });
    // Las apps bilingües cambian sus capturas con la página.
    document.querySelectorAll('img[data-lang-src]').forEach(im => {
      const src = im.getAttribute('data-lang-src').replace('{lang}', lang);
      if (im.getAttribute('src') !== src) im.setAttribute('src', src);
    });
    document.querySelectorAll('img[data-alt-en]').forEach(im => {
      im.alt = im.getAttribute(lang === 'en' ? 'data-alt-en' : 'data-alt-es') || im.alt;
    });
    if (dict['meta.title']) document.title = dict['meta.title'];
    const md = document.querySelector('meta[name="description"]');
    if (md && dict['meta.desc']) md.setAttribute('content', dict['meta.desc']);
    document.querySelectorAll('[data-lang-btn]').forEach(b =>
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang-btn') === lang)));
  }

  /* ---------- carruseles dentro de los teléfonos ----------
     Solo giran mientras se ven y nunca si el sistema pide menos movimiento. */
  function initCarousels() {
    const screens = Array.from(document.querySelectorAll('.phone__screen'));
    screens.forEach(screen => {
      const first = screen.querySelector('img');
      if (first) first.classList.add('on');
      screen.querySelectorAll('img').forEach(img => img.addEventListener('error', () => {
        const wasOn = img.classList.contains('on');
        img.remove();
        const left = screen.querySelector('img');
        if (wasOn && left) left.classList.add('on');
      }));
    });
    if (reduceMotion || !('IntersectionObserver' in window)) return;
    const visible = new Set();
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) visible.add(e.target); else visible.delete(e.target);
    }), { threshold: 0.35 });
    screens.filter(s => s.querySelectorAll('img').length > 1).forEach(s => io.observe(s));
    setInterval(() => {
      if (document.hidden) return;
      visible.forEach(screen => {
        const imgs = Array.from(screen.querySelectorAll('img'));
        if (imgs.length < 2) return;
        const i = imgs.findIndex(im => im.classList.contains('on'));
        imgs.forEach(im => im.classList.remove('on'));
        imgs[(i + 1) % imgs.length].classList.add('on');
      });
    }, 3600);
  }

  /* ---------- apariciones ---------- */
  function initReveals() {
    const items = document.querySelectorAll('.rv');
    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach(el => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(el => io.observe(el));
  }

  captureSpanish();
  let saved = 'es';
  try { saved = localStorage.getItem('resume-lang') || 'es'; } catch (e) {}
  if (saved !== 'es' && saved !== 'en') saved = 'es';
  if (saved !== 'es') setLang(saved);
  document.querySelectorAll('[data-lang-btn]').forEach(b =>
    b.addEventListener('click', () => setLang(b.getAttribute('data-lang-btn'))));
  initCarousels();
  initReveals();
})();
