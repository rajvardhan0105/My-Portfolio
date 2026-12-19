/* ==========================================================================
   RAJVARDHAN SINGH — PORTFOLIO SCRIPT
   Clean, dependency-free vanilla JS. Accessible, resilient, fast.
   ========================================================================== */

'use strict';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const CASE_STUDIES = {
  visionai: {
    badge: 'NIELIT Ropar · AI & Vision',
    title: 'VisionAI',
    subtitle: 'Assistive Computer Vision & OCR System · June 2026',
    overview:
      'Built during summer training at the National Institute of Electronics & Information Technology (NIELIT), Ropar, VisionAI is a Python and Gradio assistive vision system combining Florence-2 and RapidOCR (PP-OCRv4 ONNX) for scene captioning, obstacle detection, and skewed-text OCR across images and live camera feeds.',
    highlights: [
      'Implemented an OpenCV preprocessing pipeline for blur and brightness assessment, adaptive gamma correction, and contrast enhancement.',
      'Added frame-drift filtering to suppress redundant model inference on static camera scenes.',
      'Integrated dual-mode voice synthesis (Microsoft Edge-TTS with offline Windows SAPI5 fallback), keyboard accessibility shortcuts, and visual HUD corridor overlays (Left, Center, Right).',
      'Built an automated unit and integration test suite in pytest covering image quality enhancement, OCR reading-order sorting, spatial corridor logic, and session state management.',
    ],
    tech: ['Python', 'Gradio', 'Florence-2', 'RapidOCR (ONNX)', 'OpenCV', 'Edge-TTS', 'SAPI5', 'Pytest'],
    links: [
      { label: 'View Repository', href: 'https://github.com/rajvardhan0105/VisionAI', primary: true, icon: 'fa-brands fa-github' },
    ],
  },
  agriinsight: {
    badge: 'Data & ML Platform',
    title: 'AgriInsight Analytics',
    subtitle: '10-Page Agriculture & Mandi Analytics Platform · November 2026',
    overview:
      'An academic and personal analytics platform unifying crop production, weather, soil health, and mandi market prices inside a normalized SQLite and MySQL database schema — designed around strict data integrity, RBAC security, and reproducible forecasting.',
    highlights: [
      'Implemented CSV and Excel ingestion with schema validation, unit standardization, and explicit NULL preservation so missing values are never silently converted to zeroes.',
      'Added Argon2 password hashing with Admin, Analyst, and Viewer role-based access control.',
      'Built chronological yield and price forecasting comparisons against baseline models plus downloadable PDF (ReportLab) and Excel (OpenPyXL) reports.',
      'Wrote an automated pytest suite covering file validation, unit cleaning, KPI calculations, RBAC rules, and report exports.',
    ],
    tech: ['Python', 'Streamlit', 'MySQL', 'SQLite', 'Pandas', 'NumPy', 'Scikit-learn', 'Plotly', 'Argon2', 'Pytest'],
    links: [
      { label: 'View GitHub', href: 'https://github.com/rajvardhan0105', primary: true, icon: 'fa-brands fa-github' },
    ],
  },
  citycare: {
    badge: 'Full Stack Civic App',
    title: 'CityCare',
    subtitle: 'Smart City Issue Reporting & Management System',
    overview:
      'A full-stack civic issue reporting platform built with React 18, TypeScript, Vite, Tailwind CSS, and Firebase (Auth, Firestore, Storage, Cloud Functions), offering dedicated portals for Citizens and Municipal Administrators.',
    highlights: [
      'Implemented geo-tagged complaint submission with interactive Leaflet maps, multi-image uploads, live status history timelines, and SLA countdown tracking.',
      'Built interactive CSV and chart views using TanStack Table and Recharts.',
      'Added role-based routing (citizen vs admin), Zod form validation, Firestore security rules, an offline demo workspace store, and automated Vitest unit/component tests.',
    ],
    tech: ['React 18', 'TypeScript', 'Vite', 'Tailwind CSS', 'Leaflet', 'Recharts', 'Firebase', 'Zod', 'Vitest'],
    links: [
      { label: 'View GitHub', href: 'https://github.com/rajvardhan0105', primary: true, icon: 'fa-brands fa-github' },
    ],
  },
};

