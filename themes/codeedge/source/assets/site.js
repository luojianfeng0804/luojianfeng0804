(() => {
  'use strict';
  const root = document.documentElement;
  const $ = (q, parent = document) => parent.querySelector(q);
  const $$ = (q, parent = document) => Array.from(parent.querySelectorAll(q));
  const color = window.matchMedia('(prefers-color-scheme: dark)');
  const dark = () => root.dataset.theme ? root.dataset.theme === 'dark' : color.matches;
  const toggle = $('[data-mode]');
  const graphs = $$('.mermaid').map(el => [el, el.textContent]);
  let drawings = Promise.resolve();
  function applyTheme() {
    const night = dark();
    toggle.title = night ? '切换到浅色' : '切换到深色';
    toggle.setAttribute('aria-label', toggle.title);
    $('meta[name="theme-color"]').content = night ? '#142121' : '#fafaf6';
    if (!graphs.length || !window.mermaid) return;
    drawings = drawings.then(async () => {
      mermaid.initialize({ startOnLoad: false, securityLevel: 'strict', theme: night ? 'dark' : 'neutral', suppressErrorRendering: true });
      for (const [i, [el, code]] of graphs.entries()) {
        try {
          const { svg } = await mermaid.render('diagram-' + i, code);
          el.innerHTML = svg;
          el.classList.add('drawn');
        } catch { el.textContent = code; el.classList.remove('drawn'); }
      }
    });
  }
  applyTheme();
  toggle.addEventListener('click', () => {
    root.dataset.theme = dark() ? 'light' : 'dark';
    try { localStorage.setItem('codeedge-theme', root.dataset.theme); } catch {}
    applyTheme();
  });
  color.addEventListener?.('change', applyTheme);

  const modal = $('#finder');
  const input = $('input', modal);
  const hits = $('.hits', modal);
  const hint = $('.hint', modal);
  let entries, pending;
  const norm = str => str.normalize('NFKC').toLowerCase();
  function results() {
    if (!entries) return;
    const terms = norm(input.value).trim().split(/\s+/).filter(Boolean);
    const list = terms.length ? entries.filter(e => terms.every(t => e.key.includes(t)))
      .sort((a, b) => Number(terms.some(t => norm(b.title).includes(t))) - Number(terms.some(t => norm(a.title).includes(t)))) : entries.slice(0, 5);
    hint.textContent = !terms.length ? '最近文章' : list.length ? `找到 ${list.length} 篇文章` : '没有找到相关文章，试试更短的关键词。';
    hits.replaceChildren();
    for (const item of list) {
      const a = document.createElement('a');
      a.href = root.dataset.base + item.path;
      const name = document.createElement('strong');
      name.textContent = item.title;
      const detail = document.createElement('span');
      const offset = terms.length ? norm(item.body).indexOf(terms[0]) : -1;
      const text = offset > -1 ? (offset > 18 ? '…' : '') + item.body.slice(Math.max(0,offset-18),offset+50) : item.description;
      detail.textContent = `${item.category} · ${text}`;
      a.append(name,detail);
      hits.append(a);
    }
    hits.scrollTop = 0;
  }
  async function search() {
    if (!modal.open) modal.showModal();
    input.focus(); input.select();
    if (!entries) {
      hint.textContent = '正在读取文章索引…';
      try {
        pending ||= fetch(root.dataset.base+'search.json').then(r => {
          if (!r.ok) throw new Error('Search unavailable');
          return r.json();
        });
        entries = (await pending).map(p => ({ ...p, key: norm([p.title, p.category, ...p.tags, p.description, p.body].join(' ')) }));
      } catch {
        pending = null;
        hint.textContent = '文章索引暂时无法读取，请重新打开搜索或使用归档。';
        return;
      }
    }
    results();
  }
  $$('[data-search]').forEach(button => button.addEventListener('click',search));
  input.addEventListener('input', results);
  $('[data-close]',modal).addEventListener('click', () => modal.close());
  modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });
  document.addEventListener('keydown', e => {
    if (!modal.open && !e.isComposing && !e.target.isContentEditable && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) &&
      (e.key === '/' || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k'))) { e.preventDefault(); search(); return; }
    if (!modal.open || e.isComposing) return;
    if (e.key === 'Escape') { e.preventDefault(); modal.close(); return; }
    if (e.key === 'Enter' && e.target === input) { e.preventDefault(); $('a',hits)?.click(); }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const links = [input,...$$('a',hits)];
      const pos = links.indexOf(document.activeElement);
      links[(pos + (e.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length].focus();
    }
  });
  for (const button of $$('[data-copy]')) {
    button.addEventListener('click',async () => {
      const code = $('code',button.closest('.snippet'));
      try {
        await navigator.clipboard.writeText(code.textContent);
        button.textContent = '已复制';
      } catch {
        const selection = window.getSelection();
        const range = document.createRange(); range.selectNodeContents(code);
        selection.removeAllRanges(); selection.addRange(range);
        button.textContent = '代码已选中，请手动复制';
      }
      setTimeout(() => { button.textContent = '复制代码'; }, 2200);
    });
  }
  const progress = $('.progress');
  if (!progress) return;
  const links = $$('.pin .toc-link').map(a => [a,document.getElementById(decodeURIComponent(a.hash.slice(1)))]).filter(pair => pair[1]);
  let queued = false;
  function update() {
    queued = false;
    progress.style.transform = `scaleX(${Math.max(0,Math.min(1,scrollY/Math.max(1,root.scrollHeight-innerHeight)))})`;
    const current = links.filter(([,h]) => h.getBoundingClientRect().top <= 112).at(-1);
    for (const pair of links) pair[0].classList.toggle('here',pair === current);
  }
  function schedule() { if (!queued) { queued = true; requestAnimationFrame(update); } }
  addEventListener('scroll',schedule,{passive:true}); addEventListener('resize',schedule); addEventListener('load',schedule);
  $$('.mobile-toc a').forEach(a => a.addEventListener('click', () => { $('.mobile-toc').open = false; }));
  update();
})();
