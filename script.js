/* ==========================================================================
   RAJVARDHAN SINGH — EDITORIAL STUDIO SCRIPT
   Zero-dependency vanilla JS · Accessible · Keyboard-first
   ========================================================================== */

'use strict';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const PROJECTS = {
  visionai: {
    tag: 'NIELIT ROPAR · AI & VISION',
    date: 'JUNE 2026',
    title: 'VisionAI',
    subtitle: 'Assistive Computer Vision & OCR System · NIELIT Ropar',
    summary:
      'Python & Gradio assistive vision system combining Florence-2 scene captioning, RapidOCR (PP-OCRv4 ONNX), OpenCV enhancement, dual-mode voice synthesis, and HUD walking corridors.',
    overview:
      'Built during summer training at the National Institute of Electronics & Information Technology (NIELIT), Ropar, VisionAI assists visually impaired users across still images and live camera feeds with spatial obstacle cues, skewed-text OCR, and spoken feedback.',
    highlights: [
      'OpenCV preprocessing pipeline: blur/brightness assessment, adaptive gamma correction, and contrast enhancement.',
      'Frame-drift filtering to suppress redundant inference on static camera scenes.',
      'Dual-mode voice synthesis (Microsoft Edge-TTS with offline Windows SAPI5 fallback) and keyboard accessibility shortcuts.',
      'Automated pytest suite covering image enhancement, OCR reading-order sorting, spatial corridor logic, and session state.',
    ],
    tech: ['Python', 'Gradio', 'Florence-2', 'RapidOCR ONNX', 'OpenCV', 'Edge-TTS', 'SAPI5', 'Pytest'],
    links: [
      { label: 'View Repository', href: 'https://github.com/rajvardhan0105/VisionAI', primary: true },
    ],
    plate: `
      <div class="plate">
        <div class="plate-bar"><span>LIVE_FEED / HUD</span><span>FRAME-DRIFT: OFF</span></div>
        <div class="plate-corridors">
          <div><span>LEFT</span><strong>CLEAR</strong></div>
          <div class="hot"><span>CENTER</span><strong>OBSTACLE · 1.8m</strong></div>
          <div><span>RIGHT</span><strong>OPEN</strong></div>
        </div>
        <div class="plate-strip"><span>OCR: "EXIT → FLOOR 2"</span><span>EDGE-TTS ✓</span></div>
      </div>`,
  },
  agriinsight: {
    tag: 'DATA & ML PLATFORM',
    date: 'NOVEMBER 2026',
    title: 'AgriInsight Analytics',
    subtitle: '10-Page Agriculture & Mandi Analytics Platform',
    summary:
      'Consolidates crop production, weather, soil health, and mandi prices inside normalized MySQL/SQLite schemas with Argon2 RBAC, forecasting comparisons, and PDF/Excel reports.',
    overview:
      'A 10-page Streamlit analytics platform engineered around strict data integrity: schema-validated CSV/Excel ingestion preserves missing values explicitly as NULL rather than silently coercing them to zero.',
    highlights: [
      'Normalized SQLite and MySQL database schema consolidating production, weather, soil health, and mandi pricing.',
      'CSV and Excel ingestion with schema validation, unit standardization, and explicit NULL preservation.',
      'Argon2 password hashing with Admin, Analyst, and Viewer RBAC plus ReportLab PDF and OpenPyXL Excel exports.',
      'Chronological yield and price forecasting comparisons against baseline models, verified with pytest.',
    ],
    tech: ['Python', 'Streamlit', 'MySQL / SQLite', 'Pandas', 'NumPy', 'Scikit-learn', 'Plotly', 'Argon2', 'Pytest'],
    links: [
      { label: 'GitHub Profile', href: 'https://github.com/rajvardhan0105', primary: true },
    ],
    plate: `
      <div class="plate">
        <div class="plate-bar"><span>AGRIINSIGHT / OVERVIEW</span><span>PYTEST ✓</span></div>
        <div class="plate-kpis">
          <div><span>DASHBOARD</span><strong>10 Pages</strong></div>
          <div><span>NULLS</span><strong>Preserved</strong></div>
          <div><span>RBAC</span><strong>3 Roles</strong></div>
        </div>
        <div class="plate-bars">
          <span style="height:34%"></span>
          <span style="height:52%"></span>
          <span style="height:44%"></span>
          <span style="height:68%"></span>
          <span style="height:58%"></span>
          <span style="height:82%" class="hi"></span>
          <span style="height:74%" class="hi"></span>
          <span style="height:94%" class="hi"></span>
        </div>
        <div class="plate-strip"><span>ARGON2 AUTH</span><span>REPORTLAB · OPENPYXL</span></div>
      </div>`,
  },
  citycare: {
    tag: 'FULL STACK CIVIC APP',
    date: 'PERSONAL PROJECT',
    title: 'CityCare',
    subtitle: 'Smart City Issue Reporting & Management System',
    summary:
      'React 18, TypeScript & Firebase civic reporting platform featuring separate Citizen and Municipal Admin portals, Leaflet geo-tagging, SLA countdowns, and Vitest tests.',
    overview:
      'CityCare connects citizens reporting municipal issues with city administrators tracking resolution SLAs. Built with strict Zod validation, Firestore security rules, and an offline demo workspace store.',
    highlights: [
      'Separate Citizen and Municipal Admin portals powered by Firebase Auth, Firestore, Storage, and Cloud Functions.',
      'Geo-tagged submissions with interactive Leaflet maps, multi-image uploads, live status timelines, and SLA countdowns.',
      'Analytics and CSV views built with TanStack Table and Recharts.',
      'Role-based routing, Zod validation, Firestore security rules, offline demo store, and Vitest component tests.',
    ],
    tech: ['React 18', 'TypeScript', 'Vite', 'Tailwind CSS', 'Leaflet', 'Recharts', 'Firebase', 'Zod', 'Vitest'],
    links: [
      { label: 'GitHub Profile', href: 'https://github.com/rajvardhan0105', primary: true },
    ],
    plate: `
      <div class="plate">
        <div class="plate-bar"><span>CITYCARE / PORTAL</span><span>VITEST ✓</span></div>
        <div class="plate-map">
          <span class="pin a"></span><span class="pin b"></span><span class="pin c"></span>
          <span class="map-tag">LEAFLET GEO-TAG</span>
        </div>
        <div class="plate-list">
          <div><span>#CC-1042</span><em>IN PROGRESS</em></div>
          <div><span>#CC-1041</span><em>SLA · 4H</em></div>
          <div><span>#CC-1039</span><em class="ok">RESOLVED</em></div>
        </div>
      </div>`,
  },
  echomusic: {
    tag: 'FRONTEND UI · LIVE',
    date: 'LIVE DEMO',
    title: 'EchoMusic',
    subtitle: 'Spotify-Inspired Music Streaming Interface',
    summary:
      'Responsive zero-framework streaming interface with playlist browsing, custom audio playback controls, and smooth desktop/mobile adaptation hosted on GitHub Pages.',
    overview:
      'EchoMusic explores clean CSS Grid/Flexbox streaming layouts and responsive vanilla JavaScript state handling with zero external frameworks.',
    highlights: [
      'Responsive multi-panel music interface adapting cleanly across mobile and desktop viewports.',
      'Interactive audio player with custom progress scrubbing and playback controls.',
      'Zero-framework HTML5, CSS3, and ES6+ JavaScript deployed on GitHub Pages.',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI', 'GitHub Pages'],
    links: [
      { label: 'Live Demo', href: 'https://rajvardhan0105.github.io/EchoMusic/', primary: true },
      { label: 'GitHub', href: 'https://github.com/rajvardhan0105', primary: false },
    ],
    plate: `
      <div class="plate">
        <div class="plate-bar"><span>ECHOMUSIC / PLAYER</span><span>LIVE</span></div>
        <div class="plate-eq">
          <span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span>
        </div>
        <div class="plate-strip"><span>MIDNIGHT FOCUS</span><span>02:14 / 04:08</span></div>
      </div>`,
  },
  veloxai: {
    tag: 'FLASK · AI PLATFORM',
    date: 'WEB APPLICATION',
    title: 'VeloxAI',
    subtitle: 'AI-Powered Productivity Platform',
    summary:
      'Modular Flask web platform combining secure authentication, AI chat assistant, OCR, PDF document analysis, and relational database management.',
    overview:
      'VeloxAI demonstrates end-to-end Python/Flask architecture featuring protected file handling, session management, user administration, and AI document workflows.',
    highlights: [
      'Secure authentication, session management, and admin user controls.',
      'Integrated AI chat assistant, OCR extraction, and PDF analysis features.',
      'Modular Flask architecture with SQL storage and deployment-ready structure.',
    ],
    tech: ['Python', 'Flask', 'JavaScript', 'SQL', 'AI / ML', 'OCR', 'PDF Analysis'],
    links: [
      { label: 'GitHub Profile', href: 'https://github.com/rajvardhan0105', primary: true },
    ],
    plate: `
      <div class="plate">
        <div class="plate-bar"><span>VELOXAI / WORKSPACE</span><span>FLASK</span></div>
        <div class="plate-chat">
          <div class="plate-msg u">Summarize Q4_report.pdf key metrics</div>
          <div class="plate-msg">Extracted 3 sections via OCR &amp; PDF pipeline. Ready for Q&amp;A.</div>
        </div>
        <div class="plate-strip"><span>AUTH · SESSION</span><span>SQL STORAGE</span></div>
      </div>`,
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
  toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
}

/* --------------------------------------------------------------------------
   1. THEME TOGGLE (+ [T] shortcut)
   -------------------------------------------------------------------------- */
function initTheme() {
  const root = document.documentElement;
  const btn = document.getElementById('theme-toggle');
  const label = document.getElementById('theme-label');
  const meta = document.querySelector('meta[name="theme-color"]');
  const KEY = 'rs-editorial-theme';

  function apply(theme) {
    root.setAttribute('data-theme', theme);
    if (label) label.textContent = theme === 'dark' ? 'Light' : 'Dark';
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#131210' : '#F6F4EF');
  }

  function toggle() {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    apply(next);
    try { localStorage.setItem(KEY, next); } catch (_) {}
  }

  apply(root.getAttribute('data-theme') || 'light');
  if (btn) btn.addEventListener('click', toggle);

  document.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 't' || e.key === 'T') toggle();
  });
}

