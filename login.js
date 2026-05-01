// =============================================
// LOCAL DEFAULT ACCOUNTS (works without Supabase)
// =============================================
const LOCAL_USERS = [
  { user_id: 1, username: 'admin1',    password: 'admin123',   email: 'admin@relacc.test',     role: 'admin',   name: 'System Admin',  block: null,        skill_level: 1 },
  { user_id: 2, username: 'teacher1',  password: 'teacher123', email: 'teacher@relacc.test',   role: 'teacher', name: 'Juan Teacher',  block: 'Faculty',   skill_level: 1 },
  { user_id: 3, username: 'student1',  password: 'student123', email: 'student1@relacc.test',  role: 'student', name: 'Maria Santos',  block: 'CCS-101',   skill_level: 1 },
  { user_id: 4, username: 'student2',  password: 'student123', email: 'student2@relacc.test',  role: 'student', name: 'Pedro Reyes',   block: 'CCS-101',   skill_level: 1 },
  { user_id: 5, username: 'student3',  password: 'student123', email: 'student3@relacc.test',  role: 'student', name: 'Ana Cruz',      block: 'CCS-102',   skill_level: 1 },
  { user_id: 6, username: 'student4',  password: 'student123', email: 'student4@relacc.test',  role: 'student', name: 'Jose Garcia',   block: 'CCS-102',   skill_level: 1 },
  { user_id: 7, username: 'student5',  password: 'student123', email: 'student5@relacc.test',  role: 'student', name: 'Liza Mendoza',  block: 'CCS-101',   skill_level: 1 },
];

// =============================================
// SUPABASE CONFIG (optional — login works locally first)
// =============================================
const SUPABASE_URL = 'YOUR_SUPABASE_URL_HERE';
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY_HERE';

function loadSupabase() {
  return new Promise((resolve) => {
    if (window.supabaseClient) {
      resolve(window.supabaseClient);
      return;
    }
    const hasValidConfig =
      typeof SUPABASE_URL === 'string' &&
      typeof SUPABASE_ANON_KEY === 'string' &&
      SUPABASE_URL &&
      SUPABASE_ANON_KEY &&
      !SUPABASE_URL.includes('YOUR_SUPABASE_URL_HERE') &&
      !SUPABASE_ANON_KEY.includes('YOUR_SUPABASE_ANON_KEY_HERE');

    if (!hasValidConfig) {
      resolve(null);
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';
    script.onload = () => {
      try {
        const client = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
        window.supabaseClient = client;
        resolve(client);
      } catch (err) {
        resolve(null);
      }
    };
    script.onerror = () => resolve(null);
    document.head.appendChild(script);
    setTimeout(() => {
      if (!window.supabaseClient) resolve(null);
    }, 10000);
  });
}

// =============================================
// AUTH HELPERS
// =============================================
function setUser(user) {
  localStorage.setItem('relacc_user', JSON.stringify(user));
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
  toast.style.cssText = `background:#fff;border-radius:6px;box-shadow:0 4px 12px rgba(0,0,0,0.1);padding:12px 18px;font-size:13px;font-weight:500;min-width:260px;border-left:4px solid ${type === 'error' ? '#d32f2f' : '#167a2f'};animation:slideIn 0.2s ease;`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}

function resetBtn(btn) {
  btn.disabled = false;
  btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 7V5.5A2.5 2.5 0 0 1 10.5 3H19A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H10.5A2.5 2.5 0 0 1 8 18.5V17"/><path d="M3 12H14"/><path d="M10 8L14 12L10 16"/></svg> Log In';
}

// Try local first, then Supabase
async function findUser(username, password, role) {
  // 1) Check local accounts
  const local = LOCAL_USERS.find(u =>
    (u.username === username || u.email === username) && u.role === role && u.password === password
  );
  if (local) return local;

  // 2) Try Supabase if configured
  const sb = await loadSupabase();
  if (sb) {
    let { data: user, error } = await sb
      .from('users')
      .select('*')
      .eq('username', username)
      .eq('role', role)
      .single();

    if (error || !user) {
      const result = await sb
        .from('users')
        .select('*')
        .eq('email', username)
        .eq('role', role)
        .single();
      user = result.data;
      error = result.error;
    }

    if (!error && user && user.password === password) {
      return user;
    }
  }

  return null;
}

// =============================================
// EVENT LISTENERS
// =============================================
document.getElementById('togglePassword').addEventListener('click', () => {
  const pwd = document.getElementById('password');
  pwd.type = pwd.type === 'password' ? 'text' : 'password';
});

document.getElementById('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const username = document.getElementById('user').value.trim();
  const password = document.getElementById('password').value;
  const role = document.querySelector('input[name="userRole"]:checked').value;
  const btn = document.getElementById('loginBtn');

  if (!username || !password) {
    showToast('Please enter username and password.', 'error');
    return;
  }

  btn.disabled = true;
  btn.innerHTML = '<div style="width:18px;height:18px;border:2px solid rgba(255,255,255,0.3);border-top-color:#fff;border-radius:50%;animation:spin 0.8s linear infinite;"></div> Logging in...';

  try {
    const user = await findUser(username, password, role);

    if (!user) {
      showToast('Invalid credentials or role.', 'error');
      resetBtn(btn);
      return;
    }

    setUser(user);
    showToast('Login successful!');

    setTimeout(() => {
      switch (user.role) {
        case 'student': window.location.href = 'pages/student/dashboard.html'; break;
        case 'teacher': window.location.href = 'pages/teacher/dashboard.html'; break;
        case 'admin':   window.location.href = 'pages/admin/dashboard.html'; break;
        default:        window.location.href = 'login.html';
      }
    }, 600);
  } catch (err) {
    showToast('Login error. Please try again.', 'error');
    resetBtn(btn);
  }
});
