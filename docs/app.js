(() => {
  const nav = document.querySelector('.nav');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const reveal = document.querySelectorAll('.section-head, .feature, .download-card, .activate-panel > *, .support-grid > *');
  reveal.forEach((el) => el.classList.add('reveal'));
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    reveal.forEach((el) => observer.observe(el));
  } else {
    reveal.forEach((el) => el.classList.add('in'));
  }

  const releaseApi = 'https://api.github.com/repos/3554927801/naicha-workshop-releases/releases?per_page=20';
  fetch(releaseApi, { headers: { Accept: 'application/vnd.github+json' } })
    .then((response) => response.ok ? response.json() : null)
    .then((releases) => {
      if (!Array.isArray(releases)) return;
      const release = releases.find((item) => Array.isArray(item.assets) && item.assets.some((asset) => asset.name.startsWith('NaiChaWorkshop-Setup-')) && item.assets.some((asset) => asset.name.endsWith('.apk')));
      if (!release) return;
      const version = String(release.tag_name || '').replace(/^v/, '');
      if (version) {
        document.querySelectorAll('#latest-version, .release-note b').forEach((node) => { node.textContent = version; });
      }
      const bySuffix = (suffix) => release.assets.find((asset) => asset.name.endsWith(suffix));
      const windows = bySuffix('.exe');
      const android = bySuffix('.apk');
      if (windows) document.querySelector('#download-windows').href = windows.browser_download_url;
      if (android) document.querySelector('#download-android').href = android.browser_download_url;
    })
    .catch(() => { /* keep the static release links */ });
})();
