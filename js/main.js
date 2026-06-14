/* ============================================================
   DENTAL CLINIC WEBSITE — MAIN JS
   ============================================================ */

(function () {
  'use strict';

  /* ── Nav: sticky scroll shadow + active link ── */
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 10);
    });
  }

  /* ── Nav: mobile hamburger ── */
  const navToggle = document.getElementById('navToggle');
  const navLinks  = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('open');
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        navToggle.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
  }

  /* ── Active nav link ── */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  /* ── FAQ accordion ── */
  document.querySelectorAll('.faq-question').forEach(q => {
    q.addEventListener('click', () => {
      const item = q.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  /* ── Cookie consent ── */
  const cookieBanner = document.getElementById('cookieBanner');
  if (cookieBanner && !localStorage.getItem('cookie_consent')) {
    setTimeout(() => cookieBanner.classList.add('show'), 1500);
  }
  const acceptBtn  = document.getElementById('cookieAccept');
  const declineBtn = document.getElementById('cookieDecline');
  if (acceptBtn) {
    acceptBtn.addEventListener('click', () => {
      localStorage.setItem('cookie_consent', 'accepted');
      cookieBanner.classList.remove('show');
    });
  }
  if (declineBtn) {
    declineBtn.addEventListener('click', () => {
      localStorage.setItem('cookie_consent', 'declined');
      cookieBanner.classList.remove('show');
    });
  }

  /* ── Scroll-reveal animation ── */
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('animate-in');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.service-card, .team-card, .blog-card, .cert-item, .gallery-item')
    .forEach(el => {
      el.style.opacity = '0';
      observer.observe(el);
    });

  /* ── Smooth counter animation (stats) ── */
  function animateCount(el) {
    const target = parseInt(el.dataset.count, 10);
    if (isNaN(target)) return;
    const suffix = el.dataset.suffix || '';
    let current = 0;
    const step = Math.ceil(target / 60);
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = current.toLocaleString() + suffix;
      if (current >= target) clearInterval(timer);
    }, 25);
  }
  const statsObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('[data-count]').forEach(animateCount);
        statsObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.stats-bar, .hero-stats').forEach(el => statsObserver.observe(el));

  /* ── Contact / Booking form submit ── */
  document.querySelectorAll('form[data-form]').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const type = form.dataset.form;
      const btn = form.querySelector('[type="submit"]');
      const orig = btn.textContent;
      btn.disabled = true;
      btn.textContent = 'Sending…';
      setTimeout(() => {
        btn.disabled = false;
        btn.textContent = orig;
        const success = form.querySelector('.form-success');
        if (success) {
          success.classList.remove('hidden');
          setTimeout(() => success.classList.add('hidden'), 6000);
        }
        form.reset();
      }, 1400);
    });
  });

  /* ── Gallery lightbox (simple) ── */
  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (!img) return;
      const overlay = document.createElement('div');
      overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.92);z-index:9999;display:flex;align-items:center;justify-content:center;cursor:zoom-out;padding:20px';
      const pic = document.createElement('img');
      pic.src = img.src;
      pic.style.cssText = 'max-width:90vw;max-height:90vh;border-radius:12px;object-fit:contain;box-shadow:0 0 80px rgba(0,0,0,0.8)';
      const close = document.createElement('button');
      close.innerHTML = '✕';
      close.style.cssText = 'position:absolute;top:20px;right:24px;color:#fff;font-size:1.8rem;background:none;border:none;cursor:pointer;line-height:1';
      overlay.appendChild(pic);
      overlay.appendChild(close);
      document.body.appendChild(overlay);
      const remove = () => { document.body.removeChild(overlay); document.removeEventListener('keydown', esc); };
      const esc = e => { if (e.key === 'Escape') remove(); };
      overlay.addEventListener('click', remove);
      close.addEventListener('click', remove);
      document.addEventListener('keydown', esc);
    });
  });

  /* ── New/existing patient toggle on booking form ── */
  const patientToggle = document.getElementById('patientType');
  if (patientToggle) {
    patientToggle.addEventListener('change', () => {
      const referralGroup = document.getElementById('referralGroup');
      if (referralGroup) {
        referralGroup.style.display = patientToggle.value === 'new' ? 'block' : 'none';
      }
    });
  }

})();
