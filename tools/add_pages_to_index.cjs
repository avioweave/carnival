// Append rendered HTML for the 25 newly-catalogued game pages into the embedded
// `pages={...}` object in docs/index.html, mirroring tools/index.cjs's exact
// per-page transform, WITHOUT regenerating the whole file (which would require
// re-deriving routes/paths for every ride and risks clobbering unrelated content).
const fs = require('fs');
const { parse } = require('marked');

const ids = JSON.parse(fs.readFileSync('tools/new-games-data.json', 'utf8')).map(g => g.id);
const read = p => fs.readFileSync(p, 'utf8');

const newPages = {};
for (const id of ids) {
  const key = 'pages/' + id;
  newPages[key] = parse(read('docs/' + key + '.md'))
    .replaceAll('../', '')
    .replace(/href="([^"]+)\.md"/g, 'href="#$1"')
    .replace('href="#README"', 'href="#home"');
}

let html = fs.readFileSync('docs/index.html', 'utf8');
const marker = 'pages={';
const i = html.indexOf(marker);
if (i < 0) throw new Error('pages object marker not found');
const insertAt = i + marker.length;
const frag = Object.entries(newPages).map(([k, v]) => JSON.stringify(k) + ':' + JSON.stringify(v)).join(',') + ',';
html = html.slice(0, insertAt) + frag + html.slice(insertAt);
fs.writeFileSync('docs/index.html', html);
console.log('Injected', Object.keys(newPages).length, 'page entries:', Object.keys(newPages));
