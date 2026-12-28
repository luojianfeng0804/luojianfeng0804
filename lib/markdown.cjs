'use strict';
const MarkdownIt = require('markdown-it');
const hljs = require('highlight.js');
const anchor = require('markdown-it-anchor');
const math = require('markdown-it-texmath');
const katex = require('katex');
const md = new MarkdownIt({ html: true, linkify: false, breaks: true, typographer: false });
const escape = md.utils.escapeHtml;
md.use(anchor, {
  slugify: s => s.trim().replace(/[^\p{Letter}\p{Number}_-]+/gu, '-').replace(/^-+|-+$/g, '') || 'section',
  tabindex: false
});
md.use(math, { engine: katex, delimiters: 'dollars', katexOptions: { trust: false, throwOnError: false, maxExpand: 1000 } });
md.renderer.rules.fence = (tokens, i) => {
  const token = tokens[i];
  const lang = token.info.trim().split(/\s+/)[0].toLowerCase();
  const code = token.content.replace(/\n$/, '');
  if (lang === 'mermaid') return `<pre class="mermaid">${escape(code)}</pre>\n`;
  const known = lang && hljs.getLanguage(lang);
  const marked = known ? hljs.highlight(code, { language: lang, ignoreIllegals: true }).value : escape(code);
  const label = lang === 'cpp' ? 'C++' : (lang || 'text').toUpperCase();
  return `<figure class="snippet"><figcaption><span>${escape(label)}</span><button type="button" data-copy aria-label="复制本段代码">复制代码</button></figcaption><pre tabindex="0"><code class="hljs language-${known ? escape(lang) : 'text'}">${marked}</code></pre></figure>\n`;
};
const image = md.renderer.rules.image;
md.renderer.rules.image = (tokens, i, ...rest) => {
  tokens[i].attrSet('loading', 'lazy');
  tokens[i].attrSet('decoding', 'async');
  return image(tokens, i, ...rest);
};
md.renderer.rules.table_open = () => '<div class="table-scroll" tabindex="0"><table>';
md.renderer.rules.table_close = () => '</table></div>\n';
module.exports = text => md.render(text);
