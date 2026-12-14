(() => {
  const header = document.querySelector('.site-header');
  const button = header?.querySelector('.site-menu-toggle');
  const nav = header?.querySelector('#mobile-site-nav');
  if (!header || !button || !nav) return;

  const mobile = window.matchMedia('(max-width: 600px)');
  const setOpen = (open) => {
    header.classList.toggle('is-menu-open', open);
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
  };

  button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('click', (event) => {
    if (mobile.matches && !header.contains(event.target)) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && header.classList.contains('is-menu-open')) {
      setOpen(false);
      button.focus();
    }
  });
  mobile.addEventListener('change', () => setOpen(false));
})();
