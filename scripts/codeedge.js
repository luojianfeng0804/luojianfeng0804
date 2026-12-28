'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('cheerio');
const render = require('../lib/markdown.cjs');
const legacy = require('../tools/legacy.json');
const { helper, renderer, generator } = hexo.extend;
for (const extension of ['md', 'markdown', 'mkd', 'mkdn', 'mdown']) {
  renderer.register(extension, 'html', data => render(data.text), true);
}

const topicIcons = { Java: 'coffee', Python: 'code', 数据库: 'database', 算法: 'tree', 网络爬虫: 'globe', 随笔: 'pen', 云计算: 'cloud' };
const topics = list => list.toArray().filter(c => c.length).sort((a, b) => b.length - a.length || a.name.localeCompare(b.name,'zh-CN'));
function text(html, brief = false) {
  const $ = load(html || '', null, false);
  $('script,style,button,.katex-html,.mermaid').remove();
  if (brief) $('.snippet,pre,.katex,eqn,eq').remove();
  $('p,li,br,h1,h2,h3,h4,td,th,figure').after(' ');
  return $.root().text().replace(/\s+/g,' ').trim();
}
function summary(post) {
  if (post.description) return text(post.description);
  const plain = text(post.excerpt || post.content, true) || post.title.trim();
  return plain.length > 98 ? plain.slice(0, 98) + '…' : plain;
}
helper.register('ce_summary',summary);
helper.register('ce_topics',topics);
helper.register('ce_icon', name => topicIcons[name] || 'book');
helper.register('ce_minutes', post => Math.max(1, Math.ceil(text(post.content).length / 550)));
helper.register('ce_archives', posts => {
  const result = new Map();
  posts.forEach(p => { const year=p.date.format('YYYY'); result.set(year,(result.get(year)||0)+1); });
  return [...result].sort((a,b) => b[0]-a[0]);
});
helper.register('ce_title', function(page) {
  if (page.title) return String(page.title).trim();
  if (page.category) return page.category;
  if (page.tag) return '#' + page.tag;
  if (page.archive) return page.year ? `${page.year} 年${page.month ? ' '+page.month+' 月' : ''}归档` : '文章归档';
  return '';
});

// These two routes had no corresponding post. Keep them out of the current post index.
generator.register('codeedge', function(locals) {
  const posts = locals.posts.sort('-date').toArray();
  const index = posts.map(post => ({title: post.title.trim(), date: post.date.toISOString(), path: post.path.replace(/^\/+/, ''),
    tags: post.tags.map(t => t.name), category: post.categories.first()?.name || '随笔', description: summary(post)}));
  const routes = [
    { path: 'content.json', data: JSON.stringify(index) },
    { path: 'search.json', data: JSON.stringify(posts.map((p,i) => ({...index[i],body:text(p.content)}))) },
    { path: 'categories/index.html', layout: 'topics', data: { title: '专题索引', section: 'topics' } },
    { path: 'about/index.html', layout: 'about', data: { title: '关于', section: 'about' } },
    { path: '404.html', layout: 'special', data: { title: '未找到页面', kind: 'missing' } },
    { path: '2019/12/28/x/index.html', layout: 'special', data: { title: 'x', kind: 'legacy', section: 'archives' } }
  ];
  if (!posts.some(p => p.date.format('YYYY-MM') === '2019-12')) {
    routes.push({ path: 'archives/2019/12/index.html', layout: 'special', data: { title: '2019 年 12 月归档', kind: 'month', section: 'archives' }});
  }
  const asset = (dest, src) => routes.push({path: dest, data: () => fs.createReadStream(src)});
  // Preserve old public asset URLs, including the original avatar. Old scripts are not loaded.
  for (const file of legacy.paths.filter(p => /^(fonts\/|img\/|[^/]+\.(?:css|js)$)/.test(p))) {
    asset(file, path.join(this.base_dir,'themes/yilia/source',file));
  }
  const katexDir = path.dirname(require.resolve('katex/dist/katex.min.css'));
  asset('vendor/katex/katex.min.css',path.join(katexDir,'katex.min.css'));
  asset('vendor/katex/LICENSE.txt',path.join(katexDir,'../LICENSE'));
  for (const f of fs.readdirSync(path.join(katexDir,'fonts'))) {
    if (/\.(woff2?|ttf)$/.test(f)) asset('vendor/katex/fonts/'+f, path.join(katexDir,'fonts',f));
  }
  asset('vendor/mermaid.min.js',require.resolve('mermaid/dist/mermaid.min.js'));
  asset('vendor/mermaid-LICENSE.txt',path.join(path.dirname(require.resolve('mermaid/package.json')),'LICENSE'));
  return routes;
});
