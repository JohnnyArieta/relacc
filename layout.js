function getUser() {
  const data = localStorage.getItem('relacc_user');
  return data ? JSON.parse(data) : null;
}

function clearUser() {
  localStorage.removeItem('relacc_user');
  localStorage.removeItem('relacc_session');
  localStorage.removeItem('relacc_exercise');
}

function doLogout() {
  clearUser();
  window.location.href = getLoginPath();
}

function getLoginPath() {
  const p = window.location.pathname;
  if (p.includes('/pages/')) return '../../login.html';
  return 'login.html';
}

function buildSidebar(role) {
  const navItems = {
    student: [
      { icon: `<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>`, label: 'Dashboard', href: 'dashboard.html' },
      { icon: `<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>`, label: 'Practice', href: 'topics.html' },
      { icon: `<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>`, label: 'Progress', href: 'progress.html' },
      { icon: `<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>`, label: 'History', href: 'history.html' },
    ],
    teacher: [
      { icon: `<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>`, label: 'Dashboard', href: 'dashboard.html' },
      { icon: `<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>`, label: 'Configure', href: 'config.html' },
      { icon: `<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>`, label: 'Reports', href: 'reports.html' },
    ],
    admin: [
      { icon: `<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>`, label: 'Dashboard', href: 'dashboard.html' },
      { icon: `<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>`, label: 'Users', href: 'users.html' },
      { icon: `<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>`, label: 'Questions', href: 'questions.html' },
      { icon: `<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>`, label: 'Topics', href: 'topics.html' },
    ],
  };

  const items = navItems[role] || [];
  const itemsHtml = items.map(item => `
    <a href="${item.href}" class="sidebar-link">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${item.icon}</svg>
      <span>${item.label}</span>
    </a>
  `).join('');

  return `
    <aside class="sidebar">
      <div class="sidebar-brand">
        <span class="brand-logo">R++</span>
        <span class="brand-text">ReLACC++</span>
      </div>
      <nav class="sidebar-nav">${itemsHtml}</nav>
    </aside>
  `;
}

function buildTopbar(title) {
  const user = getUser();
  if (!user) return '';

  return `
    <header class="topbar">
      <div class="topbar-left">
        <span class="topbar-brand">ReLACC++</span>
        <span class="topbar-sep">/</span>
        <h2 class="page-title">${title}</h2>
      </div>
      <div class="topbar-user">
        <span class="topbar-role">${user.role}</span>
        <button class="topbar-logout" id="topbarLogout" type="button" aria-label="Log out">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
            <polyline points="16 17 21 12 16 7"/>
            <line x1="21" y1="12" x2="9" y2="12"/>
          </svg>
          <span>Log Out</span>
        </button>
      </div>
    </header>
  `;
}

function setActiveNav() {
  const current = window.location.pathname.replace(/\\/g, '/');
  document.querySelectorAll('.sidebar-link').forEach(link => {
    link.classList.remove('active');
    const href = link.getAttribute('href');
    if (current.includes(href) && href.length > 1) {
      link.classList.add('active');
    }
  });

  const handleLogout = () => doLogout();

  const sidebarLogout = document.getElementById('sidebarLogout');
  if (sidebarLogout) {
    sidebarLogout.replaceWith(sidebarLogout.cloneNode(true));
    document.getElementById('sidebarLogout').addEventListener('click', handleLogout);
  }

  const topbarLogout = document.getElementById('topbarLogout');
  if (topbarLogout) {
    topbarLogout.replaceWith(topbarLogout.cloneNode(true));
    document.getElementById('topbarLogout').addEventListener('click', handleLogout);
  }
}

export { buildSidebar, buildTopbar, setActiveNav, getUser, clearUser, getLoginPath, doLogout };
