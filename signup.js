// =============================================
// SIGNUP — works with local accounts + optional Supabase
// =============================================

const SUPABASE_URL = 'YOUR_SUPABASE_URL_HERE';
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY_HERE';

function loadSupabase() {
  return new Promise((resolve) => {
    if (window.supabaseClient) { resolve(window.supabaseClient); return; }
    const hasValidConfig = typeof SUPABASE_URL === 'string' && typeof SUPABASE_ANON_KEY === 'string' && SUPABASE_URL && SUPABASE_ANON_KEY && !SUPABASE_URL.includes('YOUR_SUPABASE_URL_HERE') && !SUPABASE_ANON_KEY.includes('YOUR_SUPABASE_ANON_KEY_HERE');
    if (!hasValidConfig) { resolve(null); return; }
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';
    script.onload = () => {
      try { window.supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY); resolve(window.supabaseClient); } catch(e) { resolve(null); }
    };
    script.onerror = () => resolve(null);
    document.head.appendChild(script);
    setTimeout(() => { if (!window.supabaseClient) resolve(null); }, 10000);
  });
}

function showToast(message, type = 'success') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    container.style.cssText = 'position:fixed;top:20px;right:20px;z-index:2000;display:flex;flex-direction:column;gap:8px;';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.style.cssText = `background:#fff;border-radius:6px;box-shadow:0 4px 12px rgba(0,0,0,0.1);padding:12px 18px;font-size:13px;font-weight:500;min-width:260px;border-left:4px solid ${type === 'error' ? '#d32f2f' : '#167a2f'};`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}

document.getElementById('signupForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('fullName').value.trim();
  const username = document.getElementById('username').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const block = document.getElementById('block').value.trim();
  const btn = document.getElementById('signupBtn');

  if (!name || !username || !email || !password || !block) {
    showToast('Please fill in all fields.', 'error'); return;
  }
  if (password.length < 6) {
    showToast('Password must be at least 6 characters.', 'error'); return;
  }

  btn.disabled = true;
  btn.textContent = 'Creating account...';

  const sb = await loadSupabase();
  if (sb) {
    const { data: existing } = await sb.from('users').select('user_id').or(`username.eq.${username},email.eq.${email}`).limit(1);
    if (existing && existing.length > 0) {
      showToast('Username or email already taken.', 'error');
      btn.disabled = false; btn.textContent = 'Sign Up'; return;
    }
    const { error } = await sb.from('users').insert([{ name, username, email, password, role: 'student', block, skill_level: 1 }]);
    if (error) {
      showToast('Failed: ' + error.message, 'error');
      btn.disabled = false; btn.textContent = 'Sign Up'; return;
    }
  }

  showToast('Account created! Redirecting to login...');
  setTimeout(() => { window.location.href = '../login.html'; }, 1200);
});
