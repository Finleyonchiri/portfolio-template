/* ============================================================
   FINLEY O. NYABUGA — Portfolio JS
   © 2025 Finley Nyabuga · talesme.top
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── CUSTOM CURSOR ─────────────────────────────────────── */
  const dot  = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');

  if (dot && ring) {
    let mx = 0, my = 0, rx = 0, ry = 0;

    document.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      dot.style.left  = mx + 'px';
      dot.style.top   = my + 'px';
    });

    const lerp = (a, b, t) => a + (b - a) * t;
    const animateCursor = () => {
      rx = lerp(rx, mx, 0.12);
      ry = lerp(ry, my, 0.12);
      ring.style.left = rx + 'px';
      ring.style.top  = ry + 'px';
      requestAnimationFrame(animateCursor);
    };
    animateCursor();

    document.querySelectorAll('a, button, .card, .tag, .social-icon').forEach(el => {
      el.addEventListener('mouseenter', () => {
        dot.style.transform  = 'translate(-50%,-50%) scale(0.5)';
        ring.style.transform = 'translate(-50%,-50%) scale(1.8)';
        ring.style.background = 'rgba(99,228,133,0.08)';
      });
      el.addEventListener('mouseleave', () => {
        dot.style.transform  = 'translate(-50%,-50%) scale(1)';
        ring.style.transform = 'translate(-50%,-50%) scale(1)';
        ring.style.background = 'transparent';
      });
    });
  }

  /* ── SCROLL PROGRESS BAR ───────────────────────────────── */
  const progressBar = document.querySelector('.progress-bar');
  if (progressBar) {
    window.addEventListener('scroll', () => {
      const total  = document.body.scrollHeight - window.innerHeight;
      const pct    = (window.scrollY / total) * 100;
      progressBar.style.width = pct + '%';
    });
  }

  /* ── STICKY NAV ────────────────────────────────────────── */
  const nav = document.querySelector('.nav');
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 60);
    });
  }

  /* ── MOBILE MENU ───────────────────────────────────────── */
  const hamburger  = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.nav__mobile');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
      document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ── SCROLL REVEAL ─────────────────────────────────────── */
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => revealObs.observe(el));

  /* ── SKILL BARS ────────────────────────────────────────── */
  const skillBars = document.querySelectorAll('.skill-bar__fill');
  const skillObs  = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const pct    = target.dataset.pct || '80';
        setTimeout(() => { target.style.width = pct + '%'; }, 200);
        skillObs.unobserve(target);
      }
    });
  }, { threshold: 0.3 });
  skillBars.forEach(b => skillObs.observe(b));

  /* ── COUNTER ANIMATION ─────────────────────────────────── */
  const counters = document.querySelectorAll('[data-count]');
  const countObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el     = entry.target;
        const target = parseInt(el.dataset.count, 10);
        const suffix = el.dataset.suffix || '';
        let current  = 0;
        const step   = Math.ceil(target / 60);
        const timer  = setInterval(() => {
          current += step;
          if (current >= target) { current = target; clearInterval(timer); }
          el.textContent = current + suffix;
        }, 25);
        countObs.unobserve(el);
      }
    });
  }, { threshold: 0.4 });
  counters.forEach(c => countObs.observe(c));

  /* ── ACTIVE NAV LINK (scroll spy) ──────────────────────── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav__links a');
  const spyObs    = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(l => l.classList.remove('active'));
        const match = document.querySelector(`.nav__links a[href="#${entry.target.id}"]`);
        if (match) match.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach(s => spyObs.observe(s));

  /* ── TOAST ──────────────────────────────────────────────── */
  window.showToast = function(msg = 'Done!', duration = 3000) {
    let toast = document.querySelector('.toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), duration);
  };

  /* ── CONTACT FORM ──────────────────────────────────────── */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      btn.textContent = 'Sending…';
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = 'Send Message';
        btn.disabled = false;
        contactForm.reset();
        showToast('✓ Message sent! I\'ll reply within 24h.');
      }, 1500);
    });
  }

  /* ── TYPED TEXT EFFECT ─────────────────────────────────── */
  const typedEls = document.querySelectorAll('[data-typed]');
  typedEls.forEach(el => {
    const words  = el.dataset.typed.split('|');
    let wi = 0, ci = 0, deleting = false;
    const type = () => {
      const word    = words[wi];
      el.textContent = deleting ? word.slice(0, ci--) : word.slice(0, ci++);
      if (!deleting && ci > word.length)   { deleting = true; setTimeout(type, 1400); return; }
      if ( deleting && ci < 0)             { deleting = false; wi = (wi + 1) % words.length; }
      setTimeout(type, deleting ? 55 : 95);
    };
    type();
  });

  /* ── PARALLAX ──────────────────────────────────────────── */
  const parallaxEls = document.querySelectorAll('[data-parallax]');
  if (parallaxEls.length) {
    window.addEventListener('scroll', () => {
      const sy = window.scrollY;
      parallaxEls.forEach(el => {
        const speed = parseFloat(el.dataset.parallax) || 0.3;
        el.style.transform = `translateY(${sy * speed}px)`;
      });
    }, { passive: true });
  }

  /* ── TILT CARDS ────────────────────────────────────────── */
  document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 12;
      const y = ((e.clientY - rect.top ) / rect.height - 0.5) * 12;
      card.style.transform = `perspective(800px) rotateY(${x}deg) rotateX(${-y}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(800px) rotateY(0) rotateX(0) translateY(0)';
    });
  });

  /* ── PROJECT FILTER ────────────────────────────────────── */
  const filterBtns     = document.querySelectorAll('[data-filter]');
  const projectItems   = document.querySelectorAll('[data-category]');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      projectItems.forEach(item => {
        const show = filter === 'all' || item.dataset.category === filter;
        item.style.opacity    = show ? '1' : '0';
        item.style.transform  = show ? 'scale(1)' : 'scale(0.9)';
        item.style.pointerEvents = show ? '' : 'none';
        item.style.position   = show ? '' : 'absolute';
        if (filter !== 'all') {
          item.style.display = show ? '' : 'none';
        } else {
          item.style.display = '';
        }
      });
    });
  });

  /* ── MARQUEE DUPLICATE ─────────────────────────────────── */
  const marquee = document.querySelector('.marquee-track');
  if (marquee) {
    marquee.innerHTML += marquee.innerHTML;
  }

});
