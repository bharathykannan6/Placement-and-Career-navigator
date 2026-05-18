/* ═══════════════════════════════════════
   SKILLS.JS — Roadmap Logic, XP, Badges
   ═══════════════════════════════════════ */

const ROADMAP = {
  beginner: [
    { id:'b1', icon:'🐍', title:'Learn Programming Basics', desc:'Pick Python or Java. Learn variables, loops, functions, and OOP.', xp:30, progress:100, link:'https://www.coursera.org/learn/python', linkLabel:'Python for Everybody – Coursera' },
    { id:'b2', icon:'🏗️', title:'Data Structures Basics', desc:'Arrays, LinkedLists, Stacks, Queues — understand and implement each.', xp:40, progress:75, link:'https://www.geeksforgeeks.org/data-structures/', linkLabel:'GFG – Data Structures' },
    { id:'b3', icon:'🌐', title:'Web Basics (HTML/CSS/JS)', desc:'Build static web pages, understand the DOM, CSS box model and JS events.', xp:25, progress:60, link:'https://www.w3schools.com', linkLabel:'W3Schools' },
    { id:'b4', icon:'🔧', title:'Version Control (Git)', desc:'Learn Git: init, commit, branch, merge, pull requests on GitHub.', xp:20, progress:40, link:'https://learngitbranching.js.org/', linkLabel:'Learn Git Branching' },
    { id:'b5', icon:'🗄️', title:'SQL & Databases', desc:'Write SELECT, JOIN, GROUP BY queries. Understand relational DB concepts.', xp:30, progress:20, link:'https://sqlbolt.com/', linkLabel:'SQLBolt' },
    { id:'b6', icon:'🎯', title:'Solve 30 Easy LeetCode Problems', desc:'Focus on arrays, strings, and basic recursion. Build problem-solving intuition.', xp:50, progress:0, link:'https://leetcode.com/problemset/', linkLabel:'LeetCode' },
  ],
  intermediate: [
    { id:'i1', icon:'🌳', title:'Advanced Data Structures', desc:'Trees, Graphs, Heaps, Tries — master traversals and applications.', xp:60, progress:80 },
    { id:'i2', icon:'⚡', title:'Algorithms & Complexity', desc:'Sorting, Searching, Greedy, Divide & Conquer, BFS/DFS, Big-O analysis.', xp:70, progress:55 },
    { id:'i3', icon:'🔄', title:'Dynamic Programming', desc:'Memoization, tabulation — solve classic DP problems (Knapsack, LCS, etc.)', xp:80, progress:30 },
    { id:'i4', icon:'🖥️', title:'Operating Systems', desc:'Processes, threads, scheduling, memory management — interview essentials.', xp:50, progress:20 },
    { id:'i5', icon:'🌊', title:'Computer Networks', desc:'TCP/IP, OSI model, HTTP, DNS — know how the internet works.', xp:50, progress:10 },
    { id:'i6', icon:'🏗️', title:'Build a Full-Stack Project', desc:'Create a CRUD application with a backend (Node/Django) and database.', xp:100, progress:0 },
  ],
  advanced: [
    { id:'a1', icon:'🏛️', title:'System Design', desc:'Learn scalability, CAP theorem, load balancing, caching, DB sharding.', xp:100, progress:70 },
    { id:'a2', icon:'🐳', title:'Docker & Kubernetes', desc:'Containerize applications, manage clusters, and understand orchestration.', xp:90, progress:40 },
    { id:'a3', icon:'🧠', title:'Competitive Programming (300+)', desc:'Solve Medium/Hard LeetCode. Try Codeforces, AtCoder, competitive contests.', xp:120, progress:20 },
    { id:'a4', icon:'🔐', title:'Cloud Certification', desc:'AWS/Azure/GCP fundamentals certification to boost your resume credibility.', xp:80, progress:10 },
    { id:'a5', icon:'🎯', title:'Mock Interviews & FAANG Prep', desc:'Practice timed mock interviews. Do pramp.com, interviewing.io sessions.', xp:80, progress:0 },
    { id:'a6', icon:'🌍', title:'Open Source Contribution', desc:'Contribute PRs to GitHub projects. Build your developer reputation.', xp:70, progress:0 },
  ],
};

const BEGINNER_RESOURCES = [
  { icon:'🐍', label:'Python – Coursera', url:'https://www.coursera.org/learn/python' },
  { icon:'💻', label:'CS50 – Harvard (Free)', url:'https://cs50.harvard.edu/x/' },
  { icon:'📖', label:'GeeksForGeeks DSA', url:'https://www.geeksforgeeks.org/data-structures/' },
  { icon:'🎯', label:'LeetCode – Easy Problems', url:'https://leetcode.com/problemset/?difficulty=Easy' },
  { icon:'🌐', label:'The Odin Project (Web)', url:'https://www.theodinproject.com/' },
];

