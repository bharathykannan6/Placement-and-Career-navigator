/* =============================================
   SHARED.JS — Placement & Career Navigator
   Navbar · Footer · Dark Mode · Auth · Utils
   ============================================= */

// ─── API Config ──────────────────────────────
const API_BASE = 'http://localhost:5000';

function getToken() {
  return localStorage.getItem('pcn_token') || null;
}

function authHeaders() {
  return {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer ' + getToken()
  };
}

// Generic API call wrapper with error handling
async function apiCall(endpoint, options = {}) {
  try {
    const res = await fetch(API_BASE + endpoint, options);
    const data = await res.json();
    return { ok: res.ok, status: res.status, data };
  } catch (err) {
    console.error('API Error:', err);
    return { ok: false, status: 0, data: { message: 'Network error — is the server running?' } };
  }
}

// ─── Dark Mode ───────────────────────────────
const savedTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);

function toggleDarkMode() {
  const cur = document.documentElement.getAttribute('data-theme');
  const next = cur === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  const btn = document.getElementById('darkToggle');
  if (btn) btn.innerHTML = next === 'dark' ? '☀️' : '🌙';
}

// ─── Auth Helpers ────────────────────────────
function getUser() {
  try { return JSON.parse(localStorage.getItem('pcn_user')) || null; } catch { return null; }
}
function setUser(user) { localStorage.setItem('pcn_user', JSON.stringify(user)); }
function logout() {
  localStorage.removeItem('pcn_user');
  localStorage.removeItem('pcn_token');
  window.location.href = '8.login.html';
}
function requireAuth() {
  if (!getUser()) { window.location.href = '8.login.html'; return false; }
  return true;
}

// ─── Progress Helpers ────────────────────────
function getProgress() {
  try { return JSON.parse(localStorage.getItem('pcn_progress')) || {}; } catch { return {}; }
}
function setProgress(key, val) {
  const p = getProgress(); p[key] = val;
  localStorage.setItem('pcn_progress', JSON.stringify(p));
}
function getReadinessScore() {
  const p = getProgress();
  let score = 0;
  if (p.skillsCompleted) score += Math.min(p.skillsCompleted * 5, 30);
  if (p.resumeFilled)  score += 25;
  if (p.quizScore)     score += Math.min(p.quizScore * 2, 20);
  if (p.storiesRead)   score += Math.min(p.storiesRead * 3, 15);
  if (p.resourcesBookmarked) score += Math.min(p.resourcesBookmarked * 2, 10);
  return Math.min(score, 100);
}

// ─── Navbar HTML ─────────────────────────────
function renderNavbar(activePage) {
  const user = getUser();
  const pages = [
    { href: '1.home.html',      label: 'Home',       icon: '🏠' },
    { href: '2.career.html',    label: 'Careers',    icon: '🧭' },
    { href: '3.skills.html',    label: 'Skills',     icon: '📈' },
    { href: '4.resume.html',    label: 'Resume',     icon: '📄' },
    { href: '5.interview.html', label: 'Interview',  icon: '🎯' },
    { href: '6.mentor.html',    label: 'Mentors',    icon: '👨‍🏫' },
    { href: '7.resources.html', label: 'Resources',  icon: '📚' },
  ];

  const links = pages.map(p =>
    `<li><a href="${p.href}" class="${activePage === p.href ? 'active' : ''}">${p.icon} ${p.label}</a></li>`
  ).join('');

  const authBtn = user
    ? `<a href="dashboard.html" class="btn-nav-login">👤 ${user.name.split(' ')[0]}</a>
       <button onclick="logout()" class="btn-nav-login" style="background:var(--danger);">Logout</button>`
    : `<a href="8.login.html" class="btn-nav-login">🔐 Login</a>`;

  const html = `
  <nav class="navbar" id="mainNav">
    <div class="nav-inner">
      <a href="1.home.html" class="nav-brand">
        <span class="nav-logo-icon">🚀</span>
        PCNavigator <span>Career Platform</span>
      </a>
      <button class="hamburger" id="hamburger" onclick="toggleMobileNav()" aria-label="Menu">
        <span></span><span></span><span></span>
      </button>
      <ul class="nav-links" id="navLinks">${links}</ul>
      <div class="nav-actions">
        <button id="darkToggle" onclick="toggleDarkMode()" title="Toggle dark mode">
          ${document.documentElement.getAttribute('data-theme') === 'dark' ? '☀️' : '🌙'}
        </button>
        ${authBtn}
      </div>
    </div>
  </nav>`;

  document.body.insertAdjacentHTML('afterbegin', html);
}

function toggleMobileNav() {
  document.getElementById('navLinks').classList.toggle('open');
}

