/**
 * Settings & Theme State Preference Manager
 * Stores user preferences without overriding original UI/UX styling.
 */

export function getStoredTheme() {
  return localStorage.getItem('prepai_theme') || 'light';
}

export function applyTheme(themeName) {
  localStorage.setItem('prepai_theme', themeName);
}

export function toggleDarkTheme() {
  const current = getStoredTheme();
  const next = current === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  return next;
}
