// Theme toggle + persistence
(function () {
  const root = document.documentElement;
  const toggle = document.getElementById('themeToggle');
  const stored = localStorage.getItem('theme');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    // Update button icon (simple)
    toggle.textContent = theme === 'dark' ? '🌙 Dark' : '🌞 Light';
  }

  // initial theme: stored > prefers-color-scheme > dark fallback
  if (stored) applyTheme(stored);
  else {
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(prefersDark ? 'dark' : 'light');
  }

  toggle.addEventListener('click', () => {
    const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('theme', next);
  });
})();

// Year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Profile photo upload preview
(function () {
  const input = document.getElementById('photoInput');
  const avatar = document.getElementById('avatar');

  input.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file.');
      return;
    }
    const reader = new FileReader();
    reader.onload = function (evt) {
      avatar.src = evt.target.result;
    };
    reader.readAsDataURL(file);
  });
})();

// Optional: smooth scroll if internal anchors are added later
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function (e) {
    e.preventDefault();
    const t = document.querySelector(this.getAttribute('href'));
    if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});
