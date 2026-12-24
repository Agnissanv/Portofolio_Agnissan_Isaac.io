// ============================================================
// Code A-Z — build-ebooks.js
// Génère ressources/<slug>.html à partir de content/ebooks/*.json
// Usage : node scripts/build-ebooks.js
// ============================================================

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const EBOOKS_DIR = path.join(ROOT, 'content', 'ebooks');
const OUT_DIR = path.join(ROOT, 'ressources');
const SITE_URL = 'https://agnissanisaac.com';

if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });

function pageTemplate(ebook) {
  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${ebook.title} — Ressources gratuites Code A-Z</title>
<meta name="description" content="${ebook.excerpt}">
<meta name="robots" content="index, follow">
<meta property="og:type" content="website">
<meta property="og:title" content="${ebook.title}">
<meta property="og:description" content="${ebook.excerpt}">
<meta property="og:url" content="${SITE_URL}/ressources/${ebook.slug}.html">
<link rel="canonical" href="${SITE_URL}/ressources/${ebook.slug}.html">
<link rel="preload" href="/fonts/montserrat-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="../css/styles.css">
<script defer src="/js/consent.js"></script>
<script defer src="/js/nav.js"></script>
<script defer src="/js/push.js"></script>
<script defer src="/js/assistant.js"></script>
<script>if(localStorage.getItem('theme')==='dark')document.documentElement.setAttribute('data-theme','dark');</script>
<style>
  .resource-hero{ max-width:820px; margin:0 auto; padding:90px 32px 60px; text-align:center; }
  .resource-hero h1{ font-size:clamp(2.2rem,5vw,3.2rem); margin-top:16px; line-height:1.15; }
  .resource-hero p{ margin-top:20px; font-size:1.05rem; max-width:560px; margin-left:auto; margin-right:auto; }
  .back-link{ display:inline-flex; align-items:center; gap:8px; font-size:13px; color:var(--muted); text-decoration:none; margin-bottom:8px; }
  .back-link:hover{ color:var(--accent); }

  .resource-layout{ max-width:960px; margin:0 auto; padding:0 32px 100px; display:grid; grid-template-columns:0.85fr 1.15fr; gap:56px; align-items:start; }
  @media (max-width:800px){ .resource-layout{ grid-template-columns:1fr; } }

    .book-cover{
    background:#0B0B0C; border-radius:var(--radius-md); aspect-ratio:3/4;
    display:flex; flex-direction:column; justify-content:center; padding:36px;
    box-shadow:var(--shadow-lg); position:relative; overflow:hidden;
  }
  .book-cover img{ position:absolute; inset:0; width:100%; height:100%; object-fit:cover; }
  .book-cover svg{ width:34px; margin-bottom:20px; position:relative; z-index:1; }
  .book-cover .tag{ font-family:'Montserrat',sans-serif; font-size:12px; color:#E0454F; letter-spacing:1px; text-transform:uppercase; margin-bottom:14px; position:relative; z-index:1; }
  .book-cover h2{ font-weight:600; color:#EDEDEA; font-size:1.25rem; line-height:1.3; position:relative; z-index:1; }

  .form-card{
    background:var(--surface); border:1px solid var(--line); border-radius:var(--radius-md);
    padding:36px 34px; min-height:360px; display:flex; flex-direction:column;
  }
  .form-step{ display:none; flex-direction:column; gap:18px; flex:1; }
  .form-step.active{ display:flex; }
  .form-progress{ display:flex; gap:6px; margin-bottom:24px; }
  .form-progress span{ height:3px; flex:1; background:var(--line); border-radius:2px; overflow:hidden; }
  .form-progress span.done{ background:var(--accent); }

  .field label{ display:block; font-size:12.5px; color:var(--muted); margin-bottom:8px; }
  .field input{
    width:100%; background:var(--bg); border:1px solid var(--line); border-radius:var(--radius-sm);
    padding:14px 16px; font-family:'Montserrat',sans-serif; font-size:14px; color:var(--text);
  }
  .field input:focus{ outline:none; border-color:var(--accent); }
  .field-error{ font-size:12px; color:var(--accent); margin-top:6px; display:none; }
  .field-error.show{ display:block; }

  .choice-row{ display:flex; gap:10px; }
  .choice-btn{
    flex:1; padding:14px; border:1px solid var(--line); border-radius:var(--radius-sm);
    background:var(--bg); color:var(--text); font-size:13.5px; text-align:center; transition:all .2s ease;
  }
  .choice-btn.selected{ border-color:var(--accent); background:var(--surface-2); color:var(--accent); }

  .conditional-field{ display:none; margin-top:10px; }
  .conditional-field.show{ display:block; }

  .form-nav{ display:flex; justify-content:space-between; align-items:center; margin-top:auto; padding-top:20px; }
  .form-nav .btn-back{ font-size:13px; color:var(--muted); background:none; border:none; cursor:pointer; }

  .success-state{ display:none; flex-direction:column; align-items:center; text-align:center; gap:14px; flex:1; justify-content:center; }
  .success-state.active{ display:flex; }
  .success-state svg{ width:48px; height:48px; color:#3E7A4C; }
</style>
</head>
<body>
<a href="#main" class="skip-link">Aller au contenu</a>

<nav class="site-nav" aria-label="Navigation principale">
  <a href="../index.html#hero" class="logo">
    <img class="logo-light" src="../images/Code_A-Z_Logo-no-bg.webp" alt="Code A-Z">
    <img class="logo-dark" src="../images/Code_A-Z_Logo-no-bg2.webp" alt="Code A-Z">
  </a>
  <div class="nav-links">
    <a href="../index.html#about">À propos</a>
    <a href="../index.html#portfolio">Portfolio</a>
    <a href="../blog.html">Blog</a>
    <a href="../emploi/index.html">Emplois</a>
  </div>
  <button class="theme-toggle" id="themeToggle" aria-label="Changer de thème">
    <svg class="icon-light" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
    <svg class="icon-dark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>
  </button>
</nav>

<main id="main">

<div class="resource-hero">
  <a href="../ressources.html" class="back-link">&larr; Toutes les ressources</a>
  <div class="eyebrow" style="justify-content:center;"><span class="dot"></span>Ressource gratuite · ${ebook.pages}</div>
  <h1>${ebook.title}</h1>
  <p>${ebook.excerpt}</p>
</div>

<div class="resource-layout">
    <div class="book-cover">
    ${ebook.cover ? `<img src="../${ebook.cover}" alt="Couverture du guide : ${ebook.title}">` : `
    <svg viewBox="0 0 100 100" fill="none"><path d="M15 20 L55 50 L15 80" stroke="#EDEDEA" stroke-width="9" stroke-linecap="square"/><path d="M30 30 L62 50 L30 70" stroke="#E0454F" stroke-width="7" stroke-linecap="square"/></svg>
    <div class="tag">Guide gratuit</div>
    <h2>${ebook.title}</h2>`}
  </div>

  <div class="form-card">
    <div class="form-progress">
      <span id="prog1" class="done"></span>
      <span id="prog2"></span>
      <span id="prog3"></span>
    </div>

    <form id="ebookForm">
      <div class="form-step active" data-step="1">
        <div class="field">
          <label for="fullname">Votre nom</label>
          <input type="text" id="fullname" autocomplete="name" aria-describedby="nameError" required>
          <div class="field-error" id="nameError" role="alert">Merci d'indiquer votre nom.</div>
        </div>
        <div class="field">
          <label for="email">Votre email</label>
          <input type="email" id="email" autocomplete="email" aria-describedby="emailError" required>
          <div class="field-error" id="emailError" role="alert">Cette adresse semble incomplète. Exemple : nom@gmail.com</div>
        </div>
        <div class="form-nav">
          <span></span>
          <button type="button" class="btn btn-primary" id="toStep2">Suivant →</button>
        </div>
      </div>

            <div class="form-step" data-step="2">
        <div class="field">
          <p class="form-privacy-note" style="margin:0 0 18px;">Ces deux questions sont <strong>facultatives</strong> : vous pouvez passer directement à l'étape suivante. Elles ne servent qu'à mieux vous conseiller, et uniquement si vous acceptez de recevoir nos conseils à l'étape 3.</p>
        <label id="hasCompanyLabel">Avez-vous déjà une entreprise ou une activité ? (facultatif)</label>
          <div class="choice-row" data-field="hasCompany" role="group" aria-labelledby="hasCompanyLabel">
            <button type="button" class="choice-btn">Oui</button>
            <button type="button" class="choice-btn">Non</button>
          </div>
          <div class="conditional-field" id="companyNameField">
            <input type="text" id="companyName" aria-label="Nom de votre entreprise" autocomplete="organization" placeholder="Nom de votre entreprise">
          </div>
        </div>
        <div class="field">
          <label id="hasWebsiteLabel">Avez-vous déjà un site web ? (facultatif)</label>
          <div class="choice-row" data-field="hasWebsite" role="group" aria-labelledby="hasWebsiteLabel">
            <button type="button" class="choice-btn">Oui</button>
            <button type="button" class="choice-btn">Non</button>
          </div>
          <div class="conditional-field" id="websiteUrlField">
            <input type="text" id="websiteUrl" aria-label="Lien de votre site" autocomplete="url" placeholder="Lien de votre site (ex: monsite.com)">
          </div>
        </div>
        <div class="form-nav">
          <button type="button" class="btn-back" id="toStep1">← Retour</button>
          <button type="button" class="btn btn-primary" id="toStep3">Suivant →</button>
        </div>
      </div>

      <div class="form-step" data-step="3">
        <p style="font-size:14px; color:var(--muted); line-height:1.7;">Le guide vous sera envoyé automatiquement par email dans les prochaines minutes.</p>
        <div class="field-consent"><input type="checkbox" id="consentEbook" required><label for="consentEbook">J'accepte que mon nom et mon e-mail soient utilisés pour m'envoyer ce guide, comme expliqué dans la <a href="../politique-confidentialite.html">politique de confidentialité</a>. Ils ne sont pas conservés après l'envoi.</label></div>
        <div class="field-consent"><input type="checkbox" id="consentNewsletter"><label for="consentNewsletter">(Facultatif) Je souhaite aussi recevoir occasionnellement des conseils par e-mail. Je peux me désinscrire à tout moment. Mes réponses facultatives de l'étape 2 ne sont conservées que si je coche cette case.</label></div>
        <div class="field-error" id="sendError" role="alert"></div>
        <div class="form-nav">
          <button type="button" class="btn-back" id="toStep2b">← Retour</button>
          <button type="submit" class="btn btn-primary" id="submitBtn">Recevoir mon ebook gratuitement</button>
        </div>
      </div>
    </form>

    <div class="success-state" id="successState">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4L12 14.01l-3-3"/></svg>
      <h2>C'est envoyé !</h2>
      <p style="font-size:13.5px; color:var(--muted);">Vérifiez votre boîte mail (et vos spams) dans quelques minutes.</p>
    </div>
  </div>
</div>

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
    <a href="../index.html#contact">Discuter d'un projet →</a>
  </div>
</footer>

<script>
  const EBOOK_ID = ${JSON.stringify(ebook.slug)};

  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (isDark) {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
      } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
      }
    });
  }

  const steps = document.querySelectorAll('.form-step');
  const progs = [document.getElementById('prog1'), document.getElementById('prog2'), document.getElementById('prog3')];
  const formData = { ebookId: EBOOK_ID, fullname:'', email:'', hasCompany:null, hasWebsite:null, companyName:'', websiteUrl:'', consent:false, newsletterConsent:false };

  function showStep(n) {
    steps.forEach(s => s.classList.toggle('active', s.dataset.step == n));
    progs.forEach((p, i) => p.classList.toggle('done', i < n));
  }

  function isValidEmail(email) {
    return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(email);
  }

  // Affiche ou retire l'erreur du champ concerné, et de lui seul
  function markField(id, errorId, ok) {
    document.getElementById(errorId).classList.toggle('show', !ok);
    document.getElementById(id).setAttribute('aria-invalid', String(!ok));
  }
  ['fullname', 'email'].forEach(id => {
    const el = document.getElementById(id);
    el.addEventListener('input', () => {
      if (el.getAttribute('aria-invalid') !== 'true') return;
      if (id === 'fullname') markField(id, 'nameError', el.value.trim().length >= 2);
      else markField(id, 'emailError', isValidEmail(el.value.trim()));
    });
  });
  // Touche Entrée : passer à l'étape suivante au lieu d'envoyer le formulaire incomplet
  document.getElementById('ebookForm').addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' || e.target.tagName !== 'INPUT') return;
    const step = document.querySelector('.form-step.active').dataset.step;
    if (step === '3') return;
    e.preventDefault();
    document.getElementById(step === '1' ? 'toStep2' : 'toStep3').click();
  });

  document.getElementById('toStep2').addEventListener('click', () => {
    const name = document.getElementById('fullname').value.trim();
    const email = document.getElementById('email').value.trim();
    const nameOk = name.length >= 2, emailOk = isValidEmail(email);
    markField('fullname', 'nameError', nameOk);
    markField('email', 'emailError', emailOk);
    if (!nameOk || !emailOk) {
      document.getElementById(nameOk ? 'email' : 'fullname').focus();
      return;
    }
    formData.fullname = name;
    formData.email = email;
    showStep(2);
  });

  document.getElementById('toStep1').addEventListener('click', () => showStep(1));
  document.getElementById('toStep2b').addEventListener('click', () => showStep(2));

  document.querySelectorAll('.choice-row').forEach(row => {
    row.querySelectorAll('.choice-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        row.querySelectorAll('.choice-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        formData[row.dataset.field] = btn.textContent.trim();

        const isYes = btn.textContent.trim() === 'Oui';
        if (row.dataset.field === 'hasCompany') {
          document.getElementById('companyNameField').classList.toggle('show', isYes);
          if (!isYes) { document.getElementById('companyName').value = ''; formData.companyName = ''; }
        }
        if (row.dataset.field === 'hasWebsite') {
          document.getElementById('websiteUrlField').classList.toggle('show', isYes);
          if (!isYes) { document.getElementById('websiteUrl').value = ''; formData.websiteUrl = ''; }
        }
      });
    });
  });

    document.getElementById('toStep3').addEventListener('click', () => {
    formData.companyName = document.getElementById('companyName').value.trim();
    formData.websiteUrl = document.getElementById('websiteUrl').value.trim();
    showStep(3);
  });

  document.getElementById('ebookForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    formData.consent = document.getElementById('consentEbook').checked;
    formData.newsletterConsent = document.getElementById('consentNewsletter').checked;
    if (!formData.consent) return;
    const submitBtn = document.getElementById('submitBtn');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Envoi en cours…';
    const sendError = document.getElementById('sendError');
    sendError.classList.remove('show');
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 20000);

    try {
      const res = await fetch('/api/send-ebook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
        signal: ctl.signal
      });
      if (!res.ok) throw new Error('Erreur serveur');

      document.getElementById('ebookForm').style.display = 'none';
      document.getElementById('successState').classList.add('active');
    } catch (err) {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Réessayer';
      sendError.textContent = ctl.signal.aborted
        ? "Nous n'avons pas reçu de confirmation : la connexion est peut-être trop lente. Regardez votre boîte mail, puis réessayez si besoin."
        : "Le guide n'a pas pu être envoyé. Réessayez, ou écrivez-nous à contact.codeaz@gmail.com.";
      sendError.classList.add('show');
    } finally {
      clearTimeout(timer);
    }
  });
</script>

</body>
</html>
`;
}

function build() {
  if (!fs.existsSync(EBOOKS_DIR)) { console.log('Aucun dossier content/ebooks trouvé.'); return; }
  const files = fs.readdirSync(EBOOKS_DIR).filter(f => f.endsWith('.json'));
  const manifest = [];

  files.forEach(file => {
    const ebook = JSON.parse(fs.readFileSync(path.join(EBOOKS_DIR, file), 'utf-8'));
    const html = pageTemplate(ebook);
    fs.writeFileSync(path.join(OUT_DIR, `${ebook.slug}.html`), html, 'utf-8');
    manifest.push(ebook);
  });

  fs.writeFileSync(path.join(OUT_DIR, 'ebooks.json'), JSON.stringify(manifest, null, 2), 'utf-8');
  console.log(`${files.length} ebook(s) généré(s) dans /ressources`);
}

build();