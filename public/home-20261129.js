/* Keep direct links to collapsed content usable, without loading video at startup. */
(() => {
  function revealHash() {
    const id = location.hash.slice(1);
    if (!id) return;
    const target = document.getElementById(id);
    if (!target) return;
    let node = target;
    while (node) {
      if (node.tagName === 'DETAILS') node.open = true;
      node = node.parentElement;
    }
    requestAnimationFrame(() => target.scrollIntoView({block:'start'}));
  }
  document.querySelectorAll('details').forEach(details => {
    details.addEventListener('toggle', () => {
      if (details.open) details.querySelectorAll('video[data-src]').forEach(video => {
        video.src = video.dataset.src;
        delete video.dataset.src;
      });
      else details.querySelectorAll('video').forEach(video => video.pause());
    });
  });
  window.addEventListener('hashchange', revealHash);
  revealHash();
})();
