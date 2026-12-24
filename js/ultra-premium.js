/* WanderWise Ultra Premium interactions — no external library required. */
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const root = document.documentElement;

  // Scroll progress line
  const progress = document.createElement('div');
  progress.className = 'ww-scroll-progress';
  progress.setAttribute('aria-hidden', 'true');
  document.body.appendChild(progress);

  let scrollTick = false;
  const updateScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const value = max > 0 ? (window.scrollY / max) * 100 : 0;
    progress.style.transform = `scaleX(${value / 100})`;
    document.body.classList.toggle('ww-scrolled', window.scrollY > 24);
    scrollTick = false;
  };
  window.addEventListener('scroll', () => {
    if (!scrollTick) { requestAnimationFrame(updateScroll); scrollTick = true; }
  }, { passive: true });
  updateScroll();

  // Reveal content progressively as it enters the viewport.
  const revealTargets = document.querySelectorAll(
    'main > section, .section-head, .card, .feature, .testimonial, .form-card, .detail-image, .table-wrap, .stat, .admin-side, .admin-main'
  );
  revealTargets.forEach((el, index) => {
    if (el.classList.contains('hero') || el.classList.contains('page-hero')) return;
    el.classList.add('ww-reveal');
    if (el.classList.contains('card') || el.classList.contains('feature') || el.classList.contains('testimonial')) {
      el.style.setProperty('--ww-delay', `${Math.min(index % 4, 3) * 75}ms`);
    }
  });

  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('ww-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealTargets.forEach(el => { if (!el.classList.contains('hero') && !el.classList.contains('page-hero')) observer.observe(el); });
  } else {
    revealTargets.forEach(el => el.classList.add('ww-visible'));
  }

  // Premium pointer lighting and subtle depth — deliberately no fake cursor dot.
  if (finePointer && !reduceMotion) {
    window.addEventListener('pointermove', event => {
      root.style.setProperty('--ww-pointer-x', `${event.clientX}px`);
      root.style.setProperty('--ww-pointer-y', `${event.clientY}px`);
    }, { passive: true });

    document.querySelectorAll('.card, .feature, .testimonial, .form-card, .search-panel, .stat').forEach(card => {
      card.classList.add('ww-tilt');
      card.addEventListener('pointermove', event => {
        if (event.pointerType !== 'mouse') return;
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        card.style.setProperty('--ww-mx', `${x * 100}%`);
        card.style.setProperty('--ww-my', `${y * 100}%`);
        if (card.classList.contains('card')) {
          card.style.setProperty('--ww-ry', `${(x - .5) * 5}deg`);
          card.style.setProperty('--ww-rx', `${(.5 - y) * 4}deg`);
        }
      });
      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--ww-ry', '0deg');
        card.style.setProperty('--ww-rx', '0deg');
      });
    });

    // Gentle parallax for the home hero background, not the text or controls.
    const hero = document.querySelector('.hero');
    if (hero) {
      hero.addEventListener('pointermove', event => {
        const rect = hero.getBoundingClientRect();
        const dx = (event.clientX - rect.left) / rect.width - .5;
        const dy = (event.clientY - rect.top) / rect.height - .5;
        hero.style.setProperty('--ww-hero-x', `${dx * -12}px`);
        hero.style.setProperty('--ww-hero-y', `${dy * -9}px`);
      });
      hero.addEventListener('pointerleave', () => {
        hero.style.setProperty('--ww-hero-x', '0px');
        hero.style.setProperty('--ww-hero-y', '0px');
      });
    }
  }

  // Magnetic micro-movement for prominent buttons.
  if (finePointer && !reduceMotion) {
    document.querySelectorAll('.btn-primary, .btn-dark, .hero-actions .btn').forEach(btn => {
      btn.addEventListener('pointermove', event => {
        const r = btn.getBoundingClientRect();
        const dx = event.clientX - (r.left + r.width / 2);
        const dy = event.clientY - (r.top + r.height / 2);
        btn.style.setProperty('--ww-btn-x', `${dx * .07}px`);
        btn.style.setProperty('--ww-btn-y', `${dy * .10}px`);
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.setProperty('--ww-btn-x', '0px');
        btn.style.setProperty('--ww-btn-y', '0px');
      });
    });
  }

  // Ripple feedback on button clicks.
  document.addEventListener('click', event => {
    const button = event.target.closest('button, .btn');
    if (!button || reduceMotion) return;
    const rect = button.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.className = 'ww-ripple';
    ripple.style.left = `${event.clientX ? event.clientX - rect.left : rect.width / 2}px`;
    ripple.style.top = `${event.clientY ? event.clientY - rect.top : rect.height / 2}px`;
    button.appendChild(ripple);
    window.setTimeout(() => ripple.remove(), 650);
  });

  // Smooth cross-page transition for internal navigation only.
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link || reduceMotion || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (link.target === '_blank' || link.hasAttribute('download')) return;
    const url = new URL(link.href, window.location.href);
    if (url.origin !== location.origin || url.pathname === location.pathname && url.search === location.search) return;
    if (!/\.html?$/.test(url.pathname)) return;
    event.preventDefault();
    document.body.classList.add('ww-page-leaving');
    window.setTimeout(() => { location.href = url.href; }, 190);
  });

  // Small entrance treatment after each page load.
  requestAnimationFrame(() => document.body.classList.add('ww-page-ready'));
})();