// ─── Footer HTML ─────────────────────────────
function renderFooter() {
  const html = `
  <footer>
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="footer-brand">🚀 PCNavigator</div>
          <p class="footer-desc">Your all-in-one platform for placement preparation, career guidance, and professional growth.</p>
        </div>
        <div>
          <div class="footer-heading">Platform</div>
          <ul class="footer-links">
            <li><a href="2.career.html">Career Paths</a></li>
            <li><a href="3.skills.html">Skill Roadmap</a></li>
            <li><a href="4.resume.html">Resume Builder</a></li>
            <li><a href="5.interview.html">Interview Prep</a></li>
          </ul>
        </div>
        <div>
          <div class="footer-heading">Community</div>
          <ul class="footer-links">
            <li><a href="6.mentor.html">Mentors</a></li>
            <li><a href="7.resources.html">Resources</a></li>
            <li><a href="feedback.html">Feedback</a></li>
          </ul>
        </div>
        <div>
          <div class="footer-heading">Account</div>
          <ul class="footer-links">
            <li><a href="8.login.html">Login / Register</a></li>
            <li><a href="dashboard.html">Dashboard</a></li>
            <li><a href="admin.html">Admin Panel</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 Placement & Career Navigator. Built with ❤️ for students.</span>
        <span>v2.0 — Production Ready</span>
      </div>
    </div>
  </footer>`;
  document.body.insertAdjacentHTML('beforeend', html);
}

// ─── Scroll To Top ───────────────────────────
function renderScrollTop() {
  document.body.insertAdjacentHTML('beforeend', `
    <button id="scrollTop" onclick="window.scrollTo({top:0,behavior:'smooth'})" title="Back to top">↑</button>
    <div id="toast-container"></div>
  `);
  window.addEventListener('scroll', () => {
    const btn = document.getElementById('scrollTop');
    if (btn) btn.classList.toggle('visible', window.scrollY > 400);
  });
}

// ─── Toast Notifications ─────────────────────
function showToast(message, type = 'success', duration = 3000) {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const icons = { success:'✅', error:'❌', info:'ℹ️', warning:'⚠️' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${icons[type]}</span><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.animation = 'fadeOut .3s ease forwards';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// ─── AOS (Animate on Scroll) ─────────────────
function initAOS() {
  const els = document.querySelectorAll('[data-aos]');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('aos-animate'); });
  }, { threshold: 0.15 });
  els.forEach(el => obs.observe(el));
}

// ─── Animated Counter ────────────────────────
function animateCounter(el, target, duration = 2000) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) { el.textContent = target.toLocaleString(); clearInterval(timer); return; }
    el.textContent = Math.floor(start).toLocaleString();
  }, 16);
}
function initCounters() {
  document.querySelectorAll('[data-counter]').forEach(el => {
    const obs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) { animateCounter(el, parseInt(el.dataset.counter)); obs.disconnect(); }
    }, { threshold: 0.5 });
    obs.observe(el);
  });
}

// ─── Modal Helpers ───────────────────────────
function openModal(id) {
  document.getElementById(id)?.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal(id) {
  document.getElementById(id)?.classList.remove('open');
  document.body.style.overflow = '';
}
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('open');
    document.body.style.overflow = '';
  }
});

// ─── Tabs ────────────────────────────────────
function initTabs(containerSelector) {
  document.querySelectorAll(containerSelector + ' .tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const parent = btn.closest(containerSelector);
      parent.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      parent.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(btn.dataset.tab)?.classList.add('active');
    });
  });
}

// ─── Accordion ───────────────────────────────
function initAccordions() {
  document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', () => {
      const item = header.closest('.accordion-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
}

// ─── Gamification Helpers ────────────────────
const BADGES = {
  explorer:   { icon:'🧭', label:'Career Explorer',    desc:'Viewed 3+ career paths' },
  builder:    { icon:'📄', label:'Resume Builder',     desc:'Completed your resume' },
  quizAce:    { icon:'🎯', label:'Quiz Ace',           desc:'Scored 80%+ in a quiz' },
  learner:    { icon:'📈', label:'Eager Learner',      desc:'Completed 5+ skills' },
  storyteller:{ icon:'📖', label:'Storyteller',        desc:'Shared a placement story' },
  bookworm:   { icon:'📚', label:'Bookworm',           desc:'Bookmarked 5+ resources' },
};
function getBadges() { try { return JSON.parse(localStorage.getItem('pcn_badges')) || []; } catch { return []; } }
function awardBadge(id) {
  const badges = getBadges();
  if (!badges.includes(id)) {
    badges.push(id);
    localStorage.setItem('pcn_badges', JSON.stringify(badges));
    const b = BADGES[id];
    if (b) showToast(`🏆 Badge Unlocked: ${b.label}!`, 'success', 4000);
  }
}

// ─── Streak Tracker ──────────────────────────
function updateStreak() {
  const today = new Date().toDateString();
  const last = localStorage.getItem('pcn_lastVisit');
  let streak = parseInt(localStorage.getItem('pcn_streak') || '0');
  if (last !== today) {
    const yesterday = new Date(); yesterday.setDate(yesterday.getDate() - 1);
    streak = (last === yesterday.toDateString()) ? streak + 1 : 1;
    localStorage.setItem('pcn_streak', streak);
    localStorage.setItem('pcn_lastVisit', today);
  }
  return streak;
}

// ─── Init All ────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderScrollTop();
  initAOS();
  initCounters();
  initAccordions();
  updateStreak();
});
