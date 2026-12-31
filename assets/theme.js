const root = document.documentElement;
const key = 'theme-storage';

try {
  if (localStorage.getItem(key) === 'dark') root.classList.add('dark');
} catch {
  // Storage may be disabled; the toggle still works for this page.
}

document.addEventListener('DOMContentLoaded', () => {
  const button = document.getElementById('theme');
  button.hidden = false;
  button.setAttribute('aria-pressed', root.classList.contains('dark'));
  button.addEventListener('click', () => {
    const dark = root.classList.toggle('dark');
    button.setAttribute('aria-pressed', dark);
    try {
      localStorage.setItem(key, dark ? 'dark' : 'light');
    } catch {
      // Keep the in-memory selection if persistence is unavailable.
    }
  });
});
