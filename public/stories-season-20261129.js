/* The seasonal notice uses explicit Japan-time boundaries and needs no scheduled job. */
(() => {
  const start = Date.parse('2026-11-29T00:00:00+09:00');
  const newYear = Date.parse('2027-01-01T00:00:00+09:00');
  const end = Date.parse('2027-02-01T00:00:00+09:00');
  const notices = [...document.querySelectorAll('[data-st-seasonal]')];
  let timer;
  const refresh = () => {
    clearTimeout(timer);
    const now = Date.now();
    const active = now >= start && now < end;
    const january = now >= newYear;
    notices.forEach(notice => {
      notice.hidden = !active;
      notice.querySelectorAll('[data-st-seasonal-heading]').forEach(node => {
        node.textContent = january ? '新年会の集客に。' : '忘年会・新年会の集客に。';
      });
      notice.querySelectorAll('[data-st-seasonal-copy]').forEach(node => {
        const compact = node.dataset.stSeasonalCopy === 'compact';
        node.textContent = january
          ? (compact ? '新年会の予約・空き席の告知に。' : '新年会のご予約・直前の空き席のお知らせに。')
          : (compact ? '宴会・貸切・空席の予約を後押し。' : '宴会コース・貸切・空き席を、ぶるがご紹介。');
      });
    });
    const next = [start, newYear, end].find(boundary => boundary > now);
    if (notices.length && next) timer = setTimeout(refresh, Math.min(next - now + 50, 2147483647));
  };
  refresh();
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) refresh();
  });
})();
