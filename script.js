/* ═══════════════════════════════════════════════════════════════
   Scout Security — script.js
═══════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  // ── Efeito no scroll na barra de navegação ──────────────────────────────────────
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScroll = scrollY;
  }, { passive: true });


  // ── Menu no mobile ───────────────────────────────────────────────
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  const overlay   = document.getElementById('mobileOverlay');

  function openMenu() {
    navLinks.classList.add('open');
    overlay.classList.add('show');
    hamburger.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeMenu() {
    navLinks.classList.remove('open');
    overlay.classList.remove('show');
    hamburger.classList.remove('open');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    navLinks.classList.contains('open') ? closeMenu() : openMenu();
  });
  overlay.addEventListener('click', closeMenu);

  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', closeMenu);
  });


  // ── Links de navegação continuam ativos ao scrollar ─────────────────────────────────
  const sections = document.querySelectorAll('section[id]');
  const allLinks  = document.querySelectorAll('.nav-link');

  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        allLinks.forEach(l => {
          l.classList.toggle('active', l.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });

  sections.forEach(s => sectionObserver.observe(s));


  // ── Reveal no scroll ─────────────────────────────────────────────
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -60px 0px', threshold: 0.1 });

  revealElements.forEach(el => revealObserver.observe(el));


  // ── Encontros animados ─────────────────────────────────────────
  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const duration = 1800;
    const step = 16;
    const increment = target / (duration / step);
    let current = 0;

    const timer = setInterval(() => {
      current = Math.min(current + increment, target);
      el.textContent = Math.floor(current);
      if (current >= target) clearInterval(timer);
    }, step);
  }

  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.stat-num[data-target]').forEach(num => {
          animateCounter(num);
        });
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  const statsRow = document.querySelector('.stats-row');
  if (statsRow) counterObserver.observe(statsRow);


  // ── Rolagem suave com deslocamento ──────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const navH = parseInt(getComputedStyle(document.documentElement)
        .getPropertyValue('--nav-h')) || 80;
      const top = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });


  // ── paralaxe sutil na aba herói ────────────────────────────────────
  const heroVisual = document.querySelector('.hero-visual');
  if (heroVisual && window.innerWidth > 900) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      heroVisual.style.transform = `translateY(${y * 0.18}px)`;
    }, { passive: true });
  }


  // ── Rastro brilhante do cursor na aba herói (só desktop) ───────────────
  const hero = document.querySelector('.hero');
  if (hero && window.innerWidth > 900 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    hero.addEventListener('mousemove', e => {
      const rect = hero.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const dot = document.createElement('div');
      dot.style.cssText = `
        position:absolute;
        left:${x}px;top:${y}px;
        width:4px;height:4px;
        border-radius:50%;
        background:rgba(80,88,39,0.6);
        pointer-events:none;
        transform:translate(-50%,-50%);
        z-index:3;
        animation:fadeOut 0.8s ease forwards;
      `;
      hero.appendChild(dot);
      setTimeout(() => dot.remove(), 800);
    });

    // Adicionar o fadeout dinamicamente
    if (!document.getElementById('trail-style')) {
      const s = document.createElement('style');
      s.id = 'trail-style';
      s.textContent = '@keyframes fadeOut { from{opacity:0.7;transform:translate(-50%,-50%) scale(1)} to{opacity:0;transform:translate(-50%,-50%) scale(3)} }';
      document.head.appendChild(s);
    }
  }


  // ── Efeito de ondulacao na navbar/clique no feedback ───────────────────────
  allLinks.forEach(link => {
    link.addEventListener('click', function () {
      this.style.color = 'var(--olive-mid)';
      setTimeout(() => { this.style.color = ''; }, 400);
    });
  });


  // ── Micro interação ao passar mouse no card(desktop) ─────────────────────
  if (window.innerWidth > 900) {
    document.querySelectorAll('.service-card').forEach(card => {
      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width  - 0.5;
        const y = (e.clientY - r.top)  / r.height - 0.5;
        card.style.transform = `translateY(-8px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.transition = 'all 0.5s cubic-bezier(0.4,0,0.2,1)';
      });
    });
  }

})();