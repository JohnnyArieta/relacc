const STORAGE_KEYS = {
  USER: 'relacc_user',
  SESSION_START: 'relacc_session',
  EXERCISE_STATE: 'relacc_exercise',
};

function setUser(user) {
  localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
}

function getUser() {
  const data = localStorage.getItem(STORAGE_KEYS.USER);
  return data ? JSON.parse(data) : null;
}

function clearUser() {
  localStorage.removeItem(STORAGE_KEYS.USER);
  localStorage.removeItem(STORAGE_KEYS.SESSION_START);
  localStorage.removeItem(STORAGE_KEYS.EXERCISE_STATE);
}

function isLoggedIn() {
  return !!getUser();
}

function getLoginPath() {
  const path = window.location.pathname;
  if (path.includes('pages/student/') || path.includes('pages\\student\\')) return '../../login.html';
  if (path.includes('pages/teacher/') || path.includes('pages\\teacher\\')) return '../../login.html';
  if (path.includes('pages/admin/') || path.includes('pages\\admin\\')) return '../../login.html';
  if (path.includes('pages/')) return '../login.html';
  return 'login.html';
}

function requireAuth() {
  if (!isLoggedIn()) {
    window.location.href = getLoginPath();
    return false;
  }
  return true;
}

function requireRole(...roles) {
  if (!requireAuth()) return false;
  const user = getUser();
  if (!roles.includes(user.role)) {
    window.location.href = getLoginPath();
    return false;
  }
  return true;
}

function logout() {
  clearUser();
  window.location.href = getLoginPath();
}

export { setUser, getUser, clearUser, isLoggedIn, requireAuth, requireRole, logout, STORAGE_KEYS };