function onReady(fn) {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', fn);
  } else {
    fn();
  }
}

/* --------------------------------------------------------------------------
   1. TOAST HELPER
   -------------------------------------------------------------------------- */
let toastTimer = null;
function showToast(message) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

/* --------------------------------------------------------------------------
   2. THEME TOGGLE (dark / light, persisted)
   -------------------------------------------------------------------------- */
function initTheme() {
  const root = document.documentElement;
  const toggle = document.getElementById('theme-toggle');
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  const KEY = 'rs-portfolio-theme';

  function apply(theme) {
    root.setAttribute('data-theme', theme);
    if (toggle) toggle.setAttribute('aria-pressed', String(theme === 'light'));
    if (metaTheme) metaTheme.setAttribute('content', theme === 'light' ? '#FAFAFA' : '#09090B');
  }

  const current = root.getAttribute('data-theme') || 'dark';
  apply(current);

  if (!toggle) return;
  toggle.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    apply(next);
    try { localStorage.setItem(KEY, next); } catch (_) {}
  });
}

/* --------------------------------------------------------------------------
   3. SCROLL CHROME (header, progress bar, back to top, timeline)
   -------------------------------------------------------------------------- */
function initScrollChrome() {
  const header = document.getElementById('site-header');
  const progress = document.getElementById('scroll-progress-fill');
  const backToTop = document.getElementById('back-to-top');
  const timeline = document.getElementById('timeline');
  const timelineFill = document.getElementById('timeline-progress');

  function update() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, Math.max(0, (y / max) * 100)) : 0;

    if (header) header.classList.toggle('scrolled', y > 16);
    if (progress) progress.style.width = `${pct}%`;
    if (backToTop) backToTop.classList.toggle('visible', y > 420);

    if (timeline && timelineFill) {
      const rect = timeline.getBoundingClientRect();
      const vh = window.innerHeight;
      const ratio = (vh * 0.72 - rect.top) / (rect.height + vh * 0.25);
      timelineFill.style.height = `${Math.max(0, Math.min(1, ratio)) * 100}%`;
    }
  }

  update();
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update, { passive: true });

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }
}

/* --------------------------------------------------------------------------
   4. SCROLLSPY
   -------------------------------------------------------------------------- */
function initScrollSpy() {
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const links = Array.from(document.querySelectorAll('.nav-link[data-nav]'));
  if (!sections.length || !links.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
      });
    },
    { rootMargin: '-38% 0px -55% 0px', threshold: 0 }
  );

  sections.forEach((s) => observer.observe(s));
}

/* --------------------------------------------------------------------------
   5. MOBILE NAVIGATION
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const btn = document.getElementById('hamburger');
  const menu = document.getElementById('mobile-menu');
  if (!btn || !menu) return;

  function setOpen(open) {
    menu.classList.toggle('open', open);
    menu.setAttribute('aria-hidden', String(!open));
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.style.overflow = open ? 'hidden' : '';
  }

  btn.addEventListener('click', () => setOpen(!menu.classList.contains('open')));
  menu.querySelectorAll('[data-nav-mobile]').forEach((a) => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) setOpen(false);
  });
}

/* --------------------------------------------------------------------------
   6. HERO IDE TABS
   -------------------------------------------------------------------------- */
