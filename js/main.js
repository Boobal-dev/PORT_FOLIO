(() => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const nav = document.getElementById('topNav');
  const navLinks = nav ? Array.from(nav.querySelectorAll('.nav-link')) : [];

  const collapseEl = document.getElementById('navContent');
  if (collapseEl) {
    navLinks.forEach((a) => {
      a.addEventListener('click', () => {
        const isShown = collapseEl.classList.contains('show');
        if (!isShown) return;

        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(collapseEl);
        bsCollapse.hide();
      });
    });
  }
})();
