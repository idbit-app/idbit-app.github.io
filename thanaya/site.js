/* the language chosen by hand is remembered for the first address */
document.querySelectorAll('[data-l]').forEach(a => a.addEventListener('click', e => {
  try { localStorage.setItem('thanaya-site-lang', a.dataset.l); } catch { if (a.dataset.l === 'en') { e.preventDefault(); location.href = a.href + '?lang=en'; } }
}));
