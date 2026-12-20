/* ==========================================================================
   RAJVARDHAN SINGH — SLEEK DARK GLASS & BENTO SCRIPT
   Cursor spotlights · Theme toggle · Filters · Case Study Modals
   ========================================================================== */

'use strict';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

const CASE_STUDIES = {
  visionai: {
    tag: 'NIELIT Ropar · AI & Vision',
    title: 'VisionAI',
    subtitle: 'Assistive Computer Vision & OCR System · June 2026',
    overview:
      'Built during summer training at the National Institute of Electronics & Information Technology (NIELIT), Ropar. VisionAI is a Python and Gradio assistive vision system integrating Florence-2 and RapidOCR (PP-OCRv4 ONNX) for scene captioning, obstacle detection, and skewed-text OCR across images and live camera feeds.',
    highlights: [
      'OpenCV preprocessing pipeline for blur and brightness assessment, adaptive gamma correction, and contrast enhancement.',
      'Frame-drift filtering to suppress redundant inference on static scenes.',
      'Dual-mode voice synthesis (Microsoft Edge-TTS with offline Windows SAPI5 fallback), keyboard accessibility shortcuts, and HUD overlays mapping Left, Center, and Right walking corridors.',
      'Automated pytest unit & integration test suite validating image enhancement, OCR reading-order sorting, spatial corridor logic, and session state.',
    ],
    tech: ['Python', 'Gradio', 'Florence-2', 'RapidOCR ONNX', 'OpenCV', 'Edge-TTS', 'SAPI5', 'Pytest'],
    links: [
      { label: 'Live Site', href: 'https://rajvardhan0105.github.io/VisionAI/', primary: true },
      { label: 'View Repository', href: 'https://github.com/rajvardhan0105/VisionAI', primary: false },
    ],
  },
  agriinsight: {
    tag: 'Data & ML Platform',
    title: 'AgriInsight Analytics',
    subtitle: '10-Page Agriculture & Mandi Intelligence Platform · Dec 2026',
    overview:
      'Consolidates crop production, weather, soil health, and mandi market prices inside a normalized SQLite/MySQL schema with automatic fresh-clone seeding, strict validation, RBAC security, forecasting, Docker packaging, and PDF/Excel reports.',
    highlights: [
      'Auto-seeding SQLite bootstrap from curated processed CSVs plus CSV/Excel ingestion with unit standardization and explicit NULL preservation.',
      'Punjab Case Study vs Rest-of-India yield benchmark, Monsoon Deficit/Normal/Excess anomaly classifier, and ICAR-style N-P-K adequacy band analytics.',
      'Month-of-year seasonal price index, mandi volatility vs arrivals quadrant, and chronological yield/price forecasting with ±1 RMSE band and feature contributions.',
      'Argon2 RBAC (Admin, Analyst, Viewer), downloadable ReportLab PDF & OpenPyXL Excel reports, Dockerfile, and 21 automated pytest checks.',
    ],
    tech: ['Python', 'Streamlit', 'SQLite / MySQL', 'Pandas', 'Scikit-learn', 'Plotly', 'Argon2', 'Docker', 'Pytest'],
    links: [
      { label: 'Live Demo', href: 'https://rajvardhan0105.github.io/AgriInsight-Analytics/', primary: true },
      { label: 'View Repository', href: 'https://github.com/rajvardhan0105/AgriInsight-Analytics', primary: false },
    ],
  },
  citycare: {
    tag: 'Full Stack Civic App · Live',
    title: 'CityCare',
    subtitle: 'Smart City Issue Reporting & Management System · Dec 2026',
    overview:
      'Full-stack civic issue reporting platform built with React 18, TypeScript, Vite, Tailwind CSS, and Firebase (Auth, Firestore, Storage, Cloud Functions v2) with a public live transparency map, public tracker, Citizen Portal, and Municipal Admin Console.',
    highlights: [
      'Public Live Issue Explorer (/explore) and Complaint Status Tracker (/track) alongside 1-click Instant Demo mode deployed live on GitHub Pages.',
      'Geo-tagged complaint submission with interactive Leaflet maps, quick ward jump presets, field evidence photo gallery & lightbox, and printable receipts.',
      'Municipal Admin SLA Overdue triage filter, SLA compliance & priority severity analytics (Recharts), TanStack Table CSV exports, and department dispatch.',
      'Role-verified routing (citizen vs admin), Zod validation, Firestore security rules, code-split Vite chunks, and Vitest test suite.',
    ],
    tech: ['React 18', 'TypeScript', 'Vite', 'Tailwind CSS', 'Leaflet', 'Recharts', 'Firebase', 'Zod', 'Vitest'],
    links: [
      { label: 'Live Demo', href: 'https://rajvardhan0105.github.io/CityCare/', primary: true },
      { label: 'View Repository', href: 'https://github.com/rajvardhan0105/CityCare', primary: false },
    ],
  },
  echomusic: {
    tag: 'Frontend UI · Live',
    title: 'EchoMusic',
    subtitle: 'Spotify-Inspired Music Streaming Interface',
    overview:
      'A responsive zero-framework streaming UI featuring playlist browsing, custom playback controls, and smooth layout adaptation across desktop and mobile.',
    highlights: [
      'Modern multi-panel layout built with CSS Grid and Flexbox.',
      'Interactive audio player with custom progress and playback controls.',
      'Pure HTML5, CSS3, and ES6+ JavaScript deployed on GitHub Pages.',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI', 'GitHub Pages'],
    links: [
      { label: 'Live Demo', href: 'https://rajvardhan0105.github.io/EchoMusic/', primary: true },
      { label: 'GitHub', href: 'https://github.com/rajvardhan0105/EchoMusic', primary: false },
    ],
  },
  veloxai: {
    tag: 'Flask · AI Platform',
    title: 'VeloxAI',
    subtitle: 'AI-Powered Productivity Platform',
    overview:
      'Modular Flask platform uniting secure authentication, AI chat, OCR extraction, PDF analysis, and relational database storage behind a responsive workspace.',
    highlights: [
      'Secure authentication, session management, and admin user controls.',
      'Integrated AI chat, OCR, and PDF document analysis features.',
      'Modular Python/Flask architecture with SQL storage and deployment-ready config.',
    ],
    tech: ['Python', 'Flask', 'JavaScript', 'SQL', 'AI / ML', 'OCR', 'PDF Analysis'],
    links: [{ label: 'GitHub Profile', href: 'https://github.com/rajvardhan0105', primary: true }],
  },
};

function onReady(fn) {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
  else fn();
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2500);
}

