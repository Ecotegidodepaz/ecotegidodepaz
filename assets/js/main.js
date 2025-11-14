// assets/js/main.js
(() => {
  'use strict';

  // Util: normaliza el nombre de archivo y ruta sin query/hash
  const currentPath = (() => {
    const p = (window.location.pathname || '').toLowerCase();
    // último segmento, sin trailing slash
    let last = p.endsWith('/') ? p.slice(0, -1) : p;
    last = last.split('/').pop();
    return last || 'index.html';
  })();

  // 1) Activo en navegación (soporta .html y URLs limpias)
  // Limita al nav principal si existe (#primary-nav); si no, usa primer nav.
  const primaryNav = document.getElementById('primary-nav') || document.querySelector('nav');
  if (primaryNav) {
    const links = primaryNav.querySelectorAll('a[href]');
    links.forEach(a => {
      const href = (a.getAttribute('href') || '').toLowerCase();
      // Normaliza comparaciones
      const target = href.split('#')[0];
      const targetFile = target.split('/').pop() || 'index.html';
      const matchesFile = targetFile === currentPath;
      const matchesClean = target && window.location.pathname.endsWith(target) && !target.includes('.html');

      if (matchesFile || matchesClean) {
        a.classList.add('active');
        a.setAttribute('aria-current', 'page');
      }
    });
  }

  // 2) Menú móvil (btn #menubtn, panel #mobilemenu) o alternativa con .nav-toggle y .nav
  const btn = document.getElementById('menubtn') || document.querySelector('.nav-toggle');
  const menu = document.getElementById('mobilemenu') || document.querySelector('.nav');

  if (btn && menu) {
    const toggleMenu = (forceOpen) => {
      const isHiddenClass = menu.classList.contains('hidden');
      const willOpen = typeof forceOpen === 'boolean' ? forceOpen : isHiddenClass;
      // Caso panel tipo “hidden”
      if (menu.id === 'mobilemenu' || menu.classList.contains('hidden')) {
        menu.classList.toggle('hidden', !willOpen ? true : false);
        menu.classList.toggle('hidden', willOpen ? false : true); // asegura estado
      } else {
        // Caso .nav con data-open
        menu.setAttribute('data-open', String(willOpen));
      }
      btn.setAttribute('aria-expanded', String(willOpen));
      document.body.style.overflow = willOpen ? 'hidden' : '';
    };

    btn.addEventListener('click', () => toggleMenu());

    // Cerrar al presionar Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        btn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
        if (menu.id === 'mobilemenu') menu.classList.add('hidden');
        else menu.setAttribute('data-open', 'false');
      }
    });

    // Cerrar al hacer clic en un enlace dentro del menú móvil
    menu.addEventListener('click', (e) => {
      const t = e.target;
      if (t && t.closest('a')) {
        btn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
        if (menu.id === 'mobilemenu') menu.classList.add('hidden');
        else menu.setAttribute('data-open', 'false');
      }
    });
  }

  // 3) Parallax suave del hero (respetando prefers-reduced-motion)
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const heroImg = document.querySelector('[data-parallax] img');
  if (heroImg && !prefersReduced) {
    const onScroll = () => {
      const y = window.scrollY || window.pageYOffset || 0;
      const offset = Math.min(40, y * 0.06); // máx 40px
      heroImg.style.transform = `translateY(${offset}px) scale(1.03)`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // 4) Año en footer si existe #y
  const y = document.getElementById('y');
  if (y) y.textContent = new Date().getFullYear();

})();