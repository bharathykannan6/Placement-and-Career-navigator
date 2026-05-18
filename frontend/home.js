/* ═══════════════════════════════════════
   HOME PAGE JAVASCRIPT
   ═══════════════════════════════════════ */

// ── Typing Animation ──────────────────────
const words = ['Dream Job', 'Top Company', 'Tech Career', 'Future Role'];
let wordIdx = 0, charIdx = 0, isDeleting = false;
const el = document.getElementById('typingText');

function type() {
  if (!el) return;
  const word = words[wordIdx];
  if (!isDeleting) {
    el.textContent = word.substring(0, charIdx + 1);
    charIdx++;
    if (charIdx === word.length) { isDeleting = true; setTimeout(type, 1800); return; }
  } else {
    el.textContent = word.substring(0, charIdx - 1);
    charIdx--;
    if (charIdx === 0) { isDeleting = false; wordIdx = (wordIdx + 1) % words.length; }
  }
  setTimeout(type, isDeleting ? 60 : 100);
}

// ── Animated hero stat counters ───────────
function animateHeroCounter(el, target) {
  let val = 0;
  const step = target / 60;
  const timer = setInterval(() => {
    val += step;
    if (val >= target) { el.textContent = target.toLocaleString() + '+'; clearInterval(timer); return; }
    el.textContent = Math.floor(val).toLocaleString();
  }, 25);
}

// ── Readiness Score on Hero ───────────────
function updateHeroScore() {
  const scoreEl = document.getElementById('heroScore');
  const badgeEl = document.getElementById('heroBadge');
  const score = getReadinessScore();
  if (scoreEl) scoreEl.textContent = score + '% Ready';
  const badges = getBadges();
  if (badgeEl && badges.length > 0) {
    const last = badges[badges.length - 1];
    badgeEl.textContent = BADGES[last]?.label || 'Keep Going!';
  }
}

// ── Particles ────────────────────────────
function createParticles() {
  const container = document.getElementById('heroParticles');
  if (!container) return;
  for (let i = 0; i < 12; i++) {
    const p = document.createElement('div');
    const size = Math.random() * 60 + 20;
    p.className = 'particle';
    p.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random()*100}%; top:${Math.random()*100}%;
      --dur:${Math.random()*6+4}s; --delay:-${Math.random()*6}s;
    `;
    container.appendChild(p);
  }
}

// ── Init ─────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  type();
  createParticles();
  updateHeroScore();

  // Animate hero stat nums
  document.querySelectorAll('.hero-stat-num[data-counter]').forEach(el => {
    animateHeroCounter(el, parseInt(el.dataset.counter));
  });
});
