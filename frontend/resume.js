/* ═══════════════════════════════════════
   RESUME.JS — Live Preview + ATS Scoring
   ═══════════════════════════════════════ */

// ── Helpers ─────────────────────────────
const v = id => document.getElementById(id)?.value?.trim() || '';
const el = id => document.getElementById(id);
const set = (id, html) => { const e = el(id); if (e) e.innerHTML = html; };
const setText = (id, txt) => { const e = el(id); if (e) e.textContent = txt || ''; };

// ── Live Update ──────────────────────────
function liveUpdate() {
  updatePreview();
  updateATS();
  saveToStorage();
}

// ── Preview ──────────────────────────────
function updatePreview() {
  // Header
  setText('prev-name', v('r-name') || 'Your Name');
  setText('prev-title', v('r-title') || 'Job Title');
  const contact = [v('r-email'), v('r-phone')].filter(Boolean).join(' | ');
  setText('prev-contact', contact || 'email@example.com | Phone');
  const links = [v('r-linkedin') ? `🔗 ${v('r-linkedin')}` : '', v('r-github') ? `💻 ${v('r-github')}` : ''].filter(Boolean).join(' &nbsp;|&nbsp; ');
  set('prev-links', links);

  // Summary
  setText('prev-summary', v('r-summary') || 'Your professional summary will appear here...');

  // Education
  const edu = [v('r-degree'), v('r-college'), v('r-year'), v('r-cgpa') ? `CGPA: ${v('r-cgpa')}` : ''].filter(Boolean);
  set('prev-edu', edu.length > 0 ? `
    <div class="rp-exp-item">
      <div class="rp-item-header"><span class="rp-item-title">${v('r-degree') || ''}</span><span class="rp-item-date">${v('r-year') || ''}</span></div>
      <div class="rp-item-sub">${v('r-college') || ''} ${v('r-cgpa') ? '— CGPA: ' + v('r-cgpa') : ''}</div>
    </div>` : '<p class="rp-text">Add your education details.</p>');

  // Skills
  const skills = v('r-skills').split(',').map(s => s.trim()).filter(Boolean);
  set('prev-skills', skills.length > 0
    ? skills.map(s => `<span class="rp-skill-chip">${s}</span>`).join('')
    : '<span style="color:#999;font-size:9pt">No skills added yet.</span>');

  // Experience
  const expEntries = document.querySelectorAll('.exp-entry');
  let expHtml = '';
  expEntries.forEach(entry => {
    const role = entry.querySelector('.exp-role')?.value?.trim();
    const company = entry.querySelector('.exp-company')?.value?.trim();
    const dur = entry.querySelector('.exp-duration')?.value?.trim();
    const desc = entry.querySelector('.exp-desc')?.value?.trim();
    if (role || company) {
      expHtml += `<div class="rp-exp-item">
        <div class="rp-item-header"><span class="rp-item-title">${role || ''} ${company ? '— ' + company : ''}</span><span class="rp-item-date">${dur || ''}</span></div>
        ${desc ? `<div class="rp-item-desc">${desc}</div>` : ''}
      </div>`;
    }
  });
  set('prev-exp', expHtml || '<p class="rp-text">Add your work experience / internships.</p>');

  // Projects
  const projEntries = document.querySelectorAll('.proj-entry');
  let projHtml = '';
  projEntries.forEach(entry => {
    const name = entry.querySelector('.proj-name')?.value?.trim();
    const stack = entry.querySelector('.proj-stack')?.value?.trim();
    const desc = entry.querySelector('.proj-desc')?.value?.trim();
    if (name) {
      projHtml += `<div class="rp-proj-item">
        <div class="rp-item-header"><span class="rp-item-title">${name}</span><span class="rp-item-sub">${stack || ''}</span></div>
        ${desc ? `<div class="rp-item-desc">${desc}</div>` : ''}
      </div>`;
    }
  });
  set('prev-proj', projHtml || '<p class="rp-text">Add your projects.</p>');

  // Certifications
  const certs = v('r-certs').split('\n').map(c => c.trim()).filter(Boolean);
  set('prev-certs', certs.length > 0
    ? certs.map(c => `<div class="rp-cert-item">${c}</div>`).join('')
    : '<p class="rp-text">No certifications added yet.</p>');
}

// ── ATS Scoring ──────────────────────────
const ATS_KEYWORDS = ['python','java','javascript','react','node','sql','aws','docker','git','agile',
  'rest api','machine learning','data','designed','developed','built','implemented','managed',
  'optimized','reduced','increased','led','collaborated','deployed','tested'];

