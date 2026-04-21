/* AEON — site scripts
   - sticky-header state
   - mobile nav
   - reveal-on-scroll
   - signup form (localStorage) + toast
   - blog category filters
   - footer year
*/

(() => {
  'use strict';

  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // ---- Footer year ----
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---- Sticky header shadow ----
  const header = $('#siteHeader');
  if (header) {
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // ---- Mobile nav ----
  const toggle = $('.nav-toggle');
  const menu   = $('#primaryMenu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const open = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    $$('#primaryMenu a').forEach(a => a.addEventListener('click', () => {
      menu.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }));
  }

  // ---- Reveal on scroll ----
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    $$('.reveal').forEach((el, i) => {
      el.style.transitionDelay = `${Math.min(i * 40, 240)}ms`;
      io.observe(el);
    });
  } else {
    $$('.reveal').forEach(el => el.classList.add('is-visible'));
  }

  // ---- Toast ----
  const toast = $('#toast');
  let toastTimer;
  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 3600);
  };

  // ---- Signup forms (frontend-only persistence) ----
  const STORAGE_KEY = 'aeon.signups.v1';

  const isValidEmail = (v) => {
    if (!v) return false;
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
  };

  const getStored = () => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); }
    catch { return []; }
  };

  const addSignup = (entry) => {
    const list = getStored();
    if (list.some(e => e.email?.toLowerCase() === entry.email.toLowerCase())) {
      return { duplicate: true };
    }
    list.push({ ...entry, at: new Date().toISOString() });
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); } catch { /* ignore */ }
    return { duplicate: false };
  };

  $$('form[data-signup]').forEach((form) => {
    const status = $('.form-status', form);
    const emailInput = $('input[type="email"]', form);

    const setStatus = (msg, kind = '') => {
      if (!status) return;
      status.textContent = msg;
      status.classList.remove('is-error', 'is-success');
      if (kind) status.classList.add(`is-${kind}`);
    };

    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const email = (emailInput?.value || '').trim();

      if (!isValidEmail(email)) {
        setStatus('Please enter a valid email address.', 'error');
        emailInput?.focus();
        return;
      }

      const data = Object.fromEntries(new FormData(form).entries());
      const { duplicate } = addSignup(data);

      if (duplicate) {
        setStatus("You're already on the list — thank you.", 'success');
        showToast("You're already on the list.");
      } else {
        setStatus("You're in. We'll be in touch.", 'success');
        showToast('Thanks — you\'re on the AEON list.');
      }

      form.reset();
    });
  });

  // ---- Blog filters ----
  const chips = $$('.blog-filters .chip');
  const posts = $$('.post-card');
  const empty = $('.blog-empty');

  if (chips.length && posts.length) {
    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        chips.forEach(c => c.classList.remove('is-active'));
        chip.classList.add('is-active');

        const filter = chip.dataset.filter;
        let visible = 0;

        posts.forEach(card => {
          const cat = card.dataset.category;
          const show = filter === 'all' || cat === filter;
          card.hidden = !show;
          if (show) visible++;
        });

        if (empty) empty.hidden = visible !== 0;
      });
    });
  }

  // ---- Smooth anchor focus (a11y) ----
  document.addEventListener('click', (ev) => {
    const link = ev.target.closest('a[href^="#"]');
    if (!link) return;
    const id = link.getAttribute('href').slice(1);
    if (!id) return;
    const target = document.getElementById(id);
    if (!target) return;
    // Let native smooth scroll handle motion; shift focus after a beat.
    setTimeout(() => {
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }, 400);
  });
})();