/* --------------------------------------------------------------------------
   2. SCROLL PROGRESS & SCROLLSPY
   -------------------------------------------------------------------------- */
function initScrollChrome() {
  const fill = document.getElementById('progress-fill');
  function update() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (fill) fill.style.width = `${max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0}%`;
  }
  update();
  window.addEventListener('scroll', update, { passive: true });

  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.nav-strip a[data-nav]'));
  if (!sections.length || !navLinks.length) return;

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
      });
    },
    { rootMargin: '-35% 0px -55% 0px' }
  );
  sections.forEach((s) => io.observe(s));
}

/* --------------------------------------------------------------------------
   3. MOBILE DRAWER
   -------------------------------------------------------------------------- */
function initDrawer() {
  const btn = document.getElementById('menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  if (!btn || !drawer) return;

  function setOpen(open) {
    drawer.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.style.overflow = open ? 'hidden' : '';
  }

  btn.addEventListener('click', () => setOpen(!drawer.classList.contains('open')));
  drawer.querySelectorAll('[data-drawer-link]').forEach((a) => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) setOpen(false);
  });
}

/* --------------------------------------------------------------------------
   4. INTERACTIVE PROJECT LEDGER & SPECIMEN PLATE
   -------------------------------------------------------------------------- */
function initProjectLedger() {
  const rows = Array.from(document.querySelectorAll('.ledger-row[data-project]'));
  const filters = Array.from(document.querySelectorAll('.filter-tab[data-filter]'));
  const tagEl = document.getElementById('specimen-tag');
  const dateEl = document.getElementById('specimen-date');
  const canvasEl = document.getElementById('specimen-canvas');
  const titleEl = document.getElementById('specimen-title');
  const descEl = document.getElementById('specimen-desc');
  const tagsEl = document.getElementById('specimen-tags');
  const actionsEl = document.getElementById('specimen-actions');
  if (!rows.length || !canvasEl) return;

  function render(key) {
    const p = PROJECTS[key];
    if (!p) return;
    rows.forEach((r) => r.classList.toggle('active', r.dataset.project === key));
    tagEl.textContent = p.tag;
    dateEl.textContent = p.date;
    canvasEl.innerHTML = p.plate;
    titleEl.textContent = p.title;
    descEl.textContent = p.summary;
    tagsEl.innerHTML = p.tech.slice(0, 6).map((t) => `<span>${t}</span>`).join('');

    const primaryLink = p.links[0];
    actionsEl.innerHTML = `
      <button type="button" class="action-solid" data-open-modal="${key}">
        <span>Case Study</span>
        <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
      </button>
      ${primaryLink ? `<a href="${primaryLink.href}" target="_blank" rel="noopener noreferrer" class="action-outline"><span>${primaryLink.label}</span><span aria-hidden="true">↗</span></a>` : ''}
    `;

    const modalBtn = actionsEl.querySelector('[data-open-modal]');
    if (modalBtn) modalBtn.addEventListener('click', () => openModal(key));
  }

  rows.forEach((row) => {
    row.addEventListener('mouseenter', () => render(row.dataset.project));
    row.addEventListener('click', () => render(row.dataset.project));
    row.addEventListener('focus', () => render(row.dataset.project));
  });

  // Keyboard ↑/↓ navigation inside ledger
  document.addEventListener('keydown', (e) => {
    const modalOpen = document.getElementById('project-modal')?.classList.contains('open');
    if (modalOpen) return;
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;

    const visible = rows.filter((r) => !r.classList.contains('is-filtered-out'));
    if (!visible.length) return;
    const works = document.getElementById('works');
    if (!works) return;
    const rect = works.getBoundingClientRect();
    if (rect.bottom < 120 || rect.top > window.innerHeight - 120) return;

    e.preventDefault();
    const cur = visible.findIndex((r) => r.classList.contains('active'));
    const nextIdx = e.key === 'ArrowDown'
      ? (cur + 1) % visible.length
      : (cur - 1 + visible.length) % visible.length;
    render(visible[nextIdx].dataset.project);
  });

  filters.forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = btn.dataset.filter;
      filters.forEach((b) => b.classList.toggle('active', b === btn));
      let firstVisible = null;
      rows.forEach((r) => {
        const match = f === 'all' || r.dataset.category === f;
        r.classList.toggle('is-filtered-out', !match);
        if (match && !firstVisible) firstVisible = r.dataset.project;
      });
      if (firstVisible) render(firstVisible);
    });
  });

  render('visionai');
}

