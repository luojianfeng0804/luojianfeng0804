'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('cheerio');
const render = require('../lib/markdown.cjs');

test('code and figures remain literal, including HTML and template notation', () => {
  const code = 'print("<div>{{ data }}</div>")';
  const $ = load(render('```python\n'+code+'\n```\n\n```mermaid\nflowchart LR\n  A --> B\n```'));
  assert.equal($('.snippet code').text(),code);
  assert.ok($('.hljs span').length);
  assert.equal($('.mermaid').text(),'flowchart LR\n  A --> B');
  assert.equal($('button[data-copy]').length,1);
});
test('math, repeated anchors, post images and tables', () => {
  const $ = load(render('## 1. 代码\n\n## 1. 代码\n\n$x^2$\n\n$$\na+b=c\n$$\n\n![](1.jpg)\n\n|a|b|\n|---|---|\n|1|2|'));
  assert.equal($('.katex').length,2);
  assert.equal($('h2').first().attr('id'),'1-代码');
  assert.notEqual($('h2').first().attr('id'),$('h2').last().attr('id'));
  assert.equal($('img').attr('src'),'1.jpg');
  assert.equal($('.table-scroll td').length,2);
});
