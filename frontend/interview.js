/* ═══════════════════════════════════════
   INTERVIEW.JS — Question Bank + Quiz
   ═══════════════════════════════════════ */

const QUESTIONS = [
  // DSA
  { id:1, cat:'dsa', q:'What is the time complexity of Binary Search?', a:'O(log n) — Binary search halves the search space on each step. Works on sorted arrays.', opts:['O(n)','O(log n)','O(n log n)','O(1)'], ans:1 },
  { id:2, cat:'dsa', q:'What data structure is used for BFS traversal of a graph?', a:'Queue (FIFO). We process nodes level by level, adding neighbors to the back of the queue.', opts:['Stack','Queue','Heap','Array'], ans:1 },
  { id:3, cat:'dsa', q:'What is the worst-case time complexity of QuickSort?', a:'O(n²) — occurs when the pivot always picks the smallest/largest element (e.g., already sorted array with last-element pivot).', opts:['O(n)','O(n log n)','O(n²)','O(log n)'], ans:2 },
  { id:4, cat:'dsa', q:'Explain the difference between a stack and a queue.', a:'Stack is LIFO (Last In First Out) — think of a pile of plates. Queue is FIFO (First In First Out) — like a line at a counter. Stack uses push/pop; Queue uses enqueue/dequeue.', opts:['Stack=LIFO Queue=FIFO','Stack=FIFO Queue=LIFO','Both LIFO','Both FIFO'], ans:0 },
  { id:5, cat:'dsa', q:'What is Dynamic Programming?', a:'DP is an optimization technique that solves complex problems by breaking them into overlapping subproblems, solving each once, and storing results (memoization/tabulation) to avoid re-computation.', opts:['A sorting algorithm','A problem-solving technique using subproblems','A graph traversal method','A data structure'], ans:1 },
  { id:6, cat:'dsa', q:'What is the height of a balanced binary search tree with n nodes?', a:'O(log n) — In a balanced BST, the height is logarithmic because each level doubles the number of nodes.', opts:['O(n)','O(n²)','O(log n)','O(1)'], ans:2 },
  { id:7, cat:'dsa', q:'What is a Hash Table and how does it handle collisions?', a:'A hash table stores key-value pairs using a hash function to compute index. Collisions are handled via chaining (linked list at each bucket) or open addressing (probing for next empty slot).', opts:['A sorted array','A tree structure','Key-value store with hash function','A graph'], ans:2 },
  { id:8, cat:'dsa', q:'Explain Dijkstra\'s algorithm.', a:"Dijkstra's finds shortest path from source to all nodes in weighted graph (non-negative weights) using a min-heap priority queue, greedy approach. Time complexity: O((V+E) log V).", opts:["Sorting algorithm","BFS variant","Shortest path algorithm for weighted graph","DFS variant"], ans:2 },

  // OS
  { id:9, cat:'os', q:'What is a deadlock? Name the 4 necessary conditions.', a:'Deadlock: processes stuck waiting for each other. Conditions: 1) Mutual Exclusion, 2) Hold & Wait, 3) No Preemption, 4) Circular Wait. All 4 must hold simultaneously.', opts:['Race condition','Deadlock — 4 conditions: ME,HW,NP,CW','Memory leak','Context switch'], ans:1 },
  { id:10, cat:'os', q:'What is the difference between process and thread?', a:'Process is an independent program with its own memory space. Thread is a lightweight unit within a process that shares memory. Threads are faster to create/switch; processes provide better isolation.', opts:['No difference','Process=heavy Thread=lightweight share memory','Thread=heavy Process=lightweight','Both independent'], ans:1 },
  { id:11, cat:'os', q:'Explain paging in memory management.', a:'Paging divides virtual memory into fixed-size pages and physical memory into frames. OS maintains a page table mapping pages to frames. Eliminates external fragmentation; may cause internal fragmentation.', opts:['Disk storage technique','Virtual-to-physical memory mapping via page table','Caching mechanism','Process scheduling'], ans:1 },
  { id:12, cat:'os', q:'What is a race condition?', a:'A race condition occurs when multiple threads access shared data simultaneously and the outcome depends on the order of execution. Prevented using mutexes, semaphores, or synchronized blocks.', opts:['A deadlock variant','Two threads racing in CPU','Concurrent access causing unpredictable results','Memory leak'], ans:2 },
  { id:13, cat:'os', q:'What is the difference between preemptive and non-preemptive scheduling?', a:'Preemptive: OS can interrupt a running process to give CPU to another (e.g., Round Robin). Non-preemptive: process keeps CPU until it finishes or blocks (e.g., FCFS). Preemptive is better for responsiveness.', opts:['No difference','Preemptive=OS can interrupt; Non-preemptive=runs to completion','Preemptive=slower','Non-preemptive=faster'], ans:1 },

  // DBMS
  { id:14, cat:'dbms', q:'What are ACID properties in databases?', a:'ACID: Atomicity (all or nothing), Consistency (data valid before/after), Isolation (transactions independent), Durability (committed data persists). Ensures reliable transactions.', opts:['Access Control ID','Atomicity Consistency Isolation Durability','Algorithm for indexing','A join type'], ans:1 },
  { id:15, cat:'dbms', q:'Explain the difference between WHERE and HAVING in SQL.', a:'WHERE filters rows before aggregation (works on individual rows). HAVING filters after GROUP BY (works on aggregated results). Example: WHERE salary > 50000 vs HAVING COUNT(*) > 5.', opts:['Same thing','WHERE=before grouping HAVING=after grouping','HAVING=before WHERE=after','Only WHERE works with aggregates'], ans:1 },
  { id:16, cat:'dbms', q:'What is normalization? Name the normal forms.', a:'Normalization organizes tables to reduce redundancy. 1NF: atomic values; 2NF: no partial dependency; 3NF: no transitive dependency; BCNF: every determinant is a candidate key.', opts:['Database backup','Reducing redundancy via 1NF 2NF 3NF BCNF','Query optimization','Indexing technique'], ans:1 },
  { id:17, cat:'dbms', q:'What is an index in a database?', a:'An index is a data structure (often B-Tree) that improves query speed by allowing fast lookups without full table scans. Trade-off: faster reads but slower writes and more storage.', opts:['Primary key','Row number','Data structure for fast lookups','Foreign key'], ans:2 },
  { id:18, cat:'dbms', q:'Explain JOIN types: INNER, LEFT, RIGHT, FULL.', a:'INNER JOIN: only matching rows. LEFT JOIN: all left + matching right (NULLs for no match). RIGHT JOIN: all right + matching left. FULL OUTER JOIN: all rows from both tables.', opts:['All same','INNER=matching LEFT=all left RIGHT=all right FULL=both','Only INNER exists','Joins are for MongoDB'], ans:1 },

  // CN
  { id:19, cat:'cn', q:'What is the OSI model? Name its 7 layers.', a:'OSI layers (bottom to top): Physical, Data Link, Network, Transport, Session, Presentation, Application. Mnemonic: "Please Do Not Throw Sausage Pizza Away". Each layer provides services to layer above.', opts:['5-layer model','7 layers: Physical to Application','4-layer TCP/IP model','3-layer model'], ans:1 },
  { id:20, cat:'cn', q:'What is the difference between TCP and UDP?', a:'TCP: connection-oriented, reliable, ordered, flow control — used for HTTP, email. UDP: connectionless, unreliable, fast, no overhead — used for streaming, DNS, gaming.', opts:['No difference','TCP=reliable ordered UDP=fast unreliable','UDP=reliable TCP=fast','Both connection-oriented'], ans:1 },
  { id:21, cat:'cn', q:'What happens when you type a URL in the browser?', a:'1) DNS lookup (URL→IP), 2) TCP handshake, 3) TLS handshake (HTTPS), 4) HTTP request sent, 5) Server processes and responds, 6) Browser parses HTML/CSS/JS and renders page.', opts:['Instant display','DNS→TCP→TLS→HTTP→Render','Only HTTP request','IP lookup only'], ans:1 },
  { id:22, cat:'cn', q:'What is a subnet mask and why is it used?', a:'Subnet mask determines which part of an IP address is the network portion and which is the host. E.g., 255.255.255.0 = /24 = 256 hosts. Used to divide networks into smaller subnets.', opts:['A firewall rule','Divides IP into network/host portions','MAC address filter','DNS resolver'], ans:1 },

  // HR
  { id:23, cat:'hr', q:'Tell me about yourself.', a:'Structure: 1) Current background (degree/field), 2) Key achievements/skills, 3) Why you\'re excited about this role + company. Keep it 60-90 seconds, professional and confident.', opts:['Personal life story','Academic+skills+fit for role','Hobbies only','Work experience only'], ans:1 },
  { id:24, cat:'hr', q:'What are your greatest strengths?', a:'Tip: Choose 2-3 strengths relevant to the job, back each with a specific example. E.g., "Problem-solving — I debug complex issues systematically. In my last project, I reduced API latency by 40%."', opts:['List random traits','Relevant strengths with examples','Only say hardworking','Weaknesses'], ans:1 },
  { id:25, cat:'hr', q:'Where do you see yourself in 5 years?', a:'Align with the company\'s growth. E.g., "I see myself having grown into a senior technical role, having built expertise in [relevant area], contributing to strategic projects and potentially mentoring juniors."', opts:['Unrelated goal','Aligned growth with company & role','CEO in 5 years','No plan'], ans:1 },
  { id:26, cat:'hr', q:'Why do you want to join our company?', a:'Research the company before! Cover: 1) Specific product/mission you admire, 2) Culture/values alignment, 3) How this role fits your career goals. Avoid generic answers.', opts:['High salary','Generic answer','Specific research-based: product+culture+growth','Location'], ans:2 },
  { id:27, cat:'hr', q:'Describe a challenge you faced and how you overcame it.', a:'Use STAR method: Situation (context), Task (your role), Action (what you did specifically), Result (measurable outcome). Choose a professional challenge that shows problem-solving and resilience.', opts:['Personal challenge','Random story','STAR method: Situation Task Action Result','Blame others'], ans:2 },
  { id:28, cat:'hr', q:'What is your biggest weakness?', a:'Choose a real but minor weakness you\'ve been actively improving. E.g., "I used to struggle with public speaking, so I joined a college tech club to present regularly — and I\'ve seen great improvement." Avoid clichés like "perfectionist".', opts:['No weaknesses','Real weakness + improvement steps','Fake weakness','Sensitive information'], ans:1 },
  { id:29, cat:'hr', q:'Do you have any questions for us?', a:'Always ask! Good questions: "What does a typical day look like?" / "What growth opportunities exist?" / "What challenges is the team currently facing?" Shows genuine interest and preparation.', opts:['Say no','Ask about salary only','Ask generic questions','Thoughtful questions about role/team/growth'], ans:3 },
  { id:30, cat:'hr', q:'How do you handle tight deadlines and pressure?', a:'Answer: Mention prioritization (break task into smaller goals), communication (flag risks early), calm approach. Give example: "During final exams + project deadline, I made a daily schedule and delivered both on time."', opts:['Panic','Avoid deadlines','Prioritize+communicate+example of handling pressure','Ask for extension'], ans:2 },
];

