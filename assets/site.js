(() => {
  'use strict';
  const root = document.documentElement;
  const shell = document.getElementById('shell');
  const menu = document.getElementById('menu-toggle');
  const theme = document.getElementById('theme-toggle');
  const article = document.getElementById('lesson-content');
  const toc = document.getElementById('section-toc');
  const tocSidebar = document.getElementById('toc-sidebar');
  const narrow = window.matchMedia('(max-width: 760px)');
  function syncMenu() { menu.setAttribute('aria-expanded', String(!shell.classList.contains('sidebar-closed'))); }
  function setMenu(closed) { shell.classList.toggle('sidebar-closed', closed); syncMenu(); }
  setMenu(narrow.matches);
  menu.hidden = false;
  menu.addEventListener('click', () => setMenu(!shell.classList.contains('sidebar-closed')));
  if (narrow.addEventListener) narrow.addEventListener('change', e => setMenu(e.matches));
  function syncTheme() {
    const dark = root.dataset.theme === 'dark';
    theme.setAttribute('aria-pressed', String(dark));
    theme.querySelector('span').textContent = dark ? 'Modo claro' : 'Modo escuro';
  }
  theme.hidden = false;
  syncTheme();
  theme.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('mi-theme', root.dataset.theme); } catch(e) {}
    syncTheme();
  });
  const headings = Array.from(article.querySelectorAll('h2, h3'));
  const links = [];
  headings.forEach((heading, i) => {
    if (!heading.id) {
      let id = 'secao-' + (i + 1);
      while (document.getElementById(id)) id += '-';
      heading.id = id;
    }
    const li = document.createElement('li');
    if (heading.tagName === 'H3') li.className = 'subsection';
    const a = document.createElement('a');
    a.href = '#' + encodeURIComponent(heading.id);
    a.textContent = heading.textContent;
    li.appendChild(a);
    toc.appendChild(li);
    links.push(a);
  });
  if (headings.length && !document.body.classList.contains('home')) {
    tocSidebar.hidden = false;
    let scheduled = false;
    function updateActive() {
      let active = 0;
      headings.forEach((h, i) => { if (h.getBoundingClientRect().top <= 120) active = i; });
      links.forEach((a, i) => { if (i === active) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current'); });
      scheduled = false;
    }
    window.addEventListener('scroll', () => {
      if (!scheduled) { scheduled = true; requestAnimationFrame(updateActive); }
    }, {passive:true});
    updateActive();
  } else shell.classList.add('no-toc');
  article.querySelectorAll('p').forEach(p => {
    const s = p.textContent.trim();
    if (/^(Figura|Figure)\s+\d+\s*[:.]/i.test(s)) p.classList.add('figure-caption');
    else if (/^(Fonte|Source|Figure source)\s*:/i.test(s)) p.classList.add('figure-source');
  });
})();
