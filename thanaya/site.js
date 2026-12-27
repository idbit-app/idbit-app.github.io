(() => {
  const r = document.documentElement, bs = document.querySelectorAll('[data-l]');
  const show = () => bs.forEach(b => b.setAttribute('aria-pressed', b.dataset.l === r.lang));
  bs.forEach(b => b.onclick = () => { r.lang = b.dataset.l; r.dir = r.lang === 'ar' ? 'rtl' : 'ltr'; try { localStorage.setItem('thanaya-site-lang', r.lang); } catch {} show(); });
  show();
})();
