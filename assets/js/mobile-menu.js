{
  const button = document.getElementById('sidebar-trigger');
  const sidebar = document.getElementById('sidebar');
  const mask = document.getElementById('mask');
  const isOpen = () => document.body.hasAttribute('sidebar-display');

  button.setAttribute('aria-label', '메뉴');
  button.setAttribute('aria-controls', sidebar.id);
  button.setAttribute('aria-expanded', String(isOpen()));

  // Use Chirpy's drawer handler when available, with a fallback if its bundle fails.
  let wasOpen;
  document.addEventListener('click', () => { wasOpen = isOpen(); }, true);
  document.addEventListener('click', (event) => {
    const clickedButton = button.contains(event.target);
    if (!clickedButton && event.target !== mask) return;

    if (isOpen() === wasOpen) {
      const open = clickedButton && !wasOpen;
      document.body.toggleAttribute('sidebar-display', open);
      sidebar.classList.toggle('z-2', open);
      mask.classList.toggle('d-none', !open);
    }

    button.setAttribute('aria-expanded', String(isOpen()));
    if (isOpen()) sidebar.querySelector('.nav-link')?.focus();
    else button.focus();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) mask.click();
  });
}
