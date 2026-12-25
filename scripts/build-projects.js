// ============================================================
// Code A-Z — build-projects.js
// Génère projet/<id>.html — pages "pont" avec meta données
// personnalisées par projet, pour un aperçu de partage correct.
// Les projets décrits dans content/realisations.js ont une vraie page complète.
// Usage : node scripts/build-projects.js
// ============================================================

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'projet');
const SITE_URL = 'https://agnissanisaac.com';
const PROJECTS = require(path.join(ROOT, 'js', 'projects-data.js'));
const PAGES = require(path.join(ROOT, 'content', 'realisations.js')); // projets qui ont une page complète

// Vérifie que chaque secteur utilisé existe dans SECTOR_FAMILIES (évite « Resto » / « Restaurant »)
const KNOWN_SECTORS = new Set((PROJECTS.SECTOR_FAMILIES || []).flatMap(f => f.sectors));
const unknown = [];
PROJECTS.forEach(p => (p.sectors || []).forEach(s => { if (!KNOWN_SECTORS.has(s)) unknown.push(`${p.id} : « ${s} »`); }));
if (unknown.length) {
  console.error("Secteur(s) inconnu(s) dans js/projects-data.js. Ajoute-les à SECTOR_FAMILIES ou corrige l'orthographe :");
  unknown.forEach(u => console.error(" - " + u));
  process.exit(1);
}

if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });

