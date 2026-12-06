(function () {
  var root = document.documentElement;

  function store(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  // Language: EN default, VI toggle. The cover's CV button follows the language.
  function applyLang(l) {
    root.lang = l;
    document.querySelectorAll('[data-cv]').forEach(function (a) {
      a.setAttribute('href', l === 'vi' ? 'CV_NgoThucHoang_VI.pdf' : 'CV_NgoThucHoang.pdf');
    });
    document.title = l === 'vi'
      ? 'Ngô Thúc Hoàng · Báo cáo thường niên, năm thứ nhất'
      : 'Ngo Thuc Hoang · Annual Report, Year One';
  }
  applyLang(root.lang === 'vi' ? 'vi' : 'en');

  document.querySelector('[data-action="lang"]').addEventListener('click', function () {
    var l = root.lang === 'vi' ? 'en' : 'vi';
    applyLang(l); store('lang', l);
  });

  document.querySelector('[data-action="theme"]').addEventListener('click', function () {
    var t = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = t; store('theme', t);
  });

  if (!('IntersectionObserver' in window)) return;

  // Contents nav: mark the section in view.
  var links = {};
  document.querySelectorAll('.contents-nav a').forEach(function (a) { links[a.hash.slice(1)] = a; });
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var a = links[e.target.id];
      if (a) a.setAttribute('aria-current', e.isIntersecting ? 'true' : 'false');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  Object.keys(links).forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });

  // Signature: the milestone line draws itself to "now" when it enters view.
  var line = document.querySelector('[data-draw]');
  if (line && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var r = line.getBoundingClientRect();
    if (r.top > innerHeight) {
      line.dataset.state = 'pre';
      var io = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) {
          requestAnimationFrame(function () { line.dataset.state = 'drawn'; });
          io.disconnect();
        }
      }, { threshold: .4 });
      io.observe(line);
    }
  }
})();
