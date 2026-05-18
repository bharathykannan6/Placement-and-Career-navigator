/* ═══════════════════════════════════════
   CAREER.JS — Career Path Explorer Logic
   ═══════════════════════════════════════ */

const CAREERS = [
  {
    id: 'swe', category: 'development', icon: '💻', color: '#6C63FF',
    title: 'Software Developer', salary: '6–18 LPA', growth: 'High',
    demand: '⭐⭐⭐⭐⭐', workMode: 'Hybrid / Remote',
    skills: ['Data Structures', 'Algorithms', 'Java/Python', 'Git', 'SQL', 'REST APIs'],
    description: 'Build and maintain software applications for web, mobile, or desktop platforms.',
    roadmap: [
      'Master a programming language (Java/Python/C++)',
      'Learn Data Structures & Algorithms',
      'Build projects: CRUD app, REST API',
      'Learn Git, SQL, and basic system design',
      'Apply for internships and practice on LeetCode',
    ],
    companies: ['Google', 'Amazon', 'Microsoft', 'TCS', 'Infosys'],
    avgSalary: '₹8 LPA (Fresher)',
  },
  {
    id: 'ds', category: 'data', icon: '📊', color: '#10B981',
    title: 'Data Scientist', salary: '8–25 LPA', growth: 'Very High',
    demand: '⭐⭐⭐⭐⭐', workMode: 'Remote / Office',
    skills: ['Python', 'Machine Learning', 'Pandas', 'SQL', 'Statistics', 'TensorFlow'],
    description: 'Analyze complex data to generate insights and build predictive models for business decisions.',
    roadmap: [
      'Learn Python + NumPy + Pandas',
      'Study Statistics & Probability',
      'Learn ML algorithms (Sklearn)',
      'Work on real datasets (Kaggle)',
      'Build end-to-end ML pipelines',
    ],
    companies: ['Amazon', 'Flipkart', 'Mu Sigma', 'Fractal', 'Walmart Labs'],
    avgSalary: '₹10 LPA (Fresher)',
  },
  {
    id: 'cloud', category: 'cloud', icon: '☁️', color: '#3B82F6',
    title: 'Cloud Engineer', salary: '7–22 LPA', growth: 'High',
    demand: '⭐⭐⭐⭐', workMode: 'Remote',
    skills: ['AWS/Azure/GCP', 'Linux', 'Terraform', 'Docker', 'Kubernetes', 'CI/CD'],
    description: 'Design, deploy, and manage cloud infrastructure and services to support business applications.',
    roadmap: [
      'Learn Linux and networking basics',
      'Get AWS / Azure fundamentals certification',
      'Learn Docker and containerization',
      'Study Terraform for IaC',
      'Build a cloud-native deployment project',
    ],
    companies: ['AWS', 'Microsoft', 'Google Cloud', 'Accenture', 'Deloitte'],
    avgSalary: '₹9 LPA (Fresher)',
  },
  {
    id: 'devops', category: 'cloud', icon: '⚙️', color: '#F59E0B',
    title: 'DevOps Engineer', salary: '7–20 LPA', growth: 'High',
    demand: '⭐⭐⭐⭐', workMode: 'Hybrid',
    skills: ['Jenkins', 'Kubernetes', 'Docker', 'Ansible', 'GitHub Actions', 'Monitoring'],
    description: 'Bridge development and operations by automating pipelines, deployments, and infrastructure.',
    roadmap: [
      'Learn Linux administration',
      'Master Git and version control workflows',
      'Set up CI/CD with Jenkins/GitHub Actions',
      'Learn Docker & Kubernetes',
      'Practice monitoring with Prometheus & Grafana',
    ],
    companies: ['Wipro', 'HCL', 'IBM', 'Ericsson', 'ThoughtWorks'],
    avgSalary: '₹8 LPA (Fresher)',
  },
  {
    id: 'uiux', category: 'design', icon: '🎨', color: '#EC4899',
    title: 'UI/UX Designer', salary: '5–18 LPA', growth: 'Medium-High',
    demand: '⭐⭐⭐⭐', workMode: 'Remote / Hybrid',
    skills: ['Figma', 'Adobe XD', 'User Research', 'Prototyping', 'HTML/CSS', 'Design Systems'],
    description: 'Design intuitive, beautiful user interfaces and experiences for web and mobile applications.',
    roadmap: [
      'Learn design fundamentals (color, typography, layout)',
      'Master Figma and wireframing',
      'Study UX research methods',
      'Build a portfolio with 3-5 case studies',
      'Learn basic HTML/CSS for developer handoff',
    ],
    companies: ['Swiggy', 'Zomato', 'Razorpay', 'CRED', 'Atlassian'],
    avgSalary: '₹6 LPA (Fresher)',
  },
  {
    id: 'cyber', category: 'security', icon: '🔐', color: '#EF4444',
    title: 'Cybersecurity Analyst', salary: '6–20 LPA', growth: 'Very High',
    demand: '⭐⭐⭐⭐⭐', workMode: 'Office / Hybrid',
    skills: ['Ethical Hacking', 'Network Security', 'SIEM', 'Penetration Testing', 'Python', 'Linux'],
    description: 'Protect organizations from cyber threats by analyzing vulnerabilities and implementing security measures.',
    roadmap: [
      'Learn networking fundamentals (TCP/IP, OSI)',
      'Get CompTIA Security+ certification',
      'Practice on TryHackMe / HackTheBox',
      'Learn vulnerability assessment tools',
      'Study incident response and forensics',
    ],
    companies: ['KPMG', 'EY', 'Deloitte', 'Wipro Security', 'IBM Security'],
    avgSalary: '₹7 LPA (Fresher)',
  },
  {
    id: 'ml', category: 'data', icon: '🤖', color: '#8B5CF6',
    title: 'ML Engineer', salary: '10–30 LPA', growth: 'Explosive',
    demand: '⭐⭐⭐⭐⭐', workMode: 'Remote',
    skills: ['Python', 'PyTorch/TF', 'MLOps', 'Feature Engineering', 'System Design', 'Scala'],
    description: 'Build and deploy machine learning models at scale, bridging the gap between research and production.',
    roadmap: [
      'Master Python + ML libraries thoroughly',
      'Learn deep learning (CNNs, RNNs, Transformers)',
      'Study MLOps (MLflow, Kubeflow)',
      'Contribute to open-source ML projects',
      'Build end-to-end production ML system',
    ],
    companies: ['OpenAI', 'Google DeepMind', 'Microsoft AI', 'Nvidia', 'Uber AI'],
    avgSalary: '₹12 LPA (Fresher)',
  },
  {
    id: 'ba', category: 'business', icon: '📈', color: '#06B6D4',
    title: 'Business Analyst', salary: '5–15 LPA', growth: 'Medium',
    demand: '⭐⭐⭐', workMode: 'Hybrid',
    skills: ['SQL', 'Excel', 'Power BI', 'Requirements Gathering', 'Agile', 'Stakeholder Mgmt'],
    description: 'Analyze business processes, translate requirements into technical specs, and drive data-informed decisions.',
    roadmap: [
      'Learn Excel + SQL for data analysis',
      'Study business analysis fundamentals (BABOK)',
      'Learn Power BI / Tableau for visualization',
      'Practice use-case diagrams and requirements docs',
      'Get CBAP or ECBA certification',
    ],
    companies: ['Accenture', 'Capgemini', 'Cognizant', 'Tech Mahindra', 'Infosys BPO'],
    avgSalary: '₹6 LPA (Fresher)',
  },
];

