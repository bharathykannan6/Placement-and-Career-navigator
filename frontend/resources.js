/* ═══════════════════════════════════════
   RESOURCES.JS — Platform Cards + Filter
   ═══════════════════════════════════════ */

const RESOURCES = [
  { id:'r1', cat:'coding', difficulty:'hard', icon:'🟡', bg:'#FEF9C3', name:'LeetCode', desc:'The #1 platform for DSA practice. Solve 500+ problems with company-tagged questions and contest participation.', url:'https://leetcode.com', tags:['DSA','Algorithms','Interview'] },
  { id:'r2', cat:'coding', difficulty:'easy', icon:'🟢', bg:'#D1FAE5', name:'GeeksForGeeks', desc:'Comprehensive CS tutorials — DSA, OS, DBMS, CN theory with practice problems and interview experiences.', url:'https://geeksforgeeks.org', tags:['Theory','DSA','Interviews'] },
  { id:'r3', cat:'mock', difficulty:'medium', icon:'💜', bg:'#EDE9FE', name:'HackerRank', desc:'Practice coding challenges, take skill certifications, and attempt company-specific mock tests.', url:'https://hackerrank.com', tags:['Coding','Certification','Mock'] },
  { id:'r4', cat:'coding', difficulty:'hard', icon:'🔵', bg:'#DBEAFE', name:'Codeforces', desc:'Competitive programming platform with regular contests to sharpen algorithmic thinking at a high level.', url:'https://codeforces.com', tags:['Competitive','Advanced','Contests'] },
  { id:'r5', cat:'learning', difficulty:'easy', icon:'🎓', bg:'#FEF3C7', name:'Coursera', desc:'World-class courses from Stanford, Google, IBM. Get certificates that enhance your resume ATS score.', url:'https://coursera.org', tags:['Certificates','ML','Python'] },
  { id:'r6', cat:'learning', difficulty:'easy', icon:'📹', bg:'#FEE2E2', name:'YouTube (Striver)', desc:'Striver\'s A2Z DSA course — the most comprehensive free DSA series on YouTube for placement prep.', url:'https://youtube.com/@takeUforward', tags:['Free','DSA','Video'] },
  { id:'r7', cat:'mock', difficulty:'medium', icon:'🏆', bg:'#FEF9C3', name:'HackerEarth', desc:'Mock tests, hackathons, and company-specific coding challenges used by recruiters for initial screening.', url:'https://hackerearth.com', tags:['Mock','Hackathon','Company'] },
  { id:'r8', cat:'learning', difficulty:'medium', icon:'🔷', bg:'#EFF6FF', name:'Udemy', desc:'Affordable courses on everything — from JavaScript to system design. Check for 90% off sales regularly.', url:'https://udemy.com', tags:['Paid','Full Stack','System Design'] },
  { id:'r9', cat:'placement', difficulty:'easy', icon:'💼', bg:'#D1FAE5', name:'Internshala', desc:'Find internships and entry-level jobs. Great for building experience and getting your first work placement.', url:'https://internshala.com', tags:['Internship','Jobs','Students'] },
  { id:'r10', cat:'placement', difficulty:'easy', icon:'🔵', bg:'#DBEAFE', name:'LinkedIn', desc:'Build your professional network, showcase your projects, and apply directly to company listings.', url:'https://linkedin.com', tags:['Networking','Jobs','Profile'] },
  { id:'r11', cat:'coding', difficulty:'medium', icon:'🟣', bg:'#EDE9FE', name:'CodeChef', desc:'Indian competitive programming platform with beginner-friendly ratings. Good for building coding confidence.', url:'https://codechef.com', tags:['Competitive','Ratings','Indian'] },
  { id:'r12', cat:'mock', difficulty:'easy', icon:'📝', bg:'#FEF3C7', name:'IndiaBix', desc:'Aptitude, verbal, logical and technical quiz practice. Essential for TCS/Wipro/Infosys aptitude rounds.', url:'https://indiabix.com', tags:['Aptitude','Verbal','Service'] },
  { id:'r13', cat:'learning', difficulty:'hard', icon:'⚙️', bg:'#F0FDF4', name:'The Odin Project', desc:'Free full-stack web dev curriculum. Build real projects while learning HTML, CSS, JS, React, Node.', url:'https://theodinproject.com', tags:['Free','Full Stack','Project'] },
  { id:'r14', cat:'placement', difficulty:'medium', icon:'🌐', bg:'#ECFDF5', name:'Naukri.com', desc:'India\'s #1 job portal. Upload your resume, set job alerts, and apply to thousands of tech openings.', url:'https://naukri.com', tags:['Jobs','Resume','Alerts'] },
  { id:'r15', cat:'coding', difficulty:'medium', icon:'🔴', bg:'#FEE2E2', name:'AtCoder', desc:'Japanese competitive programming platform known for clean problems. Excellent for math-based algorithmic thinking.', url:'https://atcoder.jp', tags:['Competitive','Math','Advanced'] },
];