function initSpotlights() {
  if (!isFinePointer || prefersReducedMotion) return;
  document.querySelectorAll('.spotlight-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });
}

function initTheme() {
  const root = document.documentElement;
  const toggle = document.getElementById('theme-toggle');
  const meta = document.querySelector('meta[name="theme-color"]');
  const KEY = 'rs-glass-theme';

  function apply(theme) {
    root.setAttribute('data-theme', theme);
    if (toggle) toggle.setAttribute('aria-pressed', String(theme === 'light'));
    if (meta) meta.setAttribute('content', theme === 'light' ? '#F5F7FC' : '#060812');
  }

  apply(root.getAttribute('data-theme') || 'dark');
  toggle?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    apply(next);
    try { localStorage.setItem(KEY, next); } catch (_) {}
  });
}

function initScrollChrome() {
  const fill = document.getElementById('scroll-progress-fill');
  const backTop = document.getElementById('back-top');

  function update() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (fill) fill.style.width = `${max > 0 ? Math.min(100, (y / max) * 100) : 0}%`;
    if (backTop) backTop.classList.toggle('visible', y > 440);
  }

  update();
  window.addEventListener('scroll', update, { passive: true });
  backTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' }));

  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.nav-links a[data-nav]'));
  if (!sections.length || !navLinks.length) return;
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${e.target.id}`));
      });
    },
    { rootMargin: '-38% 0px -55% 0px' }
  );
  sections.forEach((s) => io.observe(s));
}

function initMobileMenu() {
  const btn = document.getElementById('menu-toggle');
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
  menu.querySelectorAll('[data-mobile-link]').forEach((a) => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('open')) setOpen(false); });
}

function initCodeTabs() {
  const tabs = Array.from(document.querySelectorAll('[data-code-tab]'));
  const panels = Array.from(document.querySelectorAll('[data-code-panel]'));
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const k = tab.dataset.codeTab;
      tabs.forEach((t) => {
        const on = t.dataset.codeTab === k;
        t.classList.toggle('active', on);
        t.setAttribute('aria-selected', String(on));
      });
      panels.forEach((p) => { p.hidden = p.dataset.codePanel !== k; });
    });
  });
}

function initFilters() {
  const buttons = Array.from(document.querySelectorAll('.filter-pill[data-filter]'));
  const cards = Array.from(document.querySelectorAll('.project-card[data-category]'));
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = btn.dataset.filter;
      buttons.forEach((b) => b.classList.toggle('active', b === btn));
      cards.forEach((c) => {
        const show = f === 'all' || c.dataset.category === f;
        c.classList.toggle('is-filtered-out', !show);
        if (show) c.classList.add('is-visible');
      });
    });
  });
}

function initModal() {
  const backdrop = document.getElementById('project-modal');
  const closeBtn = document.getElementById('modal-close');
  if (!backdrop) return;
  let lastFocus = null;

  function open(key) {
    const p = CASE_STUDIES[key];
    if (!p) return;
    lastFocus = document.activeElement;
    document.getElementById('modal-tag').textContent = p.tag;
    document.getElementById('modal-title').textContent = p.title;
    document.getElementById('modal-subtitle').textContent = p.subtitle;
    document.getElementById('modal-overview').textContent = p.overview;
    document.getElementById('modal-highlights').innerHTML = p.highlights.map((h) => `<li>${h}</li>`).join('');
    document.getElementById('modal-tech').innerHTML = p.tech.map((t) => `<span>${t}</span>`).join('');
    document.getElementById('modal-footer').innerHTML = p.links
      .map((l) => `<a href="${l.href}" target="_blank" rel="noopener noreferrer" class="btn btn-sm ${l.primary ? 'btn-glow' : 'btn-glass'}"><span>${l.label}</span><i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></a>`)
      .join('');
    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn?.focus();
  }

  function close() {
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus?.focus) lastFocus.focus();
  }

  document.querySelectorAll('[data-open-modal]').forEach((btn) => btn.addEventListener('click', () => open(btn.dataset.openModal)));
  closeBtn?.addEventListener('click', close);
  backdrop.addEventListener('click', (e) => { if (e.target === backdrop) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && backdrop.classList.contains('open')) close(); });
}

function initReveal() {
  const els = Array.from(document.querySelectorAll('.reveal'));
  if (!els.length) return;
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  document.documentElement.classList.add('js-anim');
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01 }
  );
  function checkNow() {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    els.forEach((el) => {
      if (el.classList.contains('is-visible')) return;
      if (el.getBoundingClientRect().top <= vh + 40) {
        el.classList.add('is-visible');
        io.unobserve(el);
      }
    });
  }
  els.forEach((el) => io.observe(el));
  checkNow();
  window.addEventListener('scroll', checkNow, { passive: true });
}

function initCopy() {
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const val = btn.dataset.copy;
      try {
        if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(val);
        else {
          const ta = document.createElement('textarea');
          ta.value = val;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
        }
        btn.classList.add('copied');
        btn.textContent = 'Copied';
        showToast(`Copied: ${val}`);
        setTimeout(() => { btn.classList.remove('copied'); btn.textContent = 'Copy'; }, 1800);
      } catch (_) {
        showToast('Could not copy automatically.');
      }
    });
  });
}

function initForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const fields = {
    name: document.getElementById('form-name'),
    email: document.getElementById('form-email'),
    subject: document.getElementById('form-subject'),
    message: document.getElementById('form-message'),
  };
  const status = document.getElementById('form-status');
  const rules = {
    name: (v) => (v.trim().length >= 2 ? '' : 'Please enter your name (2+ characters).'),
    email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Please enter a valid email address.'),
    subject: (v) => (v.trim().length >= 3 ? '' : 'Please add a short subject.'),
    message: (v) => (v.trim().length >= 10 ? '' : 'Please write at least 10 characters.'),
  };
  function validate(k) {
    const inp = fields[k];
    const msg = rules[k](inp ? inp.value : '');
    const err = document.getElementById(`error-${k}`);
    if (err) err.textContent = msg;
    inp?.classList.toggle('input-error', Boolean(msg));
    return !msg;
  }
  Object.keys(fields).forEach((k) => {
    fields[k]?.addEventListener('blur', () => validate(k));
    fields[k]?.addEventListener('input', () => { if (fields[k].classList.contains('input-error')) validate(k); });
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!Object.keys(fields).every(validate)) {
      status.textContent = 'Please fix the highlighted fields.';
      status.className = 'form-status error';
      return;
    }
    const body = encodeURIComponent(`${fields.message.value.trim()}\n\n— ${fields.name.value.trim()} (${fields.email.value.trim()})`);
    status.textContent = 'Opening your email client with the draft ready.';
    status.className = 'form-status success';
    showToast('Draft opened in your email client.');
    window.location.href = `mailto:rajvardhanrajput965@gmail.com?subject=${encodeURIComponent(fields.subject.value.trim())}&body=${body}`;
  });
}

function initYear() {
  const el = document.getElementById('footer-year');
  if (el) el.textContent = String(new Date().getFullYear());
}

onReady(() => {
  [initTheme, initSpotlights, initScrollChrome, initMobileMenu, initCodeTabs, initFilters, initModal, initReveal, initCopy, initForm, initYear].forEach((fn) => {
    try { fn(); } catch (err) { console.error(`[portfolio] ${fn.name}:`, err); }
  });
});
