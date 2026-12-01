(() => {
  // Playing one local example pauses the others, without an external player.
  document.querySelectorAll('video').forEach(video => {
    video.addEventListener('play', () => {
      document.querySelectorAll('video').forEach(other => {
        if (other !== video) other.pause();
      });
    });
  });
  const margin = document.getElementById('shop-margin');
  const error = document.getElementById('margin-error');
  margin?.addEventListener('input', () => {
    const amount = Number(margin.value);
    const valid = Number.isFinite(amount) && amount >= 1;
    margin.setAttribute('aria-invalid', String(!valid));
    if (error) error.hidden = valid;
    document.querySelectorAll('[data-monthly-fee]').forEach(result => {
      result.textContent = valid
        ? Math.ceil(Number(result.dataset.monthlyFee) / amount).toLocaleString('ja-JP')
        : '—';
    });
  });
})();