let completedSkills = JSON.parse(localStorage.getItem('pcn_completedSkills') || '[]');
let totalXP = parseInt(localStorage.getItem('pcn_xp') || '0');

function computeXP() {
  return ROADMAP.beginner.concat(ROADMAP.intermediate, ROADMAP.advanced)
    .filter(s => completedSkills.includes(s.id))
    .reduce((sum, s) => sum + s.xp, 0);
}

function updateXPBar() {
  totalXP = computeXP();
  const maxXP = 500;
  const pct = Math.min((totalXP / maxXP) * 100, 100);
  const fillEl = document.getElementById('xpBarFill');
  const valEl = document.getElementById('xpValue');
  const levelEl = document.getElementById('levelTag');
  if (fillEl) fillEl.style.width = pct + '%';
  if (valEl) valEl.textContent = `${totalXP} / ${maxXP} XP`;
  let level = 'Beginner';
  if (totalXP >= 300) level = 'Advanced';
  else if (totalXP >= 150) level = 'Intermediate';
  if (levelEl) { levelEl.textContent = level; levelEl.className = `tag ${level === 'Advanced' ? 'tag-accent' : level === 'Intermediate' ? 'tag-primary' : 'tag-info'}`; }
  localStorage.setItem('pcn_xp', totalXP);
}

function renderRoadmap(level) {
  const skills = ROADMAP[level];
  const container = document.getElementById(`roadmap-${level}`);
  if (!container) return;

  container.innerHTML = skills.map((s, idx) => {
    const done = completedSkills.includes(s.id);
    const prog = done ? 100 : s.progress;
    return `
      <div class="skill-node ${done ? 'completed' : ''}" id="node-${s.id}">
        <div class="skill-node-header">
          <div class="skill-node-icon">${s.icon}</div>
          <div>
            <div class="skill-node-title">${s.title} ${done ? '✅' : ''}</div>
            <div style="display:flex;gap:.5rem;margin-top:.25rem;">
              <span class="tag ${done ? 'tag-accent' : 'tag-primary'}" style="font-size:.65rem;">${done ? 'Completed' : 'In Progress'}</span>
              <span class="skill-xp">+${s.xp} XP</span>
            </div>
          </div>
        </div>
        <p class="skill-node-desc">${s.desc}</p>
        <div class="skill-node-progress">
          <div class="progress-label"><span>Progress</span><span>${prog}%</span></div>
          <div class="progress-wrap"><div class="progress-bar ${done ? 'accent' : ''}" style="width:${prog}%"></div></div>
        </div>
        <div class="skill-node-footer">
          <button class="mark-done-btn" onclick="markDone('${s.id}','${level}')">
            ${done ? '✅ Completed' : '☑ Mark as Done'}
          </button>
          ${s.link ? `<a href="${s.link}" target="_blank" rel="noopener" class="btn btn-ghost btn-sm" onclick="event.stopPropagation()">📖 Learn</a>` : ''}
        </div>
      </div>
      ${idx < skills.length - 1 ? '<div class="roadmap-connector"></div>' : ''}
    `;
  }).join('');
}

function markDone(id, level) {
  if (!completedSkills.includes(id)) {
    completedSkills.push(id);
    localStorage.setItem('pcn_completedSkills', JSON.stringify(completedSkills));
    updateXPBar();
    renderRoadmap(level);
    const total = completedSkills.length;
    setProgress('skillsCompleted', total);
    if (total >= 1) awardBadge('learner');
    showToast(`Skill completed! +XP earned 🎉`, 'success');
  }
}

function renderBeginnerResources() {
  const el = document.getElementById('beginner-resources');
  if (!el) return;
  el.innerHTML = BEGINNER_RESOURCES.map(r =>
    `<a href="${r.url}" target="_blank" rel="noopener" class="resource-mini-item">${r.icon} ${r.label}</a>`
  ).join('');
}

function renderBadges() {
  const grid = document.getElementById('badgesGrid');
  if (!grid) return;
  const earned = getBadges();
  grid.innerHTML = Object.entries(BADGES).map(([id, b]) => {
    const unlocked = earned.includes(id);
    return `
      <div class="badge-card ${unlocked ? 'unlocked' : 'locked'}">
        <span class="badge-icon">${b.icon}</span>
        <div class="badge-label-text">${b.label}</div>
        <div class="badge-desc">${b.desc}</div>
        <div class="badge-status">${unlocked ? '✅ Unlocked' : '🔒 Locked'}</div>
      </div>`;
  }).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  renderRoadmap('beginner');
  renderRoadmap('intermediate');
  renderRoadmap('advanced');
  renderBeginnerResources();
  renderBadges();
  updateXPBar();
  initTabs('#skillTabs');
});