let activeFilter = 'all';
let favorites = JSON.parse(localStorage.getItem('pcn_favorites') || '[]');
let viewCounts = JSON.parse(localStorage.getItem('pcn_careerViews') || '{}');

function renderCareers() {
  const search = document.getElementById('careerSearch').value.toLowerCase();
  const grid = document.getElementById('careerGrid');
  const noRes = document.getElementById('noResults');

  const filtered = CAREERS.filter(c => {
    const matchFilter = activeFilter === 'all' || c.category === activeFilter;
    const matchSearch = !search || c.title.toLowerCase().includes(search) ||
      c.skills.some(s => s.toLowerCase().includes(search)) ||
      c.category.toLowerCase().includes(search);
    return matchFilter && matchSearch;
  });

  if (filtered.length === 0) { grid.innerHTML = ''; noRes.style.display = 'block'; return; }
  noRes.style.display = 'none';

  grid.innerHTML = filtered.map(c => {
    const isFav = favorites.includes(c.id);
    return `
    <div class="career-card" data-id="${c.id}" data-category="${c.category}" data-aos onclick="openCareerDetail('${c.id}')">
      <div class="career-card-header">
        <div class="career-card-icon" style="background:${c.color}22">${c.icon}</div>
        <div>
          <h3>${c.title}</h3>
          <span class="tag tag-primary">${c.category.charAt(0).toUpperCase() + c.category.slice(1)}</span>
        </div>
      </div>
      <div class="salary-badge">💰 ${c.salary}</div>
      <p style="font-size:.875rem; color:var(--text-secondary); margin-bottom:.85rem; line-height:1.6;">${c.description}</p>
      <div class="skill-chips">
        ${c.skills.slice(0, 4).map(s => `<span class="skill-chip">${s}</span>`).join('')}
        ${c.skills.length > 4 ? `<span class="skill-chip">+${c.skills.length-4} more</span>` : ''}
      </div>
      <div class="career-card-footer">
        <button class="fav-btn ${isFav ? 'active' : ''}" onclick="event.stopPropagation();toggleFav('${c.id}',this)" title="Add to favorites">
          ${isFav ? '❤️' : '🤍'}
        </button>
        <span style="font-size:.78rem;color:var(--text-muted);"></span>
        <button class="view-btn">View Details →</button>
      </div>
    </div>`;
  }).join('');

  // Re-init AOS
  document.querySelectorAll('[data-aos]').forEach(el => {
    const obs = new IntersectionObserver(en => {
      if (en[0].isIntersecting) { el.classList.add('aos-animate'); obs.disconnect(); }
    }, { threshold: 0.1 });
    obs.observe(el);
  });
}

