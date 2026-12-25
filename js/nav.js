/* ==========================================================================
   Code A-Z — nav.js : menu mobile, commun à toutes les pages.
   Il reprend les liens du menu du haut, définis dans scripts/build-layout.js.
   ========================================================================== */
(function () {
  'use strict';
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
    // Mêmes liens que le menu du haut, puis le bouton de devis
    [].slice.call(nav.querySelectorAll('.nav-links a, .nav-devis')).forEach(function (link) {
      var a = document.createElement('a');
      a.href = link.getAttribute('href');
      a.textContent = link.textContent;
      if (link.classList.contains('nav-devis')) a.className = 'btn btn-primary';
      else if (link.classList.contains('active')) a.className = 'active';
      if (link.getAttribute('aria-current')) a.setAttribute('aria-current', 'page');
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
