// Append the 21 new Midway Expansion v9 Grounds equipment entries into the
// embedded `cat=[...]` array AND `pages={...}` object inside docs/index.html,
// mirroring tools/add_pages_to_index.cjs's page-injection approach but also
// extending the cat array (these are brand-new catalog ids, not just re-rendered
// existing pages) without regenerating the whole file.
const fs = require('fs');
const { parse } = require('marked');
const read = p => fs.readFileSync(p, 'utf8');

const ids = [
  "ticket-single","atm","atm-hood","atm-duo","waypost","restock","pa","token",
  "ticket-board","gate-sign","waiver","warning","staff","golf-cart","utility-trailer","game-trailer",
  "pa-pole","height-check","condiments","balloon-cart","twist"
];

const catalog = JSON.parse(read('docs/catalog.json'));
const byId = Object.fromEntries(catalog.map(c => [c.id, c]));

let html = fs.readFileSync('docs/index.html', 'utf8');

// 1) Extend the embedded cat=[...] array.
const catMarker = 'cat=';
const ci = html.indexOf(catMarker);
if (ci < 0) throw new Error('cat= marker not found');
const arrStart = ci + catMarker.length;
if (html[arrStart] !== '[') throw new Error('expected array at cat=');
let depth = 0, j = arrStart;
for (; j < html.length; j++) {
  if (html[j] === '[') depth++;
  else if (html[j] === ']') { depth--; if (depth === 0) { j++; break; } }
}
const arrEnd = j; // exclusive
const newEntries = ids.map(id => JSON.stringify(byId[id])).join(',');
html = html.slice(0, arrEnd - 1) + ',' + newEntries + html.slice(arrEnd - 1);

// 2) Inject rendered HTML for the new pages into pages={...}.
const newPages = {};
for (const id of ids) {
  const key = 'pages/' + id;
  newPages[key] = parse(read('docs/' + key + '.md'))
    .replaceAll('../', '')
    .replace(/href="([^"]+)\.md"/g, 'href="#$1"')
    .replace('href="#README"', 'href="#home"');
}
const pagesMarker = 'pages={';
const pi = html.indexOf(pagesMarker);
if (pi < 0) throw new Error('pages= marker not found');
const insertAt = pi + pagesMarker.length;
const frag = Object.entries(newPages).map(([k, v]) => JSON.stringify(k) + ':' + JSON.stringify(v)).join(',') + ',';
html = html.slice(0, insertAt) + frag + html.slice(insertAt);

fs.writeFileSync('docs/index.html', html);
console.log('Injected', ids.length, 'catalog entries and page fragments:', ids.join(', '));
