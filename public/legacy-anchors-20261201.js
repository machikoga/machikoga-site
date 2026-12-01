(() => {
  const destinations = {
    '#stories': 'banner.html',
    '#ideas': 'banner.html#ideas',
    '#stories-pricing': 'banner.html#pricing',
    '#sponsor': 'banner.html#sponsor'
  };
  const destination = destinations[location.hash];
  if (destination) {
    const url = new URL(destination, location.href);
    url.search = location.search;
    location.replace(url.href);
  }
})();
