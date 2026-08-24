document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('body > nav, body > header').forEach((header) => {
    const menuButton = header.querySelector('button.md\\:hidden');
    const links = header.querySelector('nav.hidden, div.hidden');

    if (!menuButton || !links) return;

    links.classList.remove('hidden');
    links.classList.add('mobile-menu');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Toggle navigation');

    menuButton.addEventListener('click', () => {
      const isOpen = links.classList.toggle('is-open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
    });
  });
});
