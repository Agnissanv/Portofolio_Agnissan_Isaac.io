// ============================================================
// Code A-Z — build-services.js
// Génère services/<slug>.html à partir de content/services.js.
// Les prix, les étapes et les questions communes sont lus dans index.html :
// il suffit de les modifier sur l'accueil, puis de lancer npm run build.
// Usage : node scripts/build-services.js
// ============================================================
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'services');
const SITE = 'https://agnissanisaac.com';
const WA = 'https://wa.me/2250546797258?text=';
const SERVICES = require('../content/services.js');
const PROJECTS = require('../js/projects-data.js');
const POSTS = JSON.parse(fs.readFileSync(path.join(ROOT, 'blog', 'posts.json'), 'utf-8'));
const index = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf-8').replace(/\r\n/g, '\n');

const strip = (s) => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const attr = (s) => strip(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const wa = (msg) => WA + encodeURIComponent(msg).replace(/'/g, '%27');
const need = (v, what) => { if (!v) throw new Error('build-services : introuvable dans index.html : ' + what); return v; };
const check = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg>';
const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

// Typographie : pas de « ? » ni de « : » seul en début de ligne, et D-U-N-S jamais coupé
const typo = (html) => html.replace(/(<body>)([\s\S]*?)(<script>)/, (m, a, body, z) => a + body.replace(/>([^<]+)/g, (x, txt) => '>' + txt
  .replace(/ ([?!:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0')
  .replace(/D-U-N-S/g, '<span class="nb">D-U-N-S</span>')) + z);

// ---------- Lecture de l'accueil ----------
function panel(key) {
  const start = index.indexOf(`<div class="pricing-panel${key === 'web' ? ' active' : ''}" data-panel="${key}">`);
  need(start >= 0, 'grille de prix ' + key);
  const next = index.indexOf('<div class="pricing-panel', start + 10);
  const block = index.slice(start, next > 0 ? next : index.indexOf('</section>', start));
  const g = block.indexOf('<div class="pricing-grid');
  const ends = ['<div class="addons', '<p class="pricing-note'].map((t) => block.indexOf(t)).filter((i) => i > 0);
  const addons = block.match(/<div class="addons[\s\S]*?<\/ul>\s*<\/div>/);
  return {
    grid: block.slice(g, Math.min(...ends)),
    addons: addons ? addons[0] : '',
    notes: (block.match(/<p class="pricing-note[\s\S]*?<\/p>/g) || []).join('\n'),
    min: need(strip((block.match(/class="amount">([\s\S]*?)<\/div>/) || [])[1] || '').match(/^\d[\d\s]*\d/), 'premier prix ' + key)[0]
  };
}
const PANELS = { web: panel('web'), design: panel('design'), app: panel('app'), stores: panel('stores') };
const amountOf = (plan) => need(index.match(new RegExp(`<div class="plan">${plan}</div>\\s*<div class="amount">([\\s\\S]*?)</div>`)), 'prix ' + plan)[1];
const homeSteps = [...index.matchAll(/<div class="process-step">[\s\S]*?<h3>([\s\S]*?)<\/h3>\s*<p>([\s\S]*?)<\/p>/g)].map((m) => [m[1], m[2]]);
const homeFaq = new Map([...index.matchAll(/<button class="faq-entry-q"[\s\S]*?<h3>([\s\S]*?)<\/h3>[\s\S]*?<div class="faq-entry-a"><p>([\s\S]*?)<\/p>/g)].map((m) => [m[1].trim(), m[2]]));

// Chaque bouton de formule ouvre WhatsApp avec un message qui cite la formule choisie
function planLinks(html, s) {
  return html.split('<div class="price-card').map((card, i) => {
    if (!i) return card;
    const plan = strip((card.match(/class="plan">([\s\S]*?)<\/div>/) || [])[1] || '');
    return card.replace(/<a href="#contact"([^>]*)>/, (m, rest) => {
      const own = rest.match(/ data-message="([^"]*)"/);
      const msg = own ? own[1] : s.planMessage.replace('{plan}', plan);
      return `<a href="${wa(msg)}" target="_blank" rel="noopener"${rest.replace(/ data-message="[^"]*"/, '')}>`;
    });
  }).join('<div class="price-card').replace(/ reveal/g, '');
}

function seoPricing() {
  const card = (plan, amount, who, items, label, href, featured) => `
      <div class="price-card${featured ? ' featured' : ''}">
        <div class="plan">${plan}</div>
        <div class="amount">${amount}</div>
        <p class="desc">${who}</p>
        <ul>${items.map((t) => `<li>${check}<span>${t}</span></li>`).join('')}</ul>
        <a href="${href}"${href.startsWith('http') ? ' target="_blank" rel="noopener"' : ''} class="btn ${featured ? 'btn-primary' : 'btn-outline'}">${label}</a>
      </div>`;
  return `<div class="pricing-grid">
      ${card('Votre site existe déjà', 'Sur devis', "Nous regardons votre site avant de donner un prix.", ['Un premier avis gratuit', 'Les améliorations listées poste par poste', 'Vous choisissez ce que vous voulez faire'], 'Envoyer mon site', wa('Bonjour, voici mon site. Je souhaite savoir comment être mieux trouvé sur Google : '), true)}
      ${card('Nouveau site · Starter', amountOf('Starter'), 'Le prix du site complet, préparation pour Google comprise.', ['Un site de 1 à 3 pages', 'Préparé pour que vos clients vous trouvent sur Google', "1 mois d'accompagnement après la mise en ligne"], 'Voir la formule', 'creation-site-web.html#prix')}
      ${card('Nouveau site · Business', amountOf('Business'), 'Le prix du site complet, avec un référencement poussé.', ["Un site jusqu'à 10 pages, avec un blog", 'Un référencement poussé et des statistiques de visites', 'Un bilan après la mise en ligne'], 'Voir la formule', 'creation-site-web.html#prix')}
    </div>`;
}

// ---------- Visuels ----------
const project = (id) => need(PROJECTS.find((p) => p.id === id), 'projet ' + id);
function visual(v) {
  if (v.type === 'browser') {
    const a = project(v.main), b = project(v.second);
    return `<div class="sv-visual sv-browser">
      <figure class="sv-win"><span class="sv-bar" aria-hidden="true"><i></i><i></i><i></i></span><img src="/${a.thumb}" alt="${attr(a.title)}" fetchpriority="high"></figure>
      <figure class="sv-win small"><span class="sv-bar" aria-hidden="true"><i></i><i></i><i></i></span><img src="/${b.thumb}" alt="${attr(b.title)}"></figure>
    </div>`;
  }
  if (v.type === 'collage') return `<div class="sv-visual sv-collage">${v.items.map((id, i) => `<img src="/${project(id).thumb}" alt="${attr(project(id).title)}"${i ? '' : ' fetchpriority="high"'}>`).join('')}</div>`;
  if (v.type === 'search') return `<div class="sv-visual sv-search" role="img" aria-label="Exemple : une recherche Google où votre entreprise apparaît parmi les réponses">
      <div aria-hidden="true">
        <div class="sv-q"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>votre métier + votre ville</div>
        <div class="sv-r"><b></b><b></b></div>
        <div class="sv-r you"><small>www.votre-entreprise.ci</small><strong>Votre entreprise — ce que vous faites, où vous êtes</strong><span>Vos services, vos prix et un moyen simple de vous joindre.</span></div>
        <div class="sv-r"><b></b><b></b></div>
        <p>Exemple illustré</p>
      </div>
    </div>`;
  return `<div class="sv-visual sv-stores"><table>
      <caption>Les deux stores en bref</caption>
      <thead><tr><td></td><th scope="col">Google Play</th><th scope="col">App Store</th></tr></thead>
      <tbody>
        <tr><th scope="row">Frais officiels</th><td>25 $, une seule fois</td><td>environ 99 $ par an</td></tr>
        <tr><th scope="row">Appareils</th><td>Android</td><td>iPhone et iPad</td></tr>
        <tr><th scope="row">Titulaire</th><td>vous ou votre entreprise</td><td>vous ou votre entreprise</td></tr>
        <tr><th scope="row">À prévoir</th><td>14 jours de test avec 12 testeurs, pour un compte personnel récent</td><td>numéro D-U-N-S, pour une entreprise</td></tr>
      </tbody></table></div>`;
}

// ---------- Page ----------
function page(s) {
  const url = `${SITE}/services/${s.slug}.html`;
  const P = PANELS[s.pricing];
  const fill = (t) => t.replace('{min}', P ? P.min : '');
  const faq = [...s.homeFaq.map((q) => [q, need(homeFaq.get(q), 'question « ' + q + ' »')]), ...s.faq];
  const steps = s.steps || homeSteps;
  const v = s.visual;
  const ogImg = v.main ? project(v.main).thumb : v.items ? project(v.items[0]).thumb : 'images/Code_A-Z_Logo-carre.webp';
  const related = s.related && SERVICES.find((x) => x.slug === s.related);
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Service', name: s.nav, serviceType: s.nav, description: fill(s.metaDescription), url, areaServed: ["Côte d'Ivoire", 'Afrique'], provider: { '@type': 'ProfessionalService', '@id': SITE + '/#org', name: 'Code A-Z', url: SITE + '/' } },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: 'Services', item: SITE + '/#services' }, { '@type': 'ListItem', position: 3, name: s.nav, item: url }] }
  ] };

  return `<!DOCTYPE html>
<html lang="fr">
<head>
<!-- Page générée par scripts/build-services.js : modifier content/services.js, pas ce fichier -->
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${attr(s.metaTitle)}</title>
<meta name="description" content="${attr(fill(s.metaDescription))}">
<meta name="robots" content="index, follow">
<meta property="og:type" content="website">
<meta property="og:title" content="${attr(s.metaTitle)}">
<meta property="og:description" content="${attr(fill(s.metaDescription))}">
<meta property="og:image" content="${SITE}/${ogImg}">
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

<nav class="site-nav" aria-label="Navigation principale">
  <a href="/index.html#hero" class="logo">
    <img class="logo-light" src="/images/Code_A-Z_Logo-no-bg.webp" alt="Code A-Z — retour à l'accueil">
    <img class="logo-dark" src="/images/Code_A-Z_Logo-no-bg2.webp" alt="Code A-Z — retour à l'accueil">
  </a>
  <div class="nav-links">
    <a href="/index.html#about">À propos</a>
    <a href="/index.html#services" class="active">Services</a>
    <a href="/index.html#portfolio">Portfolio</a>
    <a href="/index.html#tarifs">Tarifs</a>
    <a href="/blog.html">Blog</a>
    <a href="/emploi/index.html">Emplois</a>
  </div>
  <div class="nav-cta">
    <a href="/index.html#contact" class="btn btn-outline btn-sm">Discutons</a>
    <button class="theme-toggle" id="themeToggle" aria-label="Changer de thème">
      <svg class="icon-light" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
      <svg class="icon-dark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>
    </button>
    <button class="nav-burger" id="burgerBtn" type="button" aria-label="Ouvrir le menu"><span></span><span></span><span></span></button>
  </div>
</nav>

<main id="main">

<header class="sv-hero container">
  <div class="sv-hero-text">
    <a href="/index.html#services" class="back-link">&larr; Tous les services</a>
    <div class="eyebrow"><span class="dot"></span>${s.nav}</div>
    <h1>${s.h1}</h1>
    <p class="sv-lede">${s.lede}</p>
    <div class="sv-actions">
      <a href="${wa(s.message)}" target="_blank" rel="noopener" class="btn btn-primary">En parler sur WhatsApp</a>
      <a href="#prix" class="btn-arrow">Voir les prix <span class="circle">${arrow}</span></a>
    </div>
  </div>
  ${visual(v)}
</header>

<div class="container">
  <ul class="sv-facts">${s.facts.map(([a, b]) => `<li><strong>${fill(a)}</strong><span>${b}</span></li>`).join('')}</ul>
</div>

<section class="sv-section container sv-split">
  <h2>${s.problemTitle}</h2>
  <ul class="sv-problems">${s.problems.map((t) => `<li>${t}</li>`).join('')}</ul>
</section>

<section class="sv-section sv-band">
  <div class="container">
    <h2>${s.gainTitle}</h2>
    <div class="sv-gains">${s.gains.map(([t, d]) => `<div><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>${s.note ? `
    <div class="sv-note"><h3>${s.noteTitle}</h3><p>${s.note}</p></div>` : ''}
  </div>
</section>
${s.projects ? `
<section class="sv-section container">
  <div class="sv-head"><h2>${s.projectsTitle}</h2><a href="/index.html#portfolio">Voir tout le portfolio</a></div>
  <div class="sv-cards">${s.projects.map(project).map((p) => `
    <a class="project-card" href="/index.html#projet-${p.id}"><div class="thumb"><img src="/${p.thumb}" alt="" loading="lazy"></div><div class="body"><div class="cat">${p.categoryLabel}</div><h3>${p.title}</h3><p class="pitch">${p.pitch}</p></div></a>`).join('')}
  </div>
</section>` : ''}
<section class="sv-section container" id="prix">
  <div class="sv-title"><h2>${s.pricingTitle}</h2><p>${s.pricingIntro}</p></div>
  ${P ? planLinks(P.grid, s) + P.addons.replace(' reveal', '') + P.notes.replace(/ reveal/g, '') : seoPricing()}
</section>

<section class="sv-section sv-band">
  <div class="container">
    <h2>Comment ça se passe</h2>
    <ol class="sv-steps">${steps.map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol>
  </div>
</section>

<section class="sv-section container sv-split">
  <h2>Vos questions</h2>
  <div class="sv-faq">${faq.map(([q, a]) => `
    <details><summary><h3>${q}</h3></summary><p>${a}</p></details>`).join('')}
  </div>
</section>
${s.posts ? `
<section class="sv-section container sv-tight">
  <h2>À lire sur le blog</h2>
  <ul class="sv-links">${s.posts.map((x) => need(POSTS.find((p) => p.slug === x), 'article ' + x)).map((p) => `<li><a href="/blog/${p.slug}.html"><strong>${p.title}</strong>${arrow}</a></li>`).join('')}</ul>
</section>` : ''}
<section class="container sv-cta" id="contact">
  <div>
    <h2>${s.ctaTitle}</h2>
    <p>${s.ctaText}</p>
  </div>
  <div class="sv-cta-actions">
    <a href="${wa(s.message)}" target="_blank" rel="noopener" class="btn btn-primary">Écrire sur WhatsApp</a>
    <a href="/index.html#contact" class="btn btn-outline">Utiliser le formulaire</a>
  </div>
</section>

<section class="sv-section container sv-tight">
  <h2>Nos autres services</h2>
  <ul class="sv-links">${[related, ...SERVICES.filter((x) => x !== s && x !== related)].filter(Boolean).map((x) => `<li><a href="${x.slug}.html"><strong>${x.nav}</strong>${arrow}</a></li>`).join('')}</ul>
</section>

</main>

<footer>
  <div class="container footer-bottom">
    <span>&copy; 2026 Code A-Z. Tous droits réservés.</span>
    <div class="footer-legal">
      <a href="/politique-confidentialite.html">Politique de confidentialité</a>
      <a href="/conditions-utilisation.html">Conditions d'utilisation</a>
      <a href="/politique-cookies.html">Cookies</a>
      <button type="button" data-cookie-settings>Gérer les cookies</button>
    </div>
  </div>
</footer>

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

fs.mkdirSync(OUT, { recursive: true });
SERVICES.forEach((s) => fs.writeFileSync(path.join(OUT, s.slug + '.html'), typo(page(s)), 'utf-8'));
console.log(`${SERVICES.length} page(s) de services générée(s)`);
