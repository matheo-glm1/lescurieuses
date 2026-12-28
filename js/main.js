document.addEventListener('DOMContentLoaded', () => {

  // NAV scroll
  const navbar = document.getElementById('navbar');
  // Pages intérieures : barre de navigation toujours opaque (<body class="nav-solid">)
  if (navbar && document.body.classList.contains('nav-solid')) navbar.classList.add('solid');
  if (navbar) {
    const updateNav = () => navbar.classList.toggle('scrolled', window.scrollY > 60);
    window.addEventListener('scroll', updateNav, { passive: true });
    updateNav();
  }

  // Active link highlighting
  // URL propres : /programme (GitHub Pages sert programme.html) ; les anciennes adresses en .html restent reconnues
  const currentPage = window.location.pathname.split('/').pop().replace(/\.html$/, '').replace(/^index$/, '') || './';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    }
  });

  // Burger menu
  const burger = document.getElementById('burger');
  const navLinks = document.getElementById('nav-links');
  if (burger && navLinks) {
    const setMenu = (open) => {
      navLinks.classList.toggle('open', open);
      document.body.classList.toggle('menu-open', open);
      burger.setAttribute('aria-expanded', open);
      burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    };
    burger.setAttribute('aria-controls', 'nav-links');
    burger.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => setMenu(false));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) { setMenu(false); burger.focus(); }
    });
    window.matchMedia('(min-width: 769px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });
  }

  // Scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: 0.1 });
    reveals.forEach(el => observer.observe(el));
  }

  // Counter animation
  const counters = document.querySelectorAll('.counter');
  if (counters.length) {
    const cObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.done) {
          entry.target.dataset.done = '1';
          const target = parseInt(entry.target.dataset.target);
          const duration = 1500;
          const start = performance.now();
          const run = (now) => {
            const p = Math.min((now - start) / duration, 1);
            const ease = 1 - Math.pow(1 - p, 3);
            entry.target.textContent = Math.round(ease * target);
            if (p < 1) requestAnimationFrame(run);
          };
          requestAnimationFrame(run);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(c => cObserver.observe(c));
  }

  // Salary bars animation (impact.html)
  const bars = document.querySelectorAll('.salaire-bar[data-width]');
  if (bars.length) {
    const barObserver = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const w = Math.min(100, Math.max(0, parseFloat(e.target.dataset.width) || 0));
          e.target.style.width = w + '%';
          barObserver.unobserve(e.target);
        }
      });
    }, { threshold: 0.5 });
    bars.forEach(b => barObserver.observe(b));
  }

  // Sommaire de la frise (impact.html) : surligne l'étape en cours de lecture
  const steps = [...document.querySelectorAll('.timeline-nav-item')]
    .map(item => ({ item, step: document.getElementById(item.hash.slice(1))?.closest('.timeline-step') }))
    .filter(({ step }) => step);
  if (steps.length) {
    const updateSteps = () => {
      const passed = steps.filter(({ step }) => step.getBoundingClientRect().top < 170);
      const current = passed[passed.length - 1] || steps[0];
      steps.forEach(s => s.item.classList.toggle('active', s === current));
    };
    window.addEventListener('scroll', updateSteps, { passive: true });
    updateSteps();
  }

  // Smooth page transitions
  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    // Uniquement les liens internes relatifs (pas de "javascript:", "//", "http", "mailto", ancres)
    if (href && /^(\.\/|[a-z0-9-]+(#[\w-]*)?)$/i.test(href)) {
      link.addEventListener('click', (e) => {
        // Let the browser handle new-tab / modified clicks normally
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0 || link.target === '_blank') return;
        // Lien vers une section de la page déjà ouverte : aucun rechargement, donc pas de fondu (sinon la page reste blanche)
        if (link.hash && link.pathname === window.location.pathname) return;
        e.preventDefault();
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.25s ease';
        setTimeout(() => { window.location.href = href; }, 250);
      });
    }
  });

  // Fade in on page load
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.35s ease';
  requestAnimationFrame(() => {
    requestAnimationFrame(() => { document.body.style.opacity = '1'; });
  });

  // Restore visibility when the page comes back from the back/forward cache
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) document.body.style.opacity = '1';
  });

});