function initIdeTabs() {
  const tabs = Array.from(document.querySelectorAll('[data-ide-tab]'));
  const panels = Array.from(document.querySelectorAll('[data-ide-panel]'));
  if (!tabs.length || !panels.length) return;

  function activate(key) {
    tabs.forEach((t) => {
      const isMatch = t.dataset.ideTab === key;
      t.classList.toggle('active', isMatch);
      t.setAttribute('aria-selected', String(isMatch));
    });
    panels.forEach((p) => {
      const isMatch = p.dataset.idePanel === key;
      p.classList.toggle('active', isMatch);
      p.hidden = !isMatch;
    });
  }

  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => activate(tab.dataset.ideTab));
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const nextIdx = e.key === 'ArrowRight' ? (idx + 1) % tabs.length : (idx - 1 + tabs.length) % tabs.length;
        tabs[nextIdx].focus();
        activate(tabs[nextIdx].dataset.ideTab);
      }
    });
  });
}

/* --------------------------------------------------------------------------
   7. SAFE REVEAL ON SCROLL
   -------------------------------------------------------------------------- */
function initReveal() {
  const els = Array.from(document.querySelectorAll('.reveal'));
  if (!els.length) return;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  document.documentElement.classList.add('js-anim');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: '0px 0px -10px 0px' }
  );

  function checkVisibleNow() {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    els.forEach((el) => {
      if (el.classList.contains('is-visible')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= vh + 40) {
        el.classList.add('is-visible');
        observer.unobserve(el);
      }
    });
  }

  els.forEach((el) => observer.observe(el));
  checkVisibleNow();
  window.addEventListener('scroll', checkVisibleNow, { passive: true });
}

/* --------------------------------------------------------------------------
   8. METRICS COUNTER (subtle, readable immediately)
   -------------------------------------------------------------------------- */
function initCounters() {
  const items = Array.from(document.querySelectorAll('.metric-value[data-count]'));
  if (!items.length || prefersReducedMotion || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.count);
        const suffix = el.dataset.suffix || '';
        const duration = 900;
        const start = performance.now();

        function tick(now) {
          const p = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = `${Math.round(eased * target).toLocaleString()}${suffix}`;
          if (p < 1) requestAnimationFrame(tick);
        }

        requestAnimationFrame(tick);
        observer.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );

  items.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   9. PROJECT CATEGORY FILTER
   -------------------------------------------------------------------------- */
function initProjectFilters() {
  const buttons = Array.from(document.querySelectorAll('.filter-btn[data-filter]'));
  const cards = Array.from(document.querySelectorAll('[data-category]'));
  const secondaryHeader = document.querySelector('.secondary-header');
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      buttons.forEach((b) => b.classList.toggle('active', b === btn));

      let visibleSecondary = 0;
      cards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-filtered-out', !match);
        if (match) card.classList.add('is-visible');
        if (match && card.classList.contains('mini-project')) visibleSecondary++;
      });

      if (secondaryHeader) {
        secondaryHeader.classList.toggle('is-filtered-out', visibleSecondary === 0);
      }
    });
  });
}

/* --------------------------------------------------------------------------
   10. CASE STUDY MODAL
   -------------------------------------------------------------------------- */
function initModal() {
  const backdrop = document.getElementById('project-modal');
  const closeBtn = document.getElementById('modal-close');
  const badgeEl = document.getElementById('modal-badge');
  const titleEl = document.getElementById('modal-title');
  const subtitleEl = document.getElementById('modal-subtitle');
  const overviewEl = document.getElementById('modal-overview');
  const highlightsEl = document.getElementById('modal-highlights');
  const techEl = document.getElementById('modal-tech');
  const footerEl = document.getElementById('modal-footer');
  if (!backdrop) return;

  let lastFocus = null;

  function open(key) {
    const data = CASE_STUDIES[key];
    if (!data) return;

    lastFocus = document.activeElement;
    badgeEl.textContent = data.badge;
    titleEl.textContent = data.title;
    subtitleEl.textContent = data.subtitle;
    overviewEl.textContent = data.overview;

    highlightsEl.innerHTML = data.highlights.map((h) => `<li>${h}</li>`).join('');
    techEl.innerHTML = data.tech.map((t) => `<span>${t}</span>`).join('');
    footerEl.innerHTML = data.links
      .map(
        (l) => `
        <a href="${l.href}" target="_blank" rel="noopener noreferrer" class="btn btn-sm ${l.primary ? 'btn-primary' : 'btn-secondary'}">
          <i class="${l.icon}" aria-hidden="true"></i>
          <span>${l.label}</span>
        </a>`
      )
      .join('');

    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  }

  function close() {
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  document.querySelectorAll('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', () => open(btn.dataset.openModal));
  });

  if (closeBtn) closeBtn.addEventListener('click', close);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && backdrop.classList.contains('open')) close();
  });
}

