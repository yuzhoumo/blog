const root = document.documentElement;
const key = 'theme-storage';

try {
  if (localStorage.getItem(key) === 'dark') root.classList.add('dark');
} catch {
  // Storage may be disabled; the toggle still works for this page.
}

document.addEventListener('DOMContentLoaded', () => {
  for (const tip of document.querySelectorAll('.tooltip')) {
    const observer = new ResizeObserver(() => {
      if (!tip.offsetWidth) return;
      const link = tip.parentElement.getBoundingClientRect();
      const center = link.left + link.width / 2;
      const edge = tip.offsetWidth / 2 + 8;
      const target = Math.max(edge, Math.min(center, root.clientWidth - edge));
      tip.style.setProperty('--shift', `${target - center}px`);
    });
    observer.observe(tip);
    observer.observe(root);
  }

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
