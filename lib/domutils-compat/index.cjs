'use strict';
// cheerio-select 2 and css-select 5 still import node type guards from domutils 3.
// domutils 4 moved those exports to domhandler. Keep the maintained traversal code.
const { isTag, isText, isCDATA, isComment, isDocument, hasChildren } = require('domhandler');
module.exports = { ...require('domutils-core'), isTag, isText, isCDATA, isComment, isDocument, hasChildren };