/* --------------------------------------------------------------------------
   5. CASE STUDY MODAL
   -------------------------------------------------------------------------- */
let modalBackdrop, modalCloseBtn, lastFocus = null;

function openModal(key) {
  const p = PROJECTS[key];
  if (!p || !modalBackdrop) return;
  lastFocus = document.activeElement;
  document.getElementById('modal-tag').textContent = p.tag;
  document.getElementById('modal-title').textContent = p.title;
  document.getElementById('modal-subtitle').textContent = p.subtitle;
  document.getElementById('modal-overview').textContent = p.overview;
  document.getElementById('modal-highlights').innerHTML = p.highlights.map((h) => `<li>${h}</li>`).join('');
  document.getElementById('modal-tech').innerHTML = p.tech.map((t) => `<span>${t}</span>`).join('');
  document.getElementById('modal-footer').innerHTML = p.links
    .map((l) => `<a href="${l.href}" target="_blank" rel="noopener noreferrer" class="${l.primary ? 'action-solid' : 'action-outline'}"><span>${l.label}</span><span aria-hidden="true">↗</span></a>`)
    .join('');
  modalBackdrop.classList.add('open');
  modalBackdrop.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  if (modalCloseBtn) modalCloseBtn.focus();
}

function closeModal() {
  if (!modalBackdrop) return;
  modalBackdrop.classList.remove('open');
  modalBackdrop.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
}