let qFilter = 'all';

// ── Question Bank ─────────────────────────
function renderQuestions() {
  const search = document.getElementById('qSearch')?.value.toLowerCase() || '';
  const list = document.getElementById('questionsList');
  if (!list) return;
  const filtered = QUESTIONS.filter(q => {
    const matchCat = qFilter === 'all' || q.cat === qFilter;
    const matchSearch = !search || q.q.toLowerCase().includes(search) || q.a.toLowerCase().includes(search);
    return matchCat && matchSearch;
  });
  list.innerHTML = filtered.map((q, i) => `
    <div class="question-item" id="qi-${q.id}">
      <div class="question-header" onclick="toggleQ(${q.id})">
        <div class="question-num">${i+1}</div>
        <div class="question-text">${q.q}</div>
        <div class="question-meta">
          <span class="tag tag-${q.cat === 'hr' ? 'accent' : 'primary'}" style="font-size:.68rem;">${q.cat.toUpperCase()}</span>
          <span class="expand-icon">▼</span>
        </div>
      </div>
      <div class="question-answer">💡 <b>Answer:</b> ${q.a}</div>
    </div>`).join('');
}

function toggleQ(id) {
  const el = document.getElementById(`qi-${id}`);
  if (el) el.classList.toggle('open');
}

function setQFilter(filter, btn) {
  qFilter = filter;
  document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  renderQuestions();
}
function filterQuestions() { renderQuestions(); }

