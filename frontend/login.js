/* ═══════════════════════════════════════
   LOGIN.JS — Register/Login Logic
   Connected to backend API
   ═══════════════════════════════════════ */

function switchTab(tab) {
  document.getElementById('form-login').style.display    = tab === 'login'    ? 'block' : 'none';
  document.getElementById('form-register').style.display = tab === 'register' ? 'block' : 'none';
  document.getElementById('tab-login').classList.toggle('active',    tab === 'login');
  document.getElementById('tab-register').classList.toggle('active', tab === 'register');
  clearErrors();
}

function togglePwd(id, btn) {
  const inp = document.getElementById(id);
  if (inp.type === 'password') { inp.type = 'text'; btn.textContent = '🙈'; }
  else { inp.type = 'password'; btn.textContent = '👁'; }
}

// Password strength meter
document.getElementById('reg-password')?.addEventListener('input', function() {
  const val = this.value;
  let strength = 0;
  if (val.length >= 6) strength++;
  if (/[A-Z]/.test(val)) strength++;
  if (/[0-9]/.test(val)) strength++;
  if (/[^A-Za-z0-9]/.test(val)) strength++;
  const colors = ['var(--danger)', 'var(--warning)', 'var(--info)', 'var(--accent)'];
  const segs = document.querySelectorAll('.pwd-segment');
  segs.forEach((seg, i) => { seg.style.background = i < strength ? colors[strength - 1] : 'var(--border)'; });
});

document.addEventListener('DOMContentLoaded', () => {
  const wrap = document.getElementById('pwdStrength');
  if (wrap) { for (let i = 0; i < 4; i++) { const s = document.createElement('div'); s.className = 'pwd-segment'; wrap.appendChild(s); } }
});

function showError(id, msg) { const e = document.getElementById(id); if (e) { e.textContent = msg; e.style.display = 'block'; } }
function clearErrors() { ['login-error','reg-error'].forEach(id => { const e = document.getElementById(id); if (e) { e.textContent = ''; e.style.display = 'none'; } }); }

function setButtonLoading(btnId, loading, text) {
  const btn = document.getElementById(btnId);
  if (!btn) return;
  btn.disabled = loading;
  btn.textContent = loading ? '⏳ Please wait...' : text;
}

// ─── REGISTER (connected to backend API) ─────
async function handleRegister() {
  clearErrors();
  const name     = document.getElementById('reg-name')?.value?.trim();
  const email    = document.getElementById('reg-email')?.value?.trim().toLowerCase();
  const college  = document.getElementById('reg-college')?.value?.trim();
  const role     = document.getElementById('reg-role')?.value;
  const password = document.getElementById('reg-password')?.value;

  // Client-side validation
  if (!name)                         { showError('reg-error', '⚠️ Please enter your full name.'); return; }
  if (!email || !email.includes('@')) { showError('reg-error', '⚠️ Please enter a valid email.'); return; }
  if (!password || password.length < 6) { showError('reg-error', '⚠️ Password must be at least 6 characters.'); return; }

  setButtonLoading('reg-btn', true, '🚀 Create Account');

  const result = await apiCall('/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password, role: 'student' })
  });

  setButtonLoading('reg-btn', false, '🚀 Create Account');

  if (!result.ok) {
    showError('reg-error', '⚠️ ' + (result.data.message || 'Registration failed. Try again.'));
    return;
  }

  // Store token and user info
  const { token, _id, role: userRole } = result.data;
  localStorage.setItem('pcn_token', token);
  setUser({ _id, name, email, role: userRole, college: college || '', targetRole: role, createdAt: new Date().toISOString() });

  showToast(`Welcome, ${name}! 🎉 Account created!`, 'success');
  setTimeout(() => { window.location.href = 'dashboard.html'; }, 800);
}

// ─── LOGIN (connected to backend API) ─────────
async function handleLogin() {
  clearErrors();
  const email    = document.getElementById('login-email')?.value?.trim().toLowerCase();
  const password = document.getElementById('login-password')?.value;

  if (!email)    { showError('login-error', '⚠️ Please enter your email.'); return; }
  if (!password) { showError('login-error', '⚠️ Please enter your password.'); return; }

  setButtonLoading('login-btn', true, '🔐 Login');

  const result = await apiCall('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });

  setButtonLoading('login-btn', false, '🔐 Login');

  if (!result.ok) {
    showError('login-error', '❌ ' + (result.data.message || 'Invalid email or password.'));
    return;
  }

  const { token, _id, name, role } = result.data;
  localStorage.setItem('pcn_token', token);

  const remember = document.getElementById('rememberMe')?.checked;
  if (remember) localStorage.setItem('pcn_remember', '1');

  setUser({ _id, name, email, role, createdAt: new Date().toISOString() });

  showToast(`Welcome back, ${name.split(' ')[0]}! 👋`, 'success');
  setTimeout(() => { window.location.href = 'dashboard.html'; }, 700);
}

// Enter key support
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter') return;
  const regForm = document.getElementById('form-register');
  if (regForm && regForm.style.display !== 'none') handleRegister();
  else handleLogin();
});