/* --------------------------------------------------------------------------
   11. ONE-CLICK COPY CONTACT BUTTONS
   -------------------------------------------------------------------------- */
function initCopyButtons() {
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(value);
        } else {
          const ta = document.createElement('textarea');
          ta.value = value;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
        }
        const label = btn.querySelector('span');
        const icon = btn.querySelector('i');
        btn.classList.add('copied');
        if (label) label.textContent = 'Copied';
        if (icon) icon.className = 'fa-solid fa-check';
        showToast(`Copied: ${value}`);
        setTimeout(() => {
          btn.classList.remove('copied');
          if (label) label.textContent = 'Copy';
          if (icon) icon.className = 'fa-solid fa-copy';
        }, 1800);
      } catch (_) {
        showToast('Could not copy automatically.');
      }
    });
  });
}

/* --------------------------------------------------------------------------
   12. CONTACT FORM (client validation + mailto fallback)
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const fields = {
    name: document.getElementById('form-name'),
    email: document.getElementById('form-email'),
    subject: document.getElementById('form-subject'),
    message: document.getElementById('form-message'),
  };
  const statusEl = document.getElementById('form-status');

  const rules = {
    name: (v) => (v.trim().length >= 2 ? '' : 'Please enter your name (at least 2 characters).'),
    email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Please enter a valid email address.'),
    subject: (v) => (v.trim().length >= 3 ? '' : 'Please add a brief subject.'),
    message: (v) => (v.trim().length >= 10 ? '' : 'Please write at least 10 characters.'),
  };

  function validate(key) {
    const input = fields[key];
    const errEl = document.getElementById(`error-${key}`);
    const msg = rules[key](input ? input.value : '');
    if (errEl) errEl.textContent = msg;
    if (input) input.classList.toggle('input-error', Boolean(msg));
    return !msg;
  }

  Object.keys(fields).forEach((key) => {
    const el = fields[key];
    if (!el) return;
    el.addEventListener('blur', () => validate(key));
    el.addEventListener('input', () => {
      if (el.classList.contains('input-error')) validate(key);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const valid = Object.keys(fields).every(validate);
    if (!valid) {
      statusEl.textContent = 'Please check the highlighted fields.';
      statusEl.className = 'form-status error';
      return;
    }

    const name = fields.name.value.trim();
    const email = fields.email.value.trim();
    const subject = fields.subject.value.trim();
    const message = fields.message.value.trim();

    const mailBody = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    const mailto = `mailto:rajvardhanrajput965@gmail.com?subject=${encodeURIComponent(subject)}&body=${mailBody}`;

    statusEl.textContent = 'Opening your email client with your message ready to send.';
    statusEl.className = 'form-status success';
    showToast('Draft opened in your email client.');
    window.location.href = mailto;
  });
}

/* --------------------------------------------------------------------------
   13. FOOTER YEAR
   -------------------------------------------------------------------------- */
function initYear() {
  const el = document.getElementById('footer-year');
  if (el) el.textContent = String(new Date().getFullYear());
}

/* --------------------------------------------------------------------------
   INIT
   -------------------------------------------------------------------------- */
onReady(() => {
  [
    initTheme,
    initScrollChrome,
    initScrollSpy,
    initMobileMenu,
    initIdeTabs,
    initReveal,
    initCounters,
    initProjectFilters,
    initModal,
    initCopyButtons,
    initContactForm,
    initYear,
  ].forEach((fn) => {
    try {
      fn();
    } catch (err) {
      console.error(`[portfolio] ${fn.name} error:`, err);
    }
  });
});
