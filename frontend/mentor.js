/* ═══════════════════════════════════════
   MENTOR.JS — Profiles & Stories
   ═══════════════════════════════════════ */

const MENTORS = [
  { name:'Rahul Verma', initials:'RV', color:'#6C63FF', role:'Senior Software Engineer', company:'Google', exp:'5 years', tip:'Focus on DSA first — it is the gateway to top companies. Build 2-3 solid projects and be able to talk about every line of code in them.' },
  { name:'Sneha Patel', initials:'SP', color:'#10B981', role:'Data Scientist', company:'Amazon', exp:'4 years', tip:'Kaggle competitions changed my life. Work on real datasets, document your notebooks clearly, and create a strong GitHub profile.' },
  { name:'Amit Kumar', initials:'AK', color:'#F59E0B', role:'DevOps Engineer', company:'Microsoft', exp:'6 years', tip:'Get AWS certification early — it opens tons of doors. Learn Docker and Kubernetes through hands-on projects, not just theory.' },
  { name:'Priya Nair', initials:'PN', color:'#EC4899', role:'UI/UX Designer', company:'Swiggy', exp:'3 years', tip:'Build a Behance/Dribbble portfolio with 4-5 strong case studies. Show your thinking process, not just the final design.' },
  { name:'Karthik Rao', initials:'KR', color:'#3B82F6', role:'Cybersecurity Analyst', company:'Deloitte', exp:'4 years', tip:'TryHackMe and HackTheBox are goldmines. Practice daily, get CompTIA Security+ certified, and document your CTF write-ups.' },
  { name:'Divya Menon', initials:'DM', color:'#8B5CF6', role:'ML Engineer', company:'Flipkart', exp:'3 years', tip:'Do not just watch tutorials — implement every ML paper you read. Kaggle + strong Python skills + system design will differentiate you.' },
];

const DEFAULT_STORIES = [
  {
    id: 's1', name: 'Arjun Reddy', company: 'Amazon', role: 'SDE-1', pkg: '18 LPA',
    text: 'Cracking Amazon was a rollercoaster. I failed my first attempt in the online test but used that as fuel. I spent 3 months doing 300+ LeetCode problems focusing on graphs and DP specifically. The key was mock interviews — I did 20+ before the real thing. Don\'t skip system design; even for freshers, Amazon asks basic design questions. My tip: read every day on the company\'s leadership principles and align your answers to them.',
    date: 'Feb 2026', likes: 47, likedBy: [],
  },
  {
    id: 's2', name: 'Meera Singh', company: 'Infosys', role: 'Systems Engineer', pkg: '6.5 LPA',
    text: 'For service companies, InfyTQ certification is a must. I completed the entire course 2 months before campus. The aptitude section was tougher than expected — practice Quantitative questions daily using IndiaBix. HR round is key — practice "Tell me about yourself" until it feels natural. Don\'t underestimate communication skills!',
    date: 'Jan 2026', likes: 31, likedBy: [],
  },
  {
    id: 's3', name: 'Varun Sharma', company: 'TCS', role: 'Assistant Systems Engineer', pkg: '7 LPA',
    text: 'TCS NQT was my first campus placement attempt. English section was the trickiest — many friends failed there despite being techies. Practice reading comprehension and grammar daily. For the technical interview, they focus on basics: OOPs, DBMS, and one programming language. Be honest about what you know and don\'t bluff — interviewers catch it immediately.',
    date: 'Dec 2025', likes: 28, likedBy: [],
  },
];

function renderMentors() {
  const grid = document.getElementById('mentorGrid');
  if (!grid) return;
  grid.innerHTML = MENTORS.map(m => `
    <div class="mentor-card" data-aos>
      <div class="mentor-avatar" style="background:${m.color}">${m.initials}</div>
      <div class="mentor-name">${m.name}</div>
      <div class="mentor-role">${m.role}</div>
      <div class="mentor-company">🏢 ${m.company} · ${m.exp}</div>
      <div class="mentor-tip">${m.tip}</div>
    </div>`).join('');
}

function getStories() {
  try {
    const stored = JSON.parse(localStorage.getItem('pcn_stories') || '[]');
    return stored.length > 0 ? stored : DEFAULT_STORIES;
  } catch { return DEFAULT_STORIES; }
}
function saveStories(stories) { localStorage.setItem('pcn_stories', JSON.stringify(stories)); }

function renderStories() {
  const list = document.getElementById('storiesList');
  if (!list) return;
  const stories = getStories();
  if (stories.length === 0) { list.innerHTML = '<p style="color:var(--text-muted);text-align:center;padding:2rem;">No stories yet. Be the first to share!</p>'; return; }
  list.innerHTML = stories.map(s => {
    const likedKey = `pcn_liked_${s.id}`;
    const liked = localStorage.getItem(likedKey) === '1';
    return `
    <div class="story-card" data-aos>
      <div class="story-card-header">
        <div class="avatar avatar-lg">${s.name.split(' ').map(n=>n[0]).join('').slice(0,2)}</div>
        <div class="story-meta">
          <div class="story-author">${s.name}</div>
          <div class="story-placement">
            <span class="tag tag-primary">${s.company}</span>
            <span class="tag tag-accent">${s.role}</span>
            ${s.pkg ? `<span class="tag tag-info">${s.pkg}</span>` : ''}
          </div>
        </div>
      </div>
      <p class="story-text">${s.text}</p>
      <div class="story-footer">
        <span class="story-date">📅 ${s.date}</span>
        <button class="like-btn ${liked ? 'liked' : ''}" onclick="toggleLike('${s.id}',this)">
          ${liked ? '❤️' : '🤍'} ${s.likes}
        </button>
      </div>
    </div>`;
  }).join('');
}

function toggleLike(id, btn) {
  const likedKey = `pcn_liked_${id}`;
  const wasLiked = localStorage.getItem(likedKey) === '1';
  const stories = getStories();
  const story = stories.find(s => s.id === id);
  if (!story) return;
  if (wasLiked) {
    story.likes = Math.max(0, story.likes - 1);
    localStorage.removeItem(likedKey);
    btn.classList.remove('liked');
  } else {
    story.likes++;
    localStorage.setItem(likedKey, '1');
    btn.classList.add('liked');
  }
  saveStories(stories);
  btn.innerHTML = `${localStorage.getItem(likedKey) === '1' ? '❤️' : '🤍'} ${story.likes}`;
}

function submitStory() {
  const name = document.getElementById('story-name')?.value?.trim();
  const company = document.getElementById('story-company')?.value?.trim();
  const role = document.getElementById('story-role')?.value?.trim();
  const pkg = document.getElementById('story-pkg')?.value?.trim();
  const text = document.getElementById('story-text')?.value?.trim();
  if (!name || !company || !text) { showToast('Please fill in Name, Company, and Story!', 'error'); return; }
  const stories = getStories();
  const now = new Date();
  const newStory = {
    id: 's' + Date.now(), name, company, role: role || 'Intern', pkg,
    text, likes: 0, likedBy: [],
    date: now.toLocaleDateString('en-IN', { month:'short', year:'numeric' }),
  };
  stories.unshift(newStory);
  saveStories(stories);
  ['story-name','story-company','story-role','story-pkg','story-text'].forEach(id => {
    const e = document.getElementById(id); if (e) e.value = '';
  });
  renderStories();
  awardBadge('storyteller');
  showToast('Story shared! 🎉 Thank you for inspiring others.', 'success', 4000);
  setProgress('storiesShared', true);
}

document.addEventListener('DOMContentLoaded', () => { renderMentors(); renderStories(); });