// ── Random Question ───────────────────────
let lastRandom = null;
function generateRandom() {
  const cat = document.getElementById('randomCategory')?.value || 'all';
  const pool = cat === 'all' ? QUESTIONS : QUESTIONS.filter(q => q.cat === cat);
  let q;
  do { q = pool[Math.floor(Math.random() * pool.length)]; } while (q === lastRandom && pool.length > 1);
  lastRandom = q;
  document.getElementById('rq-category').textContent = q.cat.toUpperCase();
  document.getElementById('rq-text').textContent = q.q;
  document.getElementById('rq-answer').style.display = 'none';
  document.getElementById('rq-answer').textContent = q.a;
  const revBtn = document.getElementById('revealBtn');
  if (revBtn) { revBtn.style.display = 'inline-flex'; revBtn.onclick = revealAnswer; }
}
function revealAnswer() {
  document.getElementById('rq-answer').style.display = 'block';
  document.getElementById('revealBtn').style.display = 'none';
}

// ── Quiz Mode ─────────────────────────────
let quizQs = [], quizIdx = 0, quizScore = 0;
let timerInterval = null;

function startQuiz() {
  const cat = document.getElementById('quizCategorySelect')?.value || 'all';
  const pool = cat === 'all' ? QUESTIONS : QUESTIONS.filter(q => q.cat === cat);
  quizQs = pool.sort(() => Math.random() - .5).slice(0, Math.min(10, pool.length));
  quizIdx = 0; quizScore = 0;
  document.getElementById('quiz-start').style.display = 'none';
  document.getElementById('quiz-result').style.display = 'none';
  document.getElementById('quiz-question').style.display = 'block';
  renderQuizQ();
}

function renderQuizQ() {
  const q = quizQs[quizIdx];
  if (!q) { endQuiz(); return; }
  document.getElementById('quizQNum').textContent = `Q ${quizIdx+1} / ${quizQs.length}`;
  document.getElementById('quizScoreLive').textContent = `Score: ${quizScore}`;
  document.getElementById('quizCatBadge').textContent = q.cat.toUpperCase();
  document.getElementById('quizQText').textContent = q.q;
  document.getElementById('quizFeedback').style.display = 'none';
  document.getElementById('quizNextBtn').style.display = 'none';
  document.getElementById('quizOptions').innerHTML = q.opts.map((opt, i) =>
    `<button class="quiz-opt-btn" onclick="selectOpt(${i})">${String.fromCharCode(65+i)}. ${opt}</button>`
  ).join('');
  startTimer();
}

function selectOpt(idx) {
  clearInterval(timerInterval);
  const q = quizQs[quizIdx];
  const btns = document.querySelectorAll('.quiz-opt-btn');
  btns.forEach(b => b.disabled = true);
  const feedback = document.getElementById('quizFeedback');
  if (idx === q.ans) {
    btns[idx].classList.add('correct'); quizScore++;
    feedback.textContent = `✅ Correct! ${q.a}`;
  } else {
    btns[idx].classList.add('wrong'); btns[q.ans].classList.add('correct');
    feedback.textContent = `❌ Wrong. Correct: ${q.opts[q.ans]}. ${q.a}`;
  }
  feedback.style.display = 'block';
  document.getElementById('quizNextBtn').style.display = 'inline-flex';
  document.getElementById('quizScoreLive').textContent = `Score: ${quizScore}`;
}

function nextQuizQ() { quizIdx++; renderQuizQ(); }

function startTimer(secs = 20) {
  let rem = secs;
  const textEl = document.getElementById('timerText');
  const circle = document.getElementById('timerCircle');
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    rem--;
    if (textEl) textEl.textContent = rem;
    const pct = (rem / secs) * 100;
    const offset = 100 - pct;
    if (circle) { circle.style.strokeDasharray = `${pct} 100`; circle.style.stroke = rem <= 5 ? 'var(--danger)' : rem <= 10 ? 'var(--warning)' : 'var(--primary)'; }
    if (rem <= 0) {
      clearInterval(timerInterval);
      const btns = document.querySelectorAll('.quiz-opt-btn');
      btns.forEach(b => b.disabled = true);
      const q = quizQs[quizIdx];
      btns[q.ans]?.classList.add('correct');
      const fb = document.getElementById('quizFeedback');
      if (fb) { fb.textContent = `⏰ Time's up! Answer: ${q.opts[q.ans]}. ${q.a}`; fb.style.display = 'block'; }
      document.getElementById('quizNextBtn').style.display = 'inline-flex';
    }
  }, 1000);
}

function endQuiz() {
  clearInterval(timerInterval);
  document.getElementById('quiz-question').style.display = 'none';
  document.getElementById('quiz-result').style.display = 'block';
  const total = quizQs.length;
  const pct = Math.round((quizScore / total) * 100);
  document.getElementById('resultScore').textContent = quizScore;
  // Gauge animation
  const circ = 377;
  const offset = circ - (pct / 100) * circ;
  const gauge = document.getElementById('resultGauge');
  if (gauge) setTimeout(() => { gauge.style.strokeDashoffset = offset; }, 100);
  // Message
  let msg = '', sub = '';
  if (pct >= 80)      { msg = '🎉 Excellent!'; sub = 'You are interview-ready! Keep practising to maintain this.'; }
  else if (pct >= 60) { msg = '👍 Good Job!'; sub = 'Solid performance. Brush up on the topics you missed.'; }
  else if (pct >= 40) { msg = '📚 Keep Going!'; sub = 'Review the answer explanations and try again.'; }
  else                { msg = '💪 Don\'t Give Up!'; sub = 'Study each topic\'s fundamentals and re-take the quiz.'; }
  document.getElementById('resultMsg').textContent = msg;
  document.getElementById('resultSubMsg').textContent = sub;
  // Award badge + save progress
  if (pct >= 80) awardBadge('quizAce');
  setProgress('quizScore', pct);
}

// ── Streak ───────────────────────────────
function updateStreakDisplay() {
  const streak = updateStreak();
  const el = document.getElementById('streakBadge');
  if (el) el.textContent = `🔥 ${streak} Day${streak !== 1 ? 's' : ''} Streak!`;
}

// ── Init ─────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderQuestions();
  generateRandom();
  updateStreakDisplay();
  initTabs('#interviewTabs');
});