function pageTemplate(p) {
  const og = p.thumb ? p.thumb.replace(/-thumb\.webp$/, '-og.jpg') : '';
  const image = og && fs.existsSync(path.join(ROOT, og)) ? og : (p.gallery && p.gallery[0] ? p.gallery[0] : p.thumb);
  const target = `../index.html#projet-${p.id}`;

  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<meta http-equiv="refresh" content="0; url=${target}">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${p.title} — Portfolio Code A-Z</title>
<meta name="description" content="${p.pitch}">
<meta name="robots" content="noindex, follow">
<meta property="og:type" content="website">
<meta property="og:title" content="${p.title} — Code A-Z">
<meta property="og:description" content="${p.pitch}">
<meta property="og:image" content="${SITE_URL}/${image}">
<meta property="og:url" content="${SITE_URL}/projet/${p.id}.html">
<link rel="canonical" href="${SITE_URL}/projet/${p.id}.html">
<script>location.replace(${JSON.stringify(target)});</script>
</head>
<body>
  <p>Redirection vers <a href="${target}">${p.title}</a>…</p>
</body>
</html>
`;
}

// ---------- Page complète d'une réalisation ----------
const attr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const typo = (html) => html.replace(/ ([?!:;»])(?=[\s<"]|$)/g, '\u00a0$1').replace(/« /g, '«\u00a0');
const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const wa = (msg) => 'https://wa.me/2250546797258?text=' + encodeURIComponent(msg);

function fullPage(p, c) {
  const url = `${SITE_URL}/projet/${p.id}.html`;
  const og = p.thumb.replace(/-thumb\.webp$/, '-og.jpg');
  const post = c.post && JSON.parse(fs.readFileSync(path.join(ROOT, 'blog', 'posts.json'), 'utf-8')).find((x) => x.slug === c.post);
  const link = /^https?:/.test(p.link) ? p.link : '/' + p.link.replace(/^\//, '');
  const apk = /\.apk$/.test(link);
  const phone = ([s, a], lazy = true) => { const raw = /\/app\//.test(s); return `<img class="${raw ? 'pj-raw' : 'pj-phone'}" src="/${s}" alt="${attr(a)}" ${raw ? 'width="610" height="1280"' : 'width="440" height="756"'}${lazy ? ' loading="lazy"' : ''}>`; };
  const more = [...(post ? [[`/blog/${post.slug}.html`, post.title]] : []), ...(c.next || []).filter((id) => PAGES[id]).map((id) => [`/projet/${id}.html`, 'Voir aussi : ' + PROJECTS.find((x) => x.id === id).title]), ['/index.html#portfolio', 'Voir toutes les réalisations']];
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'CreativeWork', name: p.title, description: c.metaDescription, url, inLanguage: 'fr', image: `${SITE_URL}/${og}`, dateCreated: p.year, creator: { '@id': SITE_URL + '/#org' }, about: p.categoryLabel, ...(/^https/.test(p.link) ? { sameAs: p.link } : {}) },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE_URL + '/' }, { '@type': 'ListItem', position: 2, name: 'Réalisations', item: SITE_URL + '/#portfolio' }, { '@type': 'ListItem', position: 3, name: p.title, item: url }] }
  ] };
  const text = `<main id="main">
<header class="sv-hero container">
  <div class="sv-hero-text">
    <a href="/index.html#portfolio" class="back-link">&larr; Toutes les réalisations</a>
    <div class="eyebrow"><span class="dot"></span>${p.title} · ${p.categoryLabel}</div>
    <h1>${c.h1}</h1>
    <p class="sv-lede">${c.lede}</p>
    <div class="sv-actions">
      <a href="${wa(c.message)}" target="_blank" rel="noopener" class="btn btn-primary">Parler de mon projet</a>
      <a href="${link}"${apk ? ' download' : ' target="_blank" rel="noopener"'} class="btn-arrow">${c.linkText || `Voir ${p.title} en ligne`} <span class="circle">${arrow}</span></a>
    </div>
  </div>
  ${c.hero.phones ? `<div class="sv-visual pj-phones pj-hero-phones">${c.hero.phones.map((x) => phone(x, false)).join('')}</div>` : `<div class="sv-visual pj-hero">
    <div class="sv-win"><div class="sv-bar"><i></i><i></i><i></i></div><img src="/${c.hero.main}" alt="${attr(c.hero.mainAlt)}" fetchpriority="high"></div>
    ${phone([c.hero.phone, c.hero.phoneAlt], false)}
  </div>`}
</header>

<div class="container">
  <ul class="sv-facts">${c.facts.map(([a, b]) => `<li><strong>${a}</strong><span>${b}</span></li>`).join('')}</ul>
</div>

<section class="sv-section container sv-split">
  <h2>${c.problemTitle}</h2>
  <ul class="sv-problems">${c.problems.map(([t, d]) => `<li><strong>${t}</strong><span>${d}</span></li>`).join('')}</ul>
</section>

<section class="sv-section sv-band">
  <div class="container">
    <h2>${c.choicesTitle}</h2>
    ${c.choices.map((x) => `<div class="pj-row">
      <div class="pj-text"><h3>${x.title}</h3><p>${x.text}</p></div>
      <figure>${x.phones ? `<div class="pj-phones">${x.phones.map((y) => phone(y)).join('')}</div>` : `<img class="pj-shot" src="/${x.image}" alt="${attr(x.alt)}" width="1440" height="900" loading="lazy">`}${x.caption ? `<figcaption>${x.caption}</figcaption>` : ''}</figure>
    </div>`).join('\n    ')}
  </div>
</section>

<section class="sv-section container">
  <h2>${c.gainsTitle}</h2>
  <div class="sv-gains">${c.gains.map(([t, d]) => `<div><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
  ${c.status ? `<div class="sv-note pj-status"><h3>${c.statusTitle}</h3><p>${c.status}</p></div>` : ''}${c.quote ? `<figure class="pj-quote"><blockquote>« ${c.quote.text} »</blockquote><figcaption><strong>${c.quote.name}</strong> ${c.quote.role}</figcaption></figure>` : ''}
</section>

<section class="sv-section sv-band">
  <div class="container">
    <div class="sv-title"><h2>${c.youTitle || 'Et dans votre activité ?'}</h2><p>${c.youIntro}</p></div>
    <ul class="sv-links pj-you">${c.you.map(([t, d, href]) => `<li><a href="${href}"><span><strong>${t}</strong><small>${d}</small></span>${arrow}</a></li>`).join('')}</ul>
  </div>
</section>
<div class="pj-gap"></div>
<section class="container cta-band">
  <div>
    <h2>${c.ctaTitle}</h2>
    <p>${c.ctaText}</p>
  </div>
  <div class="cta-band-actions">
    <a href="${wa(c.message)}" target="_blank" rel="noopener" class="btn btn-primary">Écrire sur WhatsApp</a>
    <a href="/contact.html" class="btn btn-outline">Utiliser le formulaire</a>
  </div>
</section>

<section class="sv-section container sv-tight">
  <h2>Pour aller plus loin</h2>
  <ul class="sv-links">${more.map(([h, t]) => `<li><a href="${h}"><strong>${t}</strong>${arrow}</a></li>`).join('')}</ul>
</section>
</main>`;

  return `<!DOCTYPE html>
<html lang="fr">
<head>
<!-- Page générée par scripts/build-projects.js : modifier content/realisations.js, pas ce fichier -->
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${attr(c.metaTitle)}</title>
<meta name="description" content="${attr(c.metaDescription)}">
<meta name="robots" content="index, follow">
<meta property="og:type" content="article">
<meta property="og:title" content="${attr(c.metaTitle)}">
<meta property="og:description" content="${attr(c.metaDescription)}">
<meta property="og:image" content="${SITE_URL}/${og}">
<meta property="og:url" content="${url}">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="${url}">
<link rel="shortcut icon" href="/images/favicon.ico" type="image/x-icon">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
<link rel="preload" href="/fonts/montserrat-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/styles.css">
<link rel="stylesheet" href="/css/services.css">
<script defer src="/js/consent.js"></script>
<script defer src="/js/nav.js"></script>
<script defer src="/js/push.js"></script>
<script defer src="/js/assistant.js"></script>
<script>if(localStorage.getItem('theme')==='dark')document.documentElement.setAttribute('data-theme','dark');</script>
<script>window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments);};</script>
<script defer src="/_vercel/insights/script.js"></script>
</head>
<body>
<a href="#main" class="skip-link">Aller au contenu</a>

<nav class="site-nav"></nav>

${typo(text)}

<footer></footer>

<script>
  document.getElementById('themeToggle').addEventListener('click', () => {
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (dark) document.documentElement.removeAttribute('data-theme');
    else document.documentElement.setAttribute('data-theme', 'dark');
    localStorage.setItem('theme', dark ? 'light' : 'dark');
  });
</script>
</body>
</html>
`;
}

function build() {
  PROJECTS.forEach(p => {
    fs.writeFileSync(path.join(OUT_DIR, `${p.id}.html`), (PAGES[p.id] ? fullPage(p, PAGES[p.id]) : pageTemplate(p)), 'utf-8');
  });
  console.log(`${PROJECTS.length} page(s) projet générée(s) dans /projet`);
}

build();