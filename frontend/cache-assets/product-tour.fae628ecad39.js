(() => {
  const video = document.querySelector('#product-tour');
  const link = document.querySelector('#tour-repository');
  const labels = {
    tr: ['ZenithW turu', 'GitHub’da yıldız ver'],
    en: ['ZenithW tour', 'Star on GitHub'],
    de: ['ZenithW im Überblick', 'Auf GitHub mit Stern markieren'],
    fr: ['Découvrir ZenithW', 'Ajouter une étoile sur GitHub'],
    ru: ['Обзор ZenithW', 'Поставить звезду на GitHub'],
    vi: ['Khám phá ZenithW', 'Gắn sao trên GitHub'],
    zh: ['ZenithW 功能演示', '在 GitHub 上加星'],
    ja: ['ZenithW の紹介', 'GitHub でスターを付ける'],
    es: ['Conoce ZenithW', 'Dar una estrella en GitHub'],
    az: ['ZenithW ilə tanışlıq', 'GitHub-da ulduz ver'],
    hi: ['ZenithW की झलक', 'GitHub पर स्टार दें'],
    'pt-BR': ['Conheça o ZenithW', 'Dar uma estrela no GitHub']
  };
  function localize(language) {
    const [title, action] = labels[language] || labels.en;
    video.setAttribute('aria-label', title);
    link.textContent = '☆ ' + action + ' ↗';
    const count = Number(link.dataset.stars);
    const age = Date.now() - Number(link.dataset.checked);
    if (Number.isSafeInteger(count) && count >= 0 && age >= 0 && age < 7 * 86400000) {
      link.textContent += ' · ' + count.toLocaleString(language);
    }
  }
  localize(document.documentElement.lang.replace('zh-CN', 'zh'));
  window.addEventListener('zw-language-ready', event => localize(event.detail));

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let initialized = false;
  function showTour() {
    video.poster = '/cache-assets/tour.265c015e5903.webp';
    if (initialized) return;
    initialized = true;
    if (!motion.matches && !navigator.connection?.saveData) {
      video.play().catch(() => {}); // Native controls remain available.
    }
  }
  motion.addEventListener('change', () => {
    if (motion.matches) video.pause();
  });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio >= 0.5) showTour();
      else if (!entry.isIntersecting && !video.paused) video.pause();
    }, { threshold: [0, 0.5] });
    observer.observe(video);
  } else {
    video.poster = '/cache-assets/tour.265c015e5903.webp';
  }
})();
