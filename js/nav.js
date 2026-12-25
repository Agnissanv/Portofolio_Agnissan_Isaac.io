/* ==========================================================================
   Code A-Z — nav.js : menu mobile, commun à toutes les pages.
   - si la page contient déjà #mobileMenu et #burgerBtn (accueil), il les utilise ;
   - sinon il les crée à partir de MENU.
   Pour modifier le menu mobile des sous-pages : changer MENU ci-dessous.
   ========================================================================== */
(function () {
  'use strict';
  var MENU = [
    ['À propos', '/index.html#about'],
    ['Services', '/index.html#services'],
    ['Portfolio', '/index.html#portfolio'],
    ['Tarifs', '/index.html#tarifs'],
    ['Blog', '/blog.html'],
    ['Emplois', '/emploi/index.html'],
    ['Contact', '/index.html#contact']
  ];
  var nav = document.querySelector('nav.site-nav');
  if (!nav) return;

  var burger = document.getElementById('burgerBtn');
  if (!burger) {
    burger = document.createElement('button');
    burger.type = 'button';
    burger.id = 'burgerBtn';
    burger.className = 'nav-burger';
    burger.innerHTML = '<span></span><span></span><span></span>';
    var box = document.createElement('div');
    box.className = 'nav-cta';
    [].slice.call(nav.children).forEach(function (el) {
      if (el.classList.contains('theme-toggle')) box.appendChild(el);
    });
    box.appendChild(burger);
    nav.appendChild(box);
  }

  var menu = document.getElementById('mobileMenu');
  if (!menu) {
    menu = document.createElement('div');
    menu.id = 'mobileMenu';
    menu.className = 'mobile-menu';
    var path = location.pathname;
    MENU.forEach(function (item) {
      var a = document.createElement('a');
      a.href = item[1];
      a.textContent = item[0];
      if (item[1] === path || (item[0] === 'Services' && path.indexOf('/services/') === 0) || (item[0] === 'Blog' && path.indexOf('/blog/') === 0) || (item[0] === 'Emplois' && path.indexOf('/emploi/') === 0)) {
        a.className = 'active';
        if (item[1] === path) a.setAttribute('aria-current', 'page');
      }
      menu.appendChild(a);
    });
    nav.parentNode.insertBefore(menu, nav.nextSibling);
  }

  burger.setAttribute('aria-controls', 'mobileMenu');

  function isOpen() { return menu.classList.contains('open'); }
  function set(open, returnFocus) {
    menu.classList.toggle('open', open);
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    document.documentElement.classList.toggle('menu-open', open);
    if (!open && returnFocus) burger.focus();
  }
  set(false);

  burger.addEventListener('click', function () { set(!isOpen()); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', function (e) {
    if (!isOpen()) return;
    if (e.key === 'Escape') { set(false, true); return; }
    if (e.key !== 'Tab') return;
    // Le clavier reste dans le menu ouvert : bouton, puis liens, puis retour au bouton
    var items = [burger].concat([].slice.call(menu.querySelectorAll('a')));
    var i = items.indexOf(document.activeElement);
    e.preventDefault();
    items[i < 0 ? 0 : (i + (e.shiftKey ? -1 : 1) + items.length) % items.length].focus();
  });
  var wide = window.matchMedia('(min-width:901px)');
  var onWide = function (q) { if (q.matches && isOpen()) set(false); };
  if (wide.addEventListener) wide.addEventListener('change', onWide); else if (wide.addListener) wide.addListener(onWide);
})();
