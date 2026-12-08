// Giscus comments (GitHub Discussions). All settings live here, so a change
// only needs to be made once. Setup steps are in COMMENTING_SETUP.md.
(function () {
  var GISCUS = {
    repo: 'daystareld/daystareld.github.io',
    repoId: 'R_kgDOPl5e3Q',
    category: 'Announcements',
    categoryId: 'DIC_kwDOPl5e3c4CwqxV'
  };

  var style = document.createElement('style');
  style.textContent =
    '.new-comments-section{margin-top:16px;padding-top:32px;border-top:2px solid var(--border,#ddd);}' +
    '.new-comments-section .comments-title{font-size:1.5em;margin-bottom:8px;}' +
    '.new-comments-section .comments-note{color:var(--muted,#666);font-size:.9em;margin-bottom:24px;font-style:italic;}';
  document.head.appendChild(style);

  var target = document.querySelector('.new-comments-section .giscus');
  if (!target) return;

  var s = document.createElement('script');
  s.src = 'https://giscus.app/client.js';
  var attrs = {
    'data-repo': GISCUS.repo,
    'data-repo-id': GISCUS.repoId,
    'data-category': GISCUS.category,
    'data-category-id': GISCUS.categoryId,
    'data-mapping': 'pathname',
    'data-strict': '0',
    'data-reactions-enabled': '1',
    'data-emit-metadata': '0',
    'data-input-position': 'top',
    'data-theme': 'preferred_color_scheme',
    'data-lang': 'en',
    'data-loading': 'lazy'
  };
  for (var k in attrs) s.setAttribute(k, attrs[k]);
  s.crossOrigin = 'anonymous';
  s.async = true;
  target.parentNode.insertBefore(s, target.nextSibling);
})();
