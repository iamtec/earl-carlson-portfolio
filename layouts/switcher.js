/* Layout switcher: fixed bottom-right list of the owner's favourite layout trials, numbered 1-6.
   Other surviving trials stay in layouts/ but aren't listed; cut ones live in layouts/cut/. */
(function () {
  var pages = [
    // [label, file, reference] - the owner's favourites only, numbered in one run
    ['1', '01.html',  'progresso-books (first pass)'],
    ['2', '01b.html', 'progresso-books, closer to the reference'],
    ['3', '01c.html', 'progresso-books: 2 plus ink hover and roomier columns'],
    ['4', '07b.html', 'joshuakaplan'],
    ['5', '07c.html', 'joshuakaplan: 4 without images or row numbers'],
    ['6', '11b.html', 'space10']
  ];
  var inLayouts = /\/layouts\//.test(location.pathname);
  var file = (location.pathname.match(/layouts\/([^\/]+\.html)/) || [])[1];
  var cur = -1;
  pages.forEach(function (p, i) { if (p[1] === file) cur = i; });

  var nav = document.createElement('nav');
  nav.setAttribute('aria-label', 'Layout trials');
  nav.className = 'lyt-switch';
  var home = document.createElement('a');
  home.textContent = '0';
  home.title = 'Current one-page (unchanged)';
  home.href = inLayouts ? '../one-page.html' : 'one-page.html';
  nav.appendChild(home);
  pages.forEach(function (p, i) {
    var a = document.createElement('a');
    a.textContent = p[0];
    a.title = 'Favourite ' + p[0] + ': after ' + p[2];
    a.href = (inLayouts ? '' : 'layouts/') + p[1];
    if (i === cur) a.setAttribute('aria-current', 'page');
    nav.appendChild(a);
  });

  var css = document.createElement('style');
  css.textContent =
    '.lyt-switch{position:fixed;right:12px;bottom:12px;z-index:2147483000;display:flex;flex-wrap:wrap;justify-content:flex-end;gap:2px;max-width:calc(100vw - 24px);' +
    'font:12px/1 "Courier Prime",ui-monospace,monospace;background:#111;padding:3px;border-radius:2px;box-shadow:0 2px 10px rgba(0,0,0,.25)}' +
    '.lyt-switch a{display:block;min-width:24px;padding:6px 5px;text-align:center;color:#eee;text-decoration:none}' +
        '.lyt-switch a:hover{background:#333;color:#fff}' +
    '.lyt-switch a[aria-current]{background:#f0507a;color:#111}' +
    '@media (max-width:640px){.lyt-switch{right:6px;bottom:6px;font-size:11px}.lyt-switch a{min-width:18px;padding:5px 3px}}' +
    '@media print{.lyt-switch{display:none}}';
  document.head.appendChild(css);
  (document.body ? Promise.resolve() : new Promise(function (r) { document.addEventListener('DOMContentLoaded', r); }))
    .then(function () { document.body.appendChild(nav); });

  document.addEventListener('keydown', function (e) {
    if (e.target.closest && e.target.closest('input,textarea,[contenteditable]')) return;
    if (!e.altKey || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return;
    var n = (cur + (e.key === 'ArrowRight' ? 1 : -1) + pages.length) % pages.length;
    location.href = (inLayouts ? '' : 'layouts/') + pages[n][1];
  });
})();
