/* ==========================================================================
   Damien Tillard — Site vitrine · script.js
   JavaScript vanilla, sans dépendance ni appel réseau.
   Stockage : uniquement localStorage "theme" et "lang" (confort d'affichage,
   jamais transmis, aucun cookie).

   Ce fichier est chargé dans le <head> : la partie 1 s'exécute tout de suite
   (pas de flash de thème), le reste attend que le DOM soit prêt.
   ========================================================================== */

/* 1. THÈME : appliqué avant l'affichage ---------------------------------- */
(function applyStoredTheme() {
  try {
    var stored = localStorage.getItem('theme');
    if (stored === 'light' || stored === 'dark') {
      document.documentElement.setAttribute('data-theme', stored);
    }
  } catch (e) { /* stockage indisponible (navigation privée stricte) : on suit le système */ }
})();

(function () {
  'use strict';

  /* 2. TRADUCTIONS ----------------------------------------------------------
     Le français est écrit directement dans index.html (lisible sans JS).
     Il est relu depuis le DOM au chargement : une seule source pour le FR.
     Ci-dessous, uniquement l'anglais (+ quelques messages dynamiques FR). */
  var EXTRA_FR = {
    'lang.announce': 'Site affiché en français',
    'theme.announceDark': 'Mode sombre activé',
    'theme.announceLight': 'Mode clair activé',
    'theme.announceAuto': 'Thème automatique : réglage de l\'appareil'
  };

  var EN = {
    'meta.title': 'Damien Tillard · Senior Product Designer — Business & industrial field applications',
    'meta.description': 'Senior Product Designer specialised in business and industrial field applications: discovery, coded prototyping, design systems and developer handoff.',
    'skip': 'Skip to main content',
    'wip.title': 'Work in progress',
    'hero.kicker': 'Senior Product Designer',
    'hero.srName': 'Damien Tillard, Senior Product Designer: ',
    'hero.processBtn': 'See my process',
    'proc.aria': "Process diagram in 5 steps. 1 Field research: one-to-one interviews, group sessions, surveys, then AI analysis (Gemini and Claude) that produces the prompt sent to Claude. 2 Design: Figma (hands-on design) and Claude (AI design) back and forth, fed by the analysis. 3 Coded prototype: Claude to GitHub, then Netlify. 4 User testing, whose feedback goes back to the AI analysis. After the analysis: if feedback is good, step 5; otherwise, back to design with a new prompt. 5 Handoff to developers and the PO: user stories, acceptance criteria, final Figma design.",
    'proc.stararia': "Star view: Claude and Gemini at the centre, linked to every step of the process; Figma is highlighted.",
    'proc.s1': "01 · FIELD &amp; ANALYSIS",
    'proc.s2': "Field research",
    'proc.s3': "One-to-one interviews",
    'proc.s4': "Group sessions",
    'proc.s5': "Surveys",
    'proc.s6': "AI analysis",
    'proc.s7': "feedback synthesis",
    'proc.s8': "Feedback",
    'proc.s9': "OK?",
    'proc.s10': "no · prompt",
    'proc.s11': "yes: approved",
    'proc.s12': "Dev &amp; PO handoff",
    'proc.s13': "Acceptance criteria",
    'proc.s14': "Final Figma design",
    'proc.s15': "Updated prototype",
    'proc.s16': "test feedback → AI analysis",
    'proc.s17': "03 · CODED PROTOTYPE",
    'proc.s18': "05 · HANDOFF",
    'proc.s19': "(hands-on design)",
    'proc.s20': "Screens, prototype",
    'proc.s21': "(AI design)",
    'proc.s22': "User flows, iterations",
    'proc.s23': "code generation",
    'proc.s24': "Versioned code",
    'proc.s25': "Deployed",
    'proc.s26': "the same day",
    'proc.s27': "with users, on site",
    'proc.s28': "AI at the heart of every step",
    'proc.s29': "hands-on &amp; AI design",
    'proc.m1n': "01 · Field research",
    'proc.m1t': "User research",
    'proc.m1p': "One-to-one interviews · group sessions · surveys",
    'proc.m2n': "AI analysis",
    'proc.m2p': "Field feedback synthesis",
    'proc.m2c': "Feedback OK? <em>YES</em> → step 05 · no → design (prompt)",
    'proc.m3a': "hands-on design",
    'proc.m3b': "AI design",
    'proc.m4n': "03 · Coded prototype",
    'proc.m4p': "Versioned code, deployed the same day",
    'proc.m5t': "On-site user testing",
    'proc.m5c': "↺ feedback goes back to the AI analysis",
    'proc.m6n': "05 · Handoff",
    'proc.m6t': "Dev &amp; PO handoff",
    'proc.m6p': "User stories, acceptance criteria, final Figma design, updated prototype",
    'wip.text': 'I\u2019m evolving this site like a product: test, learn, iterate.',
    'brand.label': 'Damien Tillard, back to top',
    'nav.label': 'Main navigation',
    'nav.about': 'About',
    'nav.cases': 'Projects',
    'nav.approach': 'Approach',
    'nav.contact': 'Contact',
    'lang.group': 'Site language',
    'totop.label': 'Back to top',
    'theme.group': 'Display theme',
    'theme.light': 'Light theme',
    'theme.dark': 'Dark theme',
    'theme.auto': 'Automatic theme (device setting)',
    'cta.cvShort': 'CV (PDF)',
    'cta.cvHeader': 'CV',
    'cta.cvTitle': 'Download my CV',
    'cta.cases': 'View projects',
    'cta.cv': 'Download my CV (PDF, in French)',

    'hero.eyebrow': 'Product Design · UX Research · Coded prototyping',
    'hero.role': 'Senior Product Designer — Business &amp; industrial field applications',
    'hero.lead': 'From workshops with domain experts to coded prototypes tested by real users, all the way to specs ready for development.',
    'hero.statement': 'Business tools shaped <em>in the field</em>, prototyped <em>in code</em>.',
    'hero.illus.alt': 'Illustration: a field notebook turning into a wireframe, then into an app screen tested on site.',
    'hero.illus.note': '5 m up…',
    'hero.illus.s1': '01 · Field',
    'hero.illus.s2': '02 · Structure',
    'hero.illus.s3': '03 · Code',
    'hero.illus.s3b': 'tested on site',
    'hero.metaLabel': 'Location and availability',
    'hero.location': 'Bordeaux, France · open to hybrid / remote',
    'hero.availability': 'Currently on assignment · 1-month notice',

    'kpi.exp.label': 'of experience: 16 years in industry, 4 years in product design',
    'kpi.exp.value': '20 yrs',
    'kpi.users.label': 'inspectors targeted by the applications I design',
    'kpi.score.label': 'overall score in field testing (15 testers, Prisme Élec Mobile)',
    'kpi.intent.label': 'intention to use in the same test',

    'about.title': 'Dual expertise: the <em>industrial field</em> and <em>product</em>',
    'about.lead': 'An electrical technician by training, I spent 16 years in industry before moving into product design. I speak the language of domain experts as well as developers, which is how I turn field constraints into usable interfaces.',
    'about.field.title': '16 years in industrial operations',
    'about.field.1': 'Automation and electrical technician, then technical lead for automation, industrial IT and electrical engineering in industry.',
    'about.field.2': 'Designed industrial HMIs for operators and maintenance technicians: clear real-time information, fewer handling errors.',
    'about.field.3': 'Led production line upgrades (requirements, specifications, suppliers, acceptance), budget, failure analysis and OEE optimisation.',
    'about.field.4': 'Real-time troubleshooting on production lines: a close understanding of operators’ pain points, the foundation of my user research.',
    'about.design.kicker': 'Since 2022',
    'about.design.title': '4 years in Product Design',
    'about.design.1': 'Designing B2B regulatory inspection applications for around 4,500 inspectors: two in production (still evolving), two in field testing, one in design.',
    'about.design.2': '<strong>Discovery</strong>: workshops with inspectors/engineers, technical leads and domain managers; personas, journeys and business rules that feed the product owners’ user stories.',
    'about.design.3': '<strong>Coded prototyping</strong>: PWA prototypes and web apps tested in the field, cutting validation from several weeks to a few days.',
    'about.design.4': '<strong>Design systems &amp; handoff</strong>: consistency across five products, accessibility, acceptance testing with offshore lead developers, refinement in French and English.',

    'cases.title': 'Three domains, <em>five applications</em>',
    'cases.lead': 'Regulatory inspection applications used by around 4,500 inspectors, from understanding the domain to handing off to development. One project per domain, plus two freelance websites and an exploration.',
    'cases.note': 'Screenshots and examples shown with fictitious data · no personal data.',
    'proj.more': 'View the project',
    'proj.soon': 'In preparation',
    'proj.elec.domain': 'Electrical domain',
    'proj.elec.title': 'Touchscreen PC app &amp; companion app',
    'proj.elec.apps': 'Prisme Élec and Élec Mobile: the inspection app in production and its smartphone companion',
    'proj.elec.result': '<strong>4.83/5</strong> and 0% UX blockers with 15 field testers',
    'proj.elec.tags': 'Production updates · Mobile discovery · PWA · Field testing',
    'proj.meca.domain': 'Mechanical domain',
    'proj.meca.title': 'Touchscreen PC app &amp; companion app',
    'proj.meca.apps': 'Prisme Méca and Méca Mobile: the inspection app in production and its smartphone companion',
    'proj.meca.result': '<strong>~1,500</strong> inspectors and a design system shared across Prisme apps',
    'proj.meca.tags': 'Production updates · Figma design system · Workshops',
    'proj.pression.domain': 'Pressure domain',
    'proj.pression.title': 'Touchscreen PC app',
    'proj.pression.apps': 'Prisme Pression: a new app, from requirements document to coded prototype',
    'proj.pression.result': '<strong>180</strong> iterations, in testing with 30 users',
    'proj.pression.tags': 'Discovery · Coded prototype · Claude · Figma API',
    'proj.x1.domain': 'Exploration',
    'proj.x1.title': 'Consumer UX concept',
    'proj.x1.apps': 'A UX evolution of a well-known app, to show the visual side of my work.',
    'proj.x1.tags': 'Concept · Interface · Animated prototype',
    'proj.x2.domain': 'Freelance',
    'proj.x2.title': 'Béranger Tillard, photographer',
    'proj.x2.apps': 'Showcase website for a concert photographer, official photographer for RTL2. Designed and built as a freelancer, between my internship and joining Apave.',
    'proj.x2.tags': 'Showcase site · Figma mock-ups · Front-end build',
    'proj.x2.soon': 'Page in preparation',
    'proj.x3.domain': 'Freelance',
    'proj.x3.title': 'Maison Spectre, photographer',
    'proj.x3.apps': 'Website for Pierre Wetzel, a concert photographer whose signature is wet plate collodion. Designed and built as a freelancer.',
    'proj.x3.tags': 'Showcase site · Figma mock-ups · Front-end build',
    'proj.others': 'Other projects',
    'proj.elec.state': 'PC app in production · companion validated, in the backlog',
    'proj.meca.state': 'PC app in production · companion in preparation',
    'proj.pression.state': 'Coded prototype in field testing · 2026',

    'approach.title': 'Approach <em>&amp;</em> tooling',
    'approach.lead': 'Validate early with users, prototype in real conditions, and give developers an unambiguous foundation.',
    'approach.a.title': 'Field &amp; Discovery',
    'approach.a.text': 'Workshops and interviews with inspectors/engineers, technical leads and domain managers. Qualitative tests in the moment and quantitative follow-ups, with AI-assisted feedback synthesis.',
    'approach.a.t2': 'User testing',
    'approach.a.t3': 'Co-design',
    'approach.b.title': 'Prototyping &amp; Code',
    'approach.b.text': 'From Figma concept to coded prototype (PWA, web app) that users handle on their own device. Generative AI speeds up production; changes go live the same day.',
    'approach.c.title': 'Systems &amp; Dev handoff',
    'approach.c.text': 'A Figma design system built on variables, shared across products and mindful of accessibility. Business rules, user stories and acceptance criteria ready for refinement, with acceptance testing alongside development teams.',
    'approach.c.t2': 'Accessibility',

    'recos.rail': 'Recommendations',
    'sidenav.label': 'Page contents',
    'nav.recosShort': 'Reviews',
    'recos.title': 'What <em>the teams</em> say',
    'recos.note': '<strong>Under construction:</strong> the testimonials below are fictitious examples, until my colleagues’ real recommendations come in.',
    'recos.badge': 'Fictitious example',
    'recos.1.q': '“Damien comes to refinement with a prototype that already answers the questions we were about to ask. User stories are quicker to write and easier to defend.”',
    'recos.1.a': 'Product Owner, inspection apps',
    'recos.2.q': '“He comes out into the field, listens to inspectors, and it shows in the app: the screens speak our language.”',
    'recos.2.a': 'Technical referent, business domain',
    'recos.3.q': '“Complete mockups, every state covered, and an up-to-date design system: we build without guessing.”',
    'recos.3.a': 'Lead developer',

    'contact.title': 'Let’s talk about your <em>project</em>',
    'contact.lead': 'Working on a business or field application? Message me on LinkedIn, I reply personally.',
    'contact.cta': 'Contact me',
    'a11y.linkedinNewTab': '(on LinkedIn, opens in a new tab)',
    'contact.cv': 'CV (PDF, in French)',
    'contact.cvPrint': 'Printable CV (PDF, in French)',
    'a11y.newTab': '(opens in a new tab)',

    'footer.legal': 'Legal notice &amp; Privacy',
    'footer.a11y': 'Accessibility statement',
    'dialog.close': 'Close',

    'legal.title': 'Legal notice &amp; Privacy',
    'legal.publisher.title': 'Publisher',
    'legal.publisher.text': 'Damien Tillard, independent Product Designer, Bordeaux (France). Contact: via message on <a href="https://www.linkedin.com/in/damien-tillard" rel="noopener noreferrer" target="_blank">LinkedIn</a>. Publication director: Damien Tillard.',
    'legal.host.title': 'Hosting',
    'legal.host.text': 'Netlify, Inc., 101 2nd Street, San Francisco, CA 94105, United States.',
    'legal.privacy.title': 'Privacy: no data collected',
    'legal.privacy.1': 'This site <strong>collects no personal data</strong>.',
    'legal.privacy.2': 'No cookies, no analytics, no scripts or fonts loaded from third-party services, no forms.',
    'legal.privacy.3': 'Only <strong>technical local storage</strong> is used, in your browser: <code>theme</code> (light or dark) and <code>lang</code> (French or English). These two values never leave your device; you can clear them at any time in your browser settings.',
    'legal.privacy.4': 'Like any host, Netlify may keep technical logs (including IP addresses) for security and service operation, under its own privacy policy.',
    'legal.privacy.5': 'If you write to me, your message is only used to reply to you and is neither shared nor reused.',
    'legal.rights.title': 'Your rights',
    'legal.rights.text': 'Under the GDPR, you can exercise your rights of access, rectification and erasure by writing to the address above, and lodge a complaint with the CNIL (French data protection authority).',
    'legal.ip.title': 'Intellectual property',
    'legal.ip.text': 'The texts and visuals on this site belong to Damien Tillard unless stated otherwise. Screenshots and examples in the case studies use fictitious data and contain no personal or confidential data.',

    'a11y.title': 'Accessibility statement',
    'a11y.intro': 'This personal site aims to conform to WCAG 2.1 level AA, following the principles of the French RGAA.',
    'a11y.status.title': 'Compliance status',
    'a11y.status.text': 'Self-assessment carried out by the author in December 2026, with no external audit to date. Downloadable PDF documents are not covered by this assessment.',
    'a11y.measures.title': 'Measures in place',
    'a11y.m1': 'Semantic HTML structure and consistent heading hierarchy.',
    'a11y.m2': 'Skip link to the main content and full keyboard navigation, with visible focus.',
    'a11y.m3': 'Contrast of at least 4.5:1 for text and 3:1 for components, in both light and dark modes.',
    'a11y.m4': 'Theme and language buttons announce their state; language and theme changes are announced to screen readers.',
    'a11y.m5': 'Modal dialogs keep focus and close with the Escape key.',
    'a11y.m6': 'The system “reduce motion” setting is respected.',
    'a11y.contact.title': 'Report an issue',
    'a11y.contact.text': 'If any content is inaccessible to you, message me on <a href="https://www.linkedin.com/in/damien-tillard" rel="noopener noreferrer" target="_blank">LinkedIn</a>: I will reply and provide the information in another format.',

    'lang.announce': 'Site now displayed in English',
    'theme.announceDark': 'Dark mode on',
    'theme.announceLight': 'Light mode on',
    'theme.announceAuto': 'Automatic theme: device setting'
  };

  // Traductions des pages d'études de cas (cases-en.js, chargé avant ce fichier)
  if (window.SITE_EN) {
    Object.keys(window.SITE_EN).forEach(function (k) { EN[k] = window.SITE_EN[k]; });
  }

  var root = document.documentElement;
  var FR = {};
  var currentLang = 'fr';

  function store(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* ignoré */ }
  }
  function read(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }

  function announce(message) {
    var region = document.getElementById('announcer');
    if (!region) return;
    region.textContent = '';
    // Léger délai pour que les lecteurs d'écran détectent le changement
    window.setTimeout(function () { region.textContent = message; }, 60);
  }

  function t(key) {
    var dict = currentLang === 'en' ? EN : FR;
    return dict[key] != null ? dict[key] : (FR[key] != null ? FR[key] : key);
  }

  /* Relit le texte français présent dans le HTML (source unique) */
  function captureFrench() {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      FR[el.getAttribute('data-i18n')] = el.innerHTML.trim();
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      parseAttrMap(el).forEach(function (pair) {
        if (FR[pair.key] == null) FR[pair.key] = el.getAttribute(pair.attr) || '';
      });
    });
    Object.keys(EXTRA_FR).forEach(function (k) { if (FR[k] == null) FR[k] = EXTRA_FR[k]; });
  }

  function parseAttrMap(el) {
    return el.getAttribute('data-i18n-attr').split(',').map(function (part) {
      var bits = part.split(':');
      return { attr: bits[0].trim(), key: bits[1].trim() };
    });
  }

  /* 3. LANGUE ------------------------------------------------------------ */
  function setLang(lang, opts) {
    currentLang = lang === 'en' ? 'en' : 'fr';
    root.setAttribute('lang', currentLang);

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var value = t(key);
      // <title> n'accepte que du texte
      if (el.tagName === 'TITLE') { document.title = decode(value); }
      else { el.innerHTML = value; }
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      parseAttrMap(el).forEach(function (pair) {
        el.setAttribute(pair.attr, decode(t(pair.key)));
      });
    });
    document.querySelectorAll('[data-lang]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === currentLang));
    });

    if (opts && opts.persist) store('lang', currentLang);
    if (opts && opts.announce) announce(t('lang.announce'));
  }

  // Convertit les entités HTML (&amp;) pour les attributs et le titre
  var decoder = document.createElement('textarea');
  function decode(html) {
    decoder.innerHTML = html;
    return decoder.value;
  }

  /* 4. THÈME ------------------------------------------------------------- */
  // Priorité : choix manuel > réglage du navigateur / système > sombre par défaut
  var lightQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: light)') : null;

  function effectiveTheme() {
    var forced = root.getAttribute('data-theme');
    if (forced === 'light' || forced === 'dark') return forced;
    return lightQuery && lightQuery.matches ? 'light' : 'dark';
  }

  // Mode choisi : 'light', 'dark' ou 'auto' (suit l'appareil, rien n'est mémorisé)
  function themeMode() {
    var forced = root.getAttribute('data-theme');
    return forced === 'light' || forced === 'dark' ? forced : 'auto';
  }

  function syncThemeButton() {
    var mode = themeMode();
    document.querySelectorAll('[data-theme-opt]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-theme-opt') === mode));
    });
  }

  function setTheme(mode) {
    if (mode === 'light' || mode === 'dark') {
      root.setAttribute('data-theme', mode);
      store('theme', mode);
    } else {
      root.removeAttribute('data-theme');
      try { localStorage.removeItem('theme'); } catch (e) { /* ignoré */ }
    }
    syncThemeButton();
    announce(t(mode === 'dark' ? 'theme.announceDark' : mode === 'light' ? 'theme.announceLight' : 'theme.announceAuto'));
  }

  /* 5. MODALES (<dialog> natif : focus piégé et Échap gérés par le navigateur) */
  var lastTrigger = null;

  function openDialog(id, trigger) {
    var dialog = document.getElementById(id);
    if (!dialog || typeof dialog.showModal !== 'function') return;
    lastTrigger = trigger;
    dialog.showModal();
    document.body.classList.add('has-dialog');
    var closeBtn = dialog.querySelector('[data-dialog-close]');
    if (closeBtn) closeBtn.focus();
  }

  function initDialogs() {
    document.querySelectorAll('[data-dialog-open]').forEach(function (btn) {
      btn.addEventListener('click', function () { openDialog(btn.getAttribute('data-dialog-open'), btn); });
    });
    document.querySelectorAll('dialog').forEach(function (dialog) {
      dialog.querySelectorAll('[data-dialog-close]').forEach(function (btn) {
        btn.addEventListener('click', function () { dialog.close(); });
      });
      // Clic sur le fond (hors contenu) = fermeture
      dialog.addEventListener('click', function (e) {
        if (e.target === dialog) dialog.close();
      });
      // Échap déclenche "cancel" puis "close" : on rend le focus au bouton d'origine
      dialog.addEventListener('close', function () {
        document.body.classList.remove('has-dialog');
        if (lastTrigger) lastTrigger.focus();
      });
    });
  }

  /* 7. NAVIGATION : section courante signalée (aria-current) ------------- */
  function initScrollSpy() {
    if (!('IntersectionObserver' in window)) return;
    var links = {};
    document.querySelectorAll('.site-nav a[href^="#"]').forEach(function (a) {
      links[a.getAttribute('href').slice(1)] = a;
    });
    initSideNav();
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        // Retour en haut : aucune section active
        if (entry.target.id === 'top' && entry.isIntersecting) {
          Object.keys(links).forEach(function (k) { links[k].removeAttribute('aria-current'); });
          return;
        }
        var link = links[entry.target.id];
        if (!link) return;
        if (entry.isIntersecting) {
          Object.keys(links).forEach(function (k) { links[k].removeAttribute('aria-current'); });
          link.setAttribute('aria-current', 'true');
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    Object.keys(links).forEach(function (id) {
      var section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    var hero = document.getElementById('top');
    if (hero) observer.observe(hero);
  }

  /* 7 bis. SOMMAIRE LATÉRAL : section active en couleur, sections passées gardées */
  function initSideNav() {
    var nav = document.getElementById('side-nav');
    if (!nav) return;
    document.documentElement.classList.add('js-sidenav');
    var items = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]'));
    var sections = items.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
    var first = sections[0];
    var footer = document.querySelector('.site-footer');
    var ticking = false;
    function update() {
      ticking = false;
      var line = window.innerHeight * 0.55;
      var active = -1;
      sections.forEach(function (sec, i) { if (sec && sec.getBoundingClientRect().top <= line) active = i; });
      // Bas de page : la dernière section devient active
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) active = sections.length - 1;
      items.forEach(function (a, i) {
        a.classList.toggle('is-past', i < active);
        // Historique : seules les sections déjà atteintes sont listées
        a.parentNode.classList.toggle('is-ahead', i > active);
        if (i === active) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
      var started = first && first.getBoundingClientRect().top <= window.innerHeight * 0.6;
      var footerIn = footer && footer.getBoundingClientRect().top < nav.getBoundingClientRect().bottom + 24;
      nav.classList.toggle('is-on', !!started && !footerIn);
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; window.requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  /* 8. INITIALISATION ---------------------------------------------------- */
  function init() {
    captureFrench();

    // Langue : français par défaut, sinon le dernier choix mémorisé
    if (read('lang') === 'en') setLang('en');

    document.querySelectorAll('[data-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var lang = btn.getAttribute('data-lang');
        if (lang !== currentLang) setLang(lang, { persist: true, announce: true });
      });
    });

    syncThemeButton();
    document.querySelectorAll('[data-theme-opt]').forEach(function (btn) {
      btn.addEventListener('click', function () { setTheme(btn.getAttribute('data-theme-opt')); });
    });
    // Si aucun choix mémorisé, on suit les changements du système en direct
    if (lightQuery && lightQuery.addEventListener) {
      lightQuery.addEventListener('change', syncThemeButton);
    }

    // Bouton « Retour en haut » : visible après environ un écran et demi de défilement
    var toTop = document.getElementById('to-top');
    if (toTop) {
      var onScroll = function () { toTop.classList.toggle('is-visible', window.scrollY > window.innerHeight * 1.5); };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
      toTop.addEventListener('click', function (e) {
        e.preventDefault();
        var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
        var target = document.getElementById('contenu') || document.body;
        target.setAttribute('tabindex', '-1'); target.focus({ preventScroll: true });
      });
    }

    var year = document.getElementById('year');
    if (year) year.textContent = String(new Date().getFullYear());

    initDialogs();
    initScrollSpy();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
