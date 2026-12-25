// ============================================================
// Code A-Z — build-layout.js
// Menu du haut et bas de page, communs à tout le site.
// Pour changer un lien du menu ou du bas de page : le faire ICI, puis npm run build.
// (Le menu mobile, construit par js/nav.js, reprend automatiquement les liens du haut.)
// Usage : node scripts/build-layout.js (toujours en dernier parmi les pages)
// ============================================================
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SERVICES = require('../content/services.js');

// [texte, adresse, dossier ou page où le lien est « actif »]
const MENU = [
  ['Services', '/index.html#services', '/services/'],
  ['Réalisations', '/index.html#portfolio', '/projet/'],
  ['Tarifs', '/tarifs.html', '/tarifs.html'],
  ['À propos', '/a-propos.html', '/a-propos.html'],
  ['Blog', '/blog.html', '/blog']
];

const nav = (url) => `<nav class="site-nav" aria-label="Navigation principale">
  <a href="/" class="logo">
    <img class="logo-light" src="/images/Code_A-Z_Logo-no-bg.webp" alt="Code A-Z — accueil">
    <img class="logo-dark" src="/images/Code_A-Z_Logo-no-bg2.webp" alt="Code A-Z — accueil">
  </a>
  <div class="nav-links">
${MENU.map(([t, href, zone]) => `    <a href="${href}"${zone && url.startsWith(zone) ? ' class="active"' : ''}${href === url ? ' aria-current="page"' : ''}>${t}</a>`).join('\n')}
  </div>
  <div class="nav-cta">
    <a href="/contact.html" class="btn btn-primary btn-sm nav-devis"${url === '/contact.html' ? ' aria-current="page"' : ''}>Demander un devis</a>
    <button class="theme-toggle" id="themeToggle" type="button" aria-label="Changer de thème">
      <svg class="icon-light" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
      <svg class="icon-dark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>
    </button>
    <button class="nav-burger" id="burgerBtn" type="button" aria-label="Ouvrir le menu"><span></span><span></span><span></span></button>
  </div>
</nav>`;

const list = (items) => `<ul>${items.map(([t, href]) => `
          <li><a href="${href}"${/^https/.test(href) ? ' target="_blank" rel="noopener"' : ''}>${t}</a></li>`).join('')}
        </ul>`;
const footer = `<footer>
  <div class="container">
    <div class="footer-grid">
      <div>
        <div class="logo" style="margin-bottom:18px;">
          <img class="logo-light" src="/images/Code_A-Z_Logo-no-bg.webp" alt="Code A-Z" loading="lazy">
          <img class="logo-dark" src="/images/Code_A-Z_Logo-no-bg2.webp" alt="Code A-Z" loading="lazy">
        </div>
        <p>Code A-Z — agence de développement web et de design d'interface, fondée par Agnissan Isaac, basée à Abidjan, Côte d'Ivoire.</p>
        <a class="footer-jeux" href="/jeux/">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12a4 4 0 0 1 3.9 4.9l-1 4.3a2.4 2.4 0 0 1-4.2.9L15 16H9l-1.7 2.1a2.4 2.4 0 0 1-4.2-.9l-1-4.3A4 4 0 0 1 6 8z"/><path d="M7.5 11v3M6 12.5h3M16 12h.01M18 14h.01"/></svg>
          Tester les jeux de Code A-Z
        </a>
      </div>
      <div>
        <h2>Services</h2>
        ${list(SERVICES.map((s) => [s.nav, `/services/${s.slug}.html`]))}
      </div>
      <div>
        <h2>L'agence</h2>
        ${list([['Réalisations', '/index.html#portfolio'], ['Tarifs', '/tarifs.html'], ['À propos', '/a-propos.html'], ['Blog', '/blog.html'], ['Ressources gratuites', '/ressources.html'], ['Emplois', '/emploi/index.html']])}
      </div>
      <div>
        <h2>Contact</h2>
        ${list([['Demander un devis', '/contact.html'], ['WhatsApp', 'https://wa.me/2250546797258?text=Bonjour%2C%20je%20souhaite%20discuter%20d%27un%20projet%20avec%20Code%20A-Z.'], ['LinkedIn', 'https://www.linkedin.com/in/isaac-valen-agnissan'], ['Facebook', 'https://www.facebook.com/share/1JJu2ycb69/'], ['Instagram', 'https://www.instagram.com/cod_eaz']])}
      </div>
    </div>
    <div class="footer-bottom">
      <span>&copy; 2026 Code A-Z. Tous droits réservés.</span>
      <div class="footer-legal">
        <a href="/politique-confidentialite.html">Politique de confidentialité</a>
        <a href="/conditions-utilisation.html">Conditions d'utilisation</a>
        <a href="/politique-cookies.html">Cookies</a>
        <button type="button" data-cookie-settings>Gérer les cookies</button>
      </div>
    </div>
  </div>
</footer>`;

let n = 0;
['', 'blog', 'emploi', 'ressources', 'services', 'projet', 'jeux', 'pistol-battle', 'budget-flow'].forEach((dir) => {
  fs.readdirSync(path.join(ROOT, dir)).filter((f) => f.endsWith('.html')).forEach((f) => {
    const file = path.join(ROOT, dir, f);
    const src = fs.readFileSync(file, 'utf-8');
    if (!/<nav class="site-nav"/.test(src)) return;
    const url = ('/' + (dir ? dir + '/' : '') + f);
    let out = src.replace(/<nav class="site-nav"[\s\S]*?<\/nav>/, () => nav(url));
    // Les pages des applications gardent leurs propres liens légaux en bas de page
    if (!/^(pistol-battle|budget-flow)$/.test(dir)) out = out.replace(/<footer>[\s\S]*?<\/footer>/, () => footer);
    if (/\r\n/.test(src)) out = out.replace(/\r?\n/g, '\r\n');
    if (out !== src) fs.writeFileSync(file, out, 'utf-8');
    n++;
  });
});
console.log(`Menu et bas de page appliqués à ${n} page(s)`);