let resFilter = 'all';
let bookmarks = JSON.parse(localStorage.getItem('pcn_bookmarks') || '[]');

function renderResources() {
  const search = document.getElementById('resSearch')?.value.toLowerCase() || '';
  const grid = document.getElementById('resourcesGrid');
  if (!grid) return;

  const filtered = RESOURCES.filter(r => {
    const matchSearch = !search || r.name.toLowerCase().includes(search) || r.desc.toLowerCase().includes(search) || r.tags.some(t => t.toLowerCase().includes(search));
    const matchFilter = resFilter === 'all' || r.cat === resFilter || r.difficulty === resFilter;
    return matchSearch && matchFilter;
  });

  grid.innerHTML = filtered.map(r => {
    const isBookmarked = bookmarks.includes(r.id);
    return `
    <div class="resource-card" data-aos>
      <div class="resource-card-top">
        <div class="resource-icon" style="background:${r.bg}">${r.icon}</div>
        <button class="bookmark-btn" onclick="toggleBookmark('${r.id}',this)" title="Bookmark">
          ${isBookmarked ? '🔖' : '📄'}
        </button>
      </div>
      <div class="resource-name">${r.name}</div>
      <div class="resource-desc">${r.desc}</div>
      <div class="resource-tags">
        <span class="tag tag-${r.difficulty === 'easy' ? 'easy' : r.difficulty === 'hard' ? 'hard' : 'medium'}">${r.difficulty.charAt(0).toUpperCase() + r.difficulty.slice(1)}</span>
        ${r.tags.slice(0,2).map(t => `<span class="tag tag-primary" style="font-size:.68rem;">${t}</span>`).join('')}
      </div>
      <button class="resource-visit-btn" onclick="confirmVisit('${r.url}','${r.name}')">🚀 Visit ${r.name}</button>
    </div>`;
  }).join('');
}

function toggleBookmark(id, btn) {
  if (bookmarks.includes(id)) {
    bookmarks = bookmarks.filter(b => b !== id);
    btn.textContent = '📄';
    showToast('Bookmark removed', 'info');
  } else {
    bookmarks.push(id);
    btn.textContent = '🔖';
    showToast('Bookmarked! 🔖', 'success');
    if (bookmarks.length >= 5) { awardBadge('bookworm'); }
    setProgress('resourcesBookmarked', bookmarks.length);
  }
  localStorage.setItem('pcn_bookmarks', JSON.stringify(bookmarks));
}

function confirmVisit(url, name) {
  document.getElementById('linkTarget').textContent = url;
  document.getElementById('linkConfirm').href = url;
  openModal('linkModal');
}

function setResFilter(filter, btn) {
  resFilter = filter;
  document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  renderResources();
}
function filterRes() { renderResources(); }

document.addEventListener('DOMContentLoaded', renderResources);