function filterCareers() { renderCareers(); }

function setFilter(filter, btn) {
  activeFilter = filter;
  document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  renderCareers();
}

function toggleFav(id, btn) {
  if (favorites.includes(id)) {
    favorites = favorites.filter(f => f !== id);
    btn.textContent = '🤍'; btn.classList.remove('active');
    showToast('Removed from favorites', 'info');
  } else {
    favorites.push(id);
    btn.textContent = '❤️'; btn.classList.add('active');
    showToast('Added to favorites! ❤️', 'success');
    if (favorites.length >= 3) awardBadge('explorer');
  }
  localStorage.setItem('pcn_favorites', JSON.stringify(favorites));
}

function openCareerDetail(id) {
  const c = CAREERS.find(x => x.id === id);
  if (!c) return;

  // Track views
  viewCounts[id] = (viewCounts[id] || 0) + 1;
  localStorage.setItem('pcn_careerViews', JSON.stringify(viewCounts));
  const totalViewed = Object.keys(viewCounts).length;
  if (totalViewed >= 3) { awardBadge('explorer'); setProgress('storiesRead', totalViewed); }

  document.getElementById('modal-title').textContent = `${c.icon} ${c.title}`;
  document.getElementById('modal-category').textContent = c.category;
  document.getElementById('modal-body').innerHTML = `
    <div class="modal-salary-strip">
      <div class="modal-stat">
        <div class="modal-stat-value">${c.salary}</div>
        <div class="modal-stat-label">Salary Range</div>
      </div>
      <div class="modal-stat">
        <div class="modal-stat-value">${c.growth}</div>
        <div class="modal-stat-label">Growth</div>
      </div>
      <div class="modal-stat">
        <div class="modal-stat-value">${c.workMode}</div>
        <div class="modal-stat-label">Work Mode</div>
      </div>
      <div class="modal-stat">
        <div class="modal-stat-value">${c.demand}</div>
        <div class="modal-stat-label">Demand</div>
      </div>
    </div>
    <div class="modal-section">
      <h4>📌 About This Role</h4>
      <p style="color:var(--text-secondary);font-size:.9rem;line-height:1.7;">${c.description}</p>
    </div>
    <div class="modal-section">
      <h4>🛠️ Required Skills</h4>
      <div class="skill-chips">${c.skills.map(s => `<span class="skill-chip" style="background:var(--primary-light);color:var(--primary)">${s}</span>`).join('')}</div>
    </div>
    <div class="modal-section">
      <h4>🗺️ Learning Roadmap</h4>
      <div class="roadmap-steps">
        ${c.roadmap.map((step, i) => `
          <div class="roadmap-step">
            <div class="step-circle">${i+1}</div>
            <span>${step}</span>
          </div>`).join('')}
      </div>
    </div>
    <div class="modal-section">
      <h4>🏢 Top Hiring Companies</h4>
      <div class="skill-chips">${c.companies.map(co => `<span class="skill-chip">${co}</span>`).join('')}</div>
    </div>
    <div style="margin-top:1rem;">
      <a href="3.skills.html" class="btn btn-primary" style="width:100%;justify-content:center;">Start ${c.title} Roadmap 🚀</a>
    </div>
  `;
  openModal('careerModal');
}

document.addEventListener('DOMContentLoaded', renderCareers);
