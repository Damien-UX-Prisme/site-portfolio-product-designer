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
    'copy.ok': 'Adresse copiée dans le presse-papiers.',
    'copy.fail': 'Copie impossible : l’adresse est sélectionnée, utilisez Ctrl+C ou Cmd+C.',
    'copy.done': 'Adresse copiée'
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
    'nav.cases': 'Case studies',
    'nav.approach': 'Approach',
    'nav.contact': 'Contact',
    'lang.group': 'Site language',
    'theme.label': 'Dark mode',
    'cta.cvShort': 'CV (PDF)',
    'cta.cases': 'View case studies',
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

    'cases.title': 'Two projects, <em>from field to code</em>',
    'cases.lead': 'Two projects on regulatory inspection applications, from understanding the domain to handing off to development.',
    'cases.note': 'Screenshots and examples shown with fictitious data · no personal data.',
    'cases.open': 'Open the case study',
    'cases.downloadPression': 'Download the Prisme Pression PDF (in French)',
    'cases.downloadElec': 'Download the Prisme Élec Mobile PDF (in French)',

    'cases.pression.kw': 'Jun — Dec 2026 · Discovery · Coded prototype · Claude · Figma API',
    'cases.pression.title': 'Product approach, coded prototyping &amp; automation POC',
    'cases.pression.summary': 'An inspection application for pressure equipment. Goal: go from a requirements document to a coded web application tested by users, then tool up the documentation of user flows for the development team.',
    'cases.pression.m1': 'sub-domains covered (ESP, TMD, ESPN)',
    'cases.pression.m2': 'target users at the review session',
    'cases.pression.m3': 'screens and 19 action panels coded',
    'cases.pression.m4': 'versioned prototype iterations',
    'cases.pression.p1.label': 'Phase 1 · June — July 2026',
    'cases.pression.p1.title': 'Frame the need and test a first draft',
    'cases.pression.p1.1': 'Domain requirements translated into journeys and screens across 3 sub-domains: visit types, equipment types, standards and expected deliverables.',
    'cases.pression.p1.2': 'Field workshops and interviews with inspectors: observing practices, pain points and priorities (fast data entry, photos, safety).',
    'cases.pression.p1.3': 'Figma prototype with screen-by-screen questionnaires; review session led independently in front of the domain team and the 30 target users.',
    'cases.pression.p2.label': 'Phase 2 · since November 2026',
    'cases.pression.p2.title': 'From Figma to a coded web application',
    'cases.pression.p2.1': 'Reverse-engineered the existing sister application with Claude: Figma design system made AI-readable and connected through the Figma API; 61 functional gaps identified across 11 themes.',
    'cases.pression.p2.2': 'An app that behaves like the final version on the target tablet: the inspection grid adapts to the sub-domain, visit type and equipment.',
    'cases.pression.p2.3': 'Realistic cases drawn from anonymised past reports; July feedback integrated (faster entry, photos, scanning, nameplate reading).',
    'cases.pression.p2.4': '<strong>Testing campaign in progress</strong> with the 30 target users, without training, guided by a built-in tutorial: 8 steps covering 23 features, with a questionnaire aligned on the journey.',
    'cases.pression.p3.label': 'Phase 3 · December 2026',
    'cases.pression.p3.title': 'From prototype to dev-ready spec',
    'cases.pression.p3.badge': 'Working POC (not deployed in production)',
    'cases.pression.p3.intro': 'Every user flow needs documenting for the PO, developers and QA. Rather than re-typing everything by hand, I set up a repeatable chain with Claude: a flow described in one sentence becomes an annotated Figma board and a structured user story.',
    'cases.pression.flow.label': 'Steps of the automated chain',
    'cases.pression.flow.1.t': 'Intent',
    'cases.pression.flow.1.d': 'The flow described in plain language',
    'cases.pression.flow.2.t': 'Coded prototype',
    'cases.pression.flow.2.d': 'Source of truth: screens replayed and captured at tablet size',
    'cases.pression.flow.3.t': 'User story template',
    'cases.pression.flow.3.d': 'Business rules, DoR / DoD, Given / When / Then criteria',
    'cases.pression.flow.4.t': 'Publishing via the Figma API',
    'cases.pression.flow.4.d': 'Annotated board (cover + 5 screens) and a 7-page user story with 17 acceptance criteria',
    'cases.pression.p3.review': '<strong>The designer stays in control:</strong> rules checked against the prototype, wording arbitrated, and unresolved points kept as open questions instead of being made up.',
    'cases.pression.p3.honesty': '<strong>Status, in full transparency:</strong> this is a working proof of feasibility, tested on 17 December 2026 on one flow (an intervention report with equipment shutdown). The chain is not deployed in production nor used routinely by the team; references to the real data format are still to be completed.',

    'cases.elec.kw': 'Product Discovery · PWA · Field testing · HTML, CSS, Ionic, JS',
    'cases.elec.title': 'From a field initiative to a validated proof of concept',
    'cases.elec.summary': 'A smartphone companion app for periodic inspections of electrical installations: from field pain points to a PWA prototype tested by 15 users and backed by the business domain.',
    'cases.elec.m1': 'overall questionnaire score',
    'cases.elec.m2': 'intention to use',
    'cases.elec.m3': 'UX blockers',
    'cases.elec.m4': 'testers with varied profiles',
    'cases.elec.problem.title': 'The field problem',
    'cases.elec.problem.1': 'A heavy tablet carried all day, hard to handle with insulating gloves and a face-shield helmet.',
    'cases.elec.problem.2': 'Checks at height (main switchboard 5 m up a ladder), cramped rooms, measuring equipment in hand.',
    'cases.elec.problem.3': 'Dusty environments that damage equipment.',
    'cases.elec.approach.title': 'The 80/20 approach',
    'cases.elec.approach.1': 'Focus on periodic inspections, which make up most of the mission volume.',
    'cases.elec.approach.2': 'Protect the technical act: inspection on mobile; preparation and close-out on PC or tablet.',
    'cases.elec.approach.3': 'A lighter data model: only the additions useful in the field, usable one-handed.',
    'cases.elec.test.title': 'Prototype &amp; testing',
    'cases.elec.test.1': 'Installable PWA (Android, iOS, browser), interoperable with production JSON / XML files.',
    'cases.elec.test.2': 'Built on fictitious data; during tests, each tester loads their own reports locally on their phone.',
    'cases.elec.test.3': 'Dual testing: guided one-to-one video session (~30 min), then a questionnaire after a few days of independent use.',
    'cases.elec.test.4': 'Co-design loop: verbatims structured with AI, changes integrated into the prototype as feedback came in.',
    'cases.elec.screens.label': 'Screenshots of the Prisme Élec Mobile prototype',
    'cases.elec.s1.alt': 'List of reports to inspect, with the number of rooms and assets per site (French interface).',
    'cases.elec.s1.cap': 'Report list',
    'cases.elec.s2.alt': 'Dashboard: site progress and counters per asset family (sources, earthing, switchboards, loads) (French interface).',
    'cases.elec.s2.cap': 'Dashboard',
    'cases.elec.s3.alt': 'List of observations filterable by status, with severity, standard reference and photo (French interface).',
    'cases.elec.s3.cap': 'Observations',
    'cases.elec.s4.alt': 'Picking a standard observation from the regulatory reference, grouped by theme (French interface).',
    'cases.elec.s4.cap': 'Reference library',
    'cases.elec.s5.alt': 'Panel for adding an inspection limitation, by category (French interface).',
    'cases.elec.s5.cap': 'Adding a limitation',
    'cases.elec.s6.alt': 'Preview of a photo taken on site, with Delete and Retake actions (French interface).',
    'cases.elec.s6.cap': 'Field photo',
    'cases.elec.screens.notice': '<strong>100% fictitious data.</strong> Sites, reports, observations and photo are all fictitious: no real or personal data appears, in line with the GDPR.',
    'cases.elec.screens.caption': 'Prototype screenshots, produced exclusively on a fictitious dataset. They follow the site theme: the app’s dark mode was designed for dimly lit technical rooms.',
    'cases.elec.q1': 'Lets us focus on the technical act rather than on writing. <span class="note">(translated)</span>',
    'cases.elec.q1.who': 'Domain lead',
    'cases.elec.q2': 'Five metres up a ladder, there’s no way to hold the tablet. The smartphone saves me 150 photos. <span class="note">(translated)</span>',
    'cases.elec.q2.who': 'Inspector',
    'cases.elec.outcome': '<strong>Outcome:</strong> the proof of concept was validated by the field and backed by the group-level business domain. It was broken down into epics and user stories, added to the backlog, and the prototype is used to explain features to developers.',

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

    'contact.title': 'Let’s talk about your <em>project</em>',
    'contact.lead': 'Working on a business or field application? Get in touch, I reply personally.',
    'contact.emailLabel': 'Email',
    'contact.copy': 'Copy address',
    'contact.linkedin': 'LinkedIn',
    'contact.cv': 'CV (PDF, in French)',
    'contact.cvPrint': 'Printable CV (PDF, in French)',
    'a11y.newTab': '(opens in a new tab)',

    'footer.legal': 'Legal notice &amp; Privacy',
    'footer.a11y': 'Accessibility statement',
    'dialog.close': 'Close',

    'legal.title': 'Legal notice &amp; Privacy',
    'legal.publisher.title': 'Publisher',
    'legal.publisher.text': 'Damien Tillard, independent Product Designer, Bordeaux (France). Contact: <a href="mailto:damien.tillard@icloud.com">damien.tillard@icloud.com</a>. Publication director: Damien Tillard.',
    'legal.host.title': 'Hosting',
    'legal.host.text': 'Netlify, Inc., 101 2nd Street, San Francisco, CA 94105, United States.',
    'legal.privacy.title': 'Privacy: no data collected',
    'legal.privacy.1': 'This site <strong>collects no personal data</strong>.',
    'legal.privacy.2': 'No cookies, no analytics, no scripts or fonts loaded from third-party services, no forms.',
    'legal.privacy.3': 'Only <strong>technical local storage</strong> is used, in your browser: <code>theme</code> (light or dark) and <code>lang</code> (French or English). These two values never leave your device; you can clear them at any time in your browser settings.',
    'legal.privacy.4': 'Like any host, Netlify may keep technical logs (including IP addresses) for security and service operation, under its own privacy policy.',
    'legal.privacy.5': 'If you email me, your message is only used to reply to you and is neither shared nor reused.',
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
    'a11y.m4': 'Theme and language buttons announce their state; language changes and email copying are announced to screen readers.',
    'a11y.m5': 'Modal dialogs keep focus and close with the Escape key.',
    'a11y.m6': 'The system “reduce motion” setting is respected.',
    'a11y.contact.title': 'Report an issue',
    'a11y.contact.text': 'If any content is inaccessible to you, email me at <a href="mailto:damien.tillard@icloud.com">damien.tillard@icloud.com</a>: I will reply and provide the information in another format.',

    'lang.announce': 'Site now displayed in English',
    'theme.announceDark': 'Dark mode on',
    'theme.announceLight': 'Light mode on',
    'copy.ok': 'Address copied to clipboard.',
    'copy.fail': 'Copy failed: the address is selected, press Ctrl+C or Cmd+C.',
    'copy.done': 'Address copied'
  };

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

  function syncThemeButton() {
    var btn = document.getElementById('theme-toggle');
    if (btn) btn.setAttribute('aria-pressed', String(effectiveTheme() === 'dark'));
  }

  function toggleTheme() {
    var next = effectiveTheme() === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    store('theme', next);
    syncThemeButton();
    announce(t(next === 'dark' ? 'theme.announceDark' : 'theme.announceLight'));
  }

  /* 5. COPIE DE L'EMAIL -------------------------------------------------- */
  function copyEmail(btn) {
    var email = btn.getAttribute('data-email');
    var feedback = document.getElementById('copy-feedback');

    function done(ok) {
      var msg = t(ok ? 'copy.ok' : 'copy.fail');
      if (feedback) { feedback.textContent = msg; feedback.hidden = false; }
      announce(msg);
      if (ok) {
        btn.textContent = t('copy.done');
        window.setTimeout(function () { btn.innerHTML = t('contact.copy'); }, 2500);
      } else {
        selectText(document.getElementById('email-value'));
      }
    }

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(email).then(function () { done(true); }, function () { done(legacyCopy(email)); });
    } else {
      done(legacyCopy(email));
    }
  }

  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.className = 'visually-hidden';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  function selectText(el) {
    if (!el || !window.getSelection) return;
    var range = document.createRange();
    range.selectNodeContents(el);
    var sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  }

  /* 6. MODALES (<dialog> natif : focus piégé et Échap gérés par le navigateur) */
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
    var themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) themeBtn.addEventListener('click', toggleTheme);
    // Si aucun choix mémorisé, on suit les changements du système en direct
    if (lightQuery && lightQuery.addEventListener) {
      lightQuery.addEventListener('change', syncThemeButton);
    }

    var copyBtn = document.getElementById('copy-email');
    if (copyBtn) copyBtn.addEventListener('click', function () { copyEmail(copyBtn); });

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