function updateATS() {
  let score = 0; const tips = [];
  const allText = [v('r-name'), v('r-email'), v('r-summary'), v('r-degree'), v('r-college'),
    v('r-skills'), v('r-certs')].join(' ').toLowerCase();

  // Completeness checks
  if (v('r-name'))    { score += 10; } else tips.push('⚠️ Add your full name');
  if (v('r-email'))   { score += 8; }  else tips.push('⚠️ Add your email address');
  if (v('r-phone'))   { score += 5; }  else tips.push('💡 Add phone number');
  if (v('r-linkedin')) score += 5;     else tips.push('💡 Add your LinkedIn URL for credibility');
  if (v('r-summary') && v('r-summary').length > 50) { score += 15; } else tips.push('⚠️ Write a 50+ character professional summary');
  if (v('r-degree'))  { score += 8; }  else tips.push('⚠️ Add your education details');
  if (v('r-skills') && v('r-skills').split(',').length >= 4) { score += 12; } else tips.push('⚠️ Add at least 4 technical skills');

  // Keyword density
  const keywordsFound = ATS_KEYWORDS.filter(kw => allText.includes(kw));
  const kwScore = Math.min(keywordsFound.length * 2, 20);
  score += kwScore;
  if (keywordsFound.length < 3) tips.push('💡 Include more industry keywords (Python, REST API, Git, etc.)');

  // Experience & Projects
  const hasExp = document.querySelector('.exp-role')?.value?.trim();
  const hasProj = document.querySelector('.proj-name')?.value?.trim();
  if (hasExp) { score += 10; } else tips.push('💡 Add internships or work experience');
  if (hasProj) { score += 7; } else tips.push('💡 Add your best projects to stand out');

  score = Math.min(score, 100);

  // Update UI
  const fillEl = el('atsFill');
  const valEl = el('atsValue');
  const gradeEl = el('atsGrade');
  const tipsEl = el('atsTips');

  if (fillEl) fillEl.style.width = score + '%';
  if (valEl) valEl.textContent = score + '%';

  let grade = '', gradeColor = '';
  if (score >= 80)      { grade = '✅ Excellent'; gradeColor = 'var(--accent)'; }
  else if (score >= 60) { grade = '👍 Good'; gradeColor = 'var(--info)'; }
  else if (score >= 40) { grade = '⚠️ Average'; gradeColor = 'var(--warning)'; }
  else                  { grade = '❌ Needs Work'; gradeColor = 'var(--danger)'; }

  if (gradeEl) { gradeEl.textContent = grade; gradeEl.style.color = gradeColor; }
  if (tipsEl) {
    tipsEl.innerHTML = tips.length === 0
      ? '🎉 Great resume! You have covered all key sections.'
      : tips.slice(0, 3).join(' &nbsp;·&nbsp; ');
  }

  // Award badge
  if (score >= 60) { awardBadge('builder'); setProgress('resumeFilled', true); }
}

// ── Dynamic Add Experience / Project ─────
function addExp() {
  const list = document.getElementById('expList');
  const div = document.createElement('div');
  div.className = 'exp-entry';
  div.innerHTML = `<div class="grid-2">
    <div class="form-group"><label class="form-label">Role</label><input type="text" class="form-input exp-role" placeholder="Software Intern" oninput="liveUpdate()"/></div>
    <div class="form-group"><label class="form-label">Company</label><input type="text" class="form-input exp-company" placeholder="Company Name" oninput="liveUpdate()"/></div>
    <div class="form-group"><label class="form-label">Duration</label><input type="text" class="form-input exp-duration" placeholder="Jun 2024 – Aug 2024" oninput="liveUpdate()"/></div>
  </div>
  <div class="form-group"><label class="form-label">Responsibilities</label><textarea class="form-textarea exp-desc" rows="2" placeholder="• Bullet points..." oninput="liveUpdate()"></textarea></div>
  <button type="button" class="btn btn-ghost btn-sm" style="margin-top:.5rem;color:var(--danger)" onclick="this.closest('.exp-entry').remove();liveUpdate()">🗑 Remove</button>`;
  list.appendChild(div);
}

function addProj() {
  const list = document.getElementById('projList');
  const div = document.createElement('div');
  div.className = 'proj-entry';
  div.innerHTML = `<div class="grid-2">
    <div class="form-group"><label class="form-label">Project Name</label><input type="text" class="form-input proj-name" placeholder="Project Name" oninput="liveUpdate()"/></div>
    <div class="form-group"><label class="form-label">Tech Stack</label><input type="text" class="form-input proj-stack" placeholder="React, Node.js" oninput="liveUpdate()"/></div>
  </div>
  <div class="form-group"><label class="form-label">Description</label><textarea class="form-textarea proj-desc" rows="2" placeholder="• Key achievements..." oninput="liveUpdate()"></textarea></div>
  <button type="button" class="btn btn-ghost btn-sm" style="margin-top:.5rem;color:var(--danger)" onclick="this.closest('.proj-entry').remove();liveUpdate()">🗑 Remove</button>`;
  list.appendChild(div);
}

// ── Persistence ──────────────────────────
function saveToStorage() {
  const data = {
    name: v('r-name'), title: v('r-title'), email: v('r-email'), phone: v('r-phone'),
    linkedin: v('r-linkedin'), github: v('r-github'), summary: v('r-summary'),
    degree: v('r-degree'), college: v('r-college'), year: v('r-year'), cgpa: v('r-cgpa'),
    skills: v('r-skills'), certs: v('r-certs'),
  };
  localStorage.setItem('pcn_resume', JSON.stringify(data));
}

function loadFromStorage() {
  try {
    const data = JSON.parse(localStorage.getItem('pcn_resume') || '{}');
    if (!data.name) return;
    Object.entries({ 'r-name': data.name, 'r-title': data.title, 'r-email': data.email,
      'r-phone': data.phone, 'r-linkedin': data.linkedin, 'r-github': data.github,
      'r-summary': data.summary, 'r-degree': data.degree, 'r-college': data.college,
      'r-year': data.year, 'r-cgpa': data.cgpa, 'r-skills': data.skills, 'r-certs': data.certs,
    }).forEach(([id, val]) => { const e = document.getElementById(id); if (e && val) e.value = val; });
  } catch {}
}

// ── Init ─────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  loadFromStorage();
  liveUpdate();
});
