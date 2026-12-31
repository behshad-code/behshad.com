(() => {
  'use strict';
  const menu = document.querySelector('#mobile-menu'), nav = document.querySelector('#main-nav');
  if (menu && nav) menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav?.classList.contains('open')) {
      nav.classList.remove('open');
      menu.setAttribute('aria-expanded','false');
      menu.focus();
    }
  });
  const filter = document.querySelector('#category-filter');
  if (filter) filter.addEventListener('change', () => {
    document.querySelectorAll('[data-lesson-category]').forEach(card => {
      card.hidden = filter.value !== 'all' && card.dataset.lessonCategory !== filter.value;
    });
  });
  // Same privacy-conscious counter, restricted to the future production Learning URLs.
  // Review sandboxes must never register visitor metrics.
  if (location.hostname === 'behshad.com' && /^\/learning\/(?:[a-z0-9-]+\/)?$/.test(location.pathname)) {
    const counter = document.createElement('script');
    counter.src = 'https://gc.zgo.at/count.js';
    counter.async = true;
    counter.dataset.goatcounter = 'https://behshad.goatcounter.com/count';
    document.head.appendChild(counter);
  }
})();