function initModal() {
  modalBackdrop = document.getElementById('project-modal');
  modalCloseBtn = document.getElementById('modal-close');
  if (!modalBackdrop) return;
  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', (e) => { if (e.target === modalBackdrop) closeModal(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdrop.classList.contains('open')) closeModal();
  });
}

/* --------------------------------------------------------------------------
   6. SAFE REVEAL ON SCROLL
   -------------------------------------------------------------------------- */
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

/* --------------------------------------------------------------------------
   7. COPY BUTTONS & CONTACT FORM
   -------------------------------------------------------------------------- */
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
    name: (v) => (v.trim().length >= 2 ? '' : 'Enter your name (2+ characters).'),
    email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Enter a valid email address.'),
    subject: (v) => (v.trim().length >= 3 ? '' : 'Add a brief subject.'),
    message: (v) => (v.trim().length >= 10 ? '' : 'Write at least 10 characters.'),
  };

  function validate(k) {
    const input = fields[k];
    const msg = rules[k](input ? input.value : '');
    const err = document.getElementById(`error-${k}`);
    if (err) err.textContent = msg;
    if (input) input.classList.toggle('input-error', Boolean(msg));
    return !msg;
  }

  Object.keys(fields).forEach((k) => {
    fields[k]?.addEventListener('blur', () => validate(k));
    fields[k]?.addEventListener('input', () => { if (fields[k].classList.contains('input-error')) validate(k); });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!Object.keys(fields).every(validate)) {
      status.textContent = 'Please check the highlighted fields.';
      status.className = 'form-status error';
      return;
    }
    const body = encodeURIComponent(`${fields.message.value.trim()}\n\n— ${fields.name.value.trim()} (${fields.email.value.trim()})`);
    const mailto = `mailto:rajvardhanrajput965@gmail.com?subject=${encodeURIComponent(fields.subject.value.trim())}&body=${body}`;
    status.textContent = 'Opening your email client with the draft ready.';
    status.className = 'form-status success';
    showToast('Draft opened in email client.');
    window.location.href = mailto;
  });
}

function initYear() {
  const el = document.getElementById('footer-year');
  if (el) el.textContent = String(new Date().getFullYear());
}

onReady(() => {
  [initTheme, initScrollChrome, initDrawer, initModal, initProjectLedger, initReveal, initCopy, initForm, initYear].forEach((fn) => {
    try { fn(); } catch (err) { console.error(`[editorial] ${fn.name}:`, err); }
  });
});
