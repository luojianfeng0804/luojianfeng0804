'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('cheerio');
const assert = require('node:assert/strict');
const legacy = require('./legacy.json');
const root = path.resolve(__dirname,'../public');
const origin = 'https://luojianfeng0804.github.io';
const base = '/luojianfeng0804/';
const read = name => fs.readFileSync(path.join(root,name),'utf8');
const files = new Set(fs.readdirSync(root,{recursive:true,withFileTypes:true}).filter(f=>f.isFile()).map(f => path.relative(root,path.join(f.parentPath,f.name)).split(path.sep).join('/')));
const errors = [];
const need = f => { if (!files.has(f)) errors.push(`Missing path: ${f}`); };
for (const f of files) {
  if (fs.statSync(path.join(root,f)).size === 0) errors.push(`Empty output: ${f}`);
  if (/(^|\/)(\.git|node_modules|_drafts|\.env|_config\.yml)(\/|$)/i.test(f)) errors.push(`Private build path: ${f}`);
}
for (const f of [...legacy.paths,'atom.xml','sitemap.xml','assets/site.css','assets/site.js','assets/desk.svg','categories/index.html','about/index.html','404.html','vendor/mermaid.min.js','vendor/katex/katex.min.css']) need(f);
const posts = JSON.parse(read('content.json'));
const search = JSON.parse(read('search.json'));
assert.equal(posts.length, new Set(posts.map(p=>p.path)).size, 'Duplicate permalinks');
assert.deepEqual(search.map(p=>p.path),posts.map(p=>p.path),'Search index mismatch');
const dates = new Map(posts.map(p=>[p.path,p.date]));
const pageFile = post => post.path.endsWith('/') ? post.path+'index.html' : post.path;
for (const [key, iso] of Object.entries(legacy.articles)) if (dates.get(key) !== iso) errors.push(`Changed date or permalink: ${key}`);
for (const post of posts) {
  need(pageFile(post));
  if (!post.title || !post.category || !Number.isFinite(Date.parse(post.date))) errors.push(`Invalid metadata: ${post.path}`);
}
const ids = new Map();
const anchors = [];
const edges = new Map();
let links = 0, pics = 0, blocks = 0;
function checkLink(from, raw) {
  if (!raw || /^(?:data:|mailto:|tel:)/i.test(raw)) return;
  if (/^javascript:/i.test(raw)) { errors.push(`Unsafe URL in ${from}`); return; }
  let dest, anchor;
  try {
    const link = new URL(raw, origin+base+from);
    if (link.origin !== origin) return;
    if (link.pathname === base.slice(0, -1)) link.pathname = base;
    if (!link.pathname.startsWith(base)) throw new Error('invalid base');
    dest = decodeURIComponent(link.pathname.slice(base.length));
    if (!dest || dest.endsWith('/')) dest += 'index.html';
    anchor = decodeURIComponent(link.hash.slice(1));
  } catch { errors.push(`Invalid internal URL in ${from}`); return; }
  ++links;
  if (!files.has(dest)) errors.push(`${from} -> ${dest}`);
  if (anchor && dest.endsWith('.html')) anchors.push({from,dest,anchor});
  if (!edges.has(from)) edges.set(from,new Set());
  edges.get(from).add(dest);
}
for (const file of files) {
  if (!file.endsWith('.html')) continue;
  const $ = load(read(file));
  if (!$('title').text().includes('CodeEdge') || !$('#main').length || !$('.brand').length) errors.push(`Incomplete HTML: ${file}`);
  ids.set(file,new Set($('[id]').map((_,node)=>node.attribs.id).get()));
  $('a[href],link[href],script[src],img[src],source[src],use[href]').each((_,el) => checkLink(file,el.attribs.href || el.attribs.src));
  pics += $('.prose img').length;
  blocks += $('.snippet code').length;
  if (dates.has(file.replace(/index\.html$/,'')) && !$('.post-main .prose').text().trim() && !$('.post-main .prose img').length) errors.push(`Empty post: ${file}`);
}
for (const {from,dest,anchor} of anchors) if (!ids.get(dest)?.has(anchor)) errors.push(`Missing anchor in ${from}: ${dest}#${anchor}`);
const reachable = new Set(['index.html']);
for (const file of reachable) for (const dest of edges.get(file) || []) reachable.add(dest);
for (const post of posts) if (!reachable.has(pageFile(post))) errors.push(`Unlinked post: ${post.path}`);
for (const file of ['atom.xml','sitemap.xml']) {
  const $ = load(read(file),{xmlMode:true});
  if (!$('entry,url').length) errors.push(`Empty feed or sitemap: ${file}`);
  $('loc,link[href]').each((_,el) => checkLink(file,el.attribs.href || $(el).text()));
}
const example = load(read('2019/08/11/爬虫实战-综合大作业/index.html'))('.prose').text();
for (const id of ['YOUR_USERNAME','YOUR_PASSWORD']) {
  if (example.split(id).length < 3) errors.push('Login example placeholders missing');
}
for (const entry of search) {
  if (/\.send_keys\(\s*["'](?!YOUR_(?:USERNAME|PASSWORD)["'])[^"'\n]*[0-9][^"'\n]*["']\s*\)/i.test(entry.body) || /-----BEGIN (?:[A-Z]+ )?PRIVATE KEY-----|gh[pousr]_[A-Za-z0-9]{36,}|github_pat_[\w]{50,}/.test(entry.body)) errors.push(`Review possible credential in ${entry.path}`);
}
if (errors.length) throw new Error(`${errors.length} site checks failed\n${errors.slice(0,15).join('\n')}`);
console.log(`Verified ${posts.length} posts, ${files.size} files, ${ids.size} HTML pages, ${links} internal links, ${anchors.length} fragments, ${pics} article images and ${blocks} code blocks. All ${legacy.paths.length} legacy paths present.`);
