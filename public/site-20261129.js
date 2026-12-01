(() => {
  const aliases = location.pathname.endsWith('support.html') ? {instagram:'instagram.html',google:'navimachi.html#features',visual:'support.html#drone',operation:'instagram.html#design',consultation:'support.html#contact',channels:'index.html#services'} : {instagram:'instagram.html',stories:'banner.html#pricing',lesson:'lesson.html',banner:'banner.html',sponsor:'banner.html#sponsor',pricing:'pricing.html','other-services':'support.html',work:'support.html#drone'};
  const oldHash = location.hash.slice(1);
  if (aliases[oldHash] && !document.getElementById(oldHash)) { location.replace(aliases[oldHash]); return; }
  const local = ['localhost','127.0.0.1','::1'].includes(location.hostname);
  if (local) document.documentElement.classList.add('is-preview');
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  const closeMenu = () => { nav?.classList.remove('open'); toggle?.setAttribute('aria-expanded','false'); };
  toggle?.addEventListener('click', () => {
    const open = !nav.classList.contains('open');
    nav.classList.toggle('open',open);
    toggle.setAttribute('aria-expanded',String(open));
  });
  nav?.querySelectorAll('a').forEach(a => a.addEventListener('click',closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  function revealHash() {
    const id = decodeURIComponent(location.hash.slice(1));
    const target = id && document.getElementById(id);
    if (!target) return;
    let node = target;
    while (node) { if (node.tagName === 'DETAILS') node.open = true; node = node.parentElement; }
    requestAnimationFrame(() => target.scrollIntoView({block:'start'}));
  }
  document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click',() => {
    if (a.hash === location.hash) revealHash();
  }));
  document.querySelectorAll('details').forEach(detail => detail.addEventListener('toggle', () => {
    if (!detail.open) detail.querySelectorAll('video').forEach(v => v.pause());
  }));
  addEventListener('hashchange',revealHash);
  revealHash();
})();
(() => {
  const board = document.querySelector('.line-board');
  const controls = [...document.querySelectorAll('[data-line-color]')];
  controls.forEach(button => button.addEventListener('click', () => {
    if (!board) return;
    board.dataset.color = button.dataset.lineColor;
    controls.forEach(control => control.setAttribute('aria-pressed',String(control === button)));
  }));
})();
