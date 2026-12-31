// Re-render specific existing pages (whose .md was hand-edited after the last
// full index.html generation) and REPLACE their entries in the embedded
// `pages={...}` object, since docs/index.html bakes a static HTML snapshot of
// each markdown page rather than reading it live.
const fs = require('fs');
const { parse } = require('marked');
const read = p => fs.readFileSync(p, 'utf8');

const ids = process.argv.slice(2);
if (!ids.length) throw new Error('usage: node update_pages_in_index.cjs <id> [<id> ...]');

let html = fs.readFileSync('docs/index.html', 'utf8');

for (const id of ids) {
  const key = 'pages/' + id;
  const html_frag = parse(read('docs/' + key + '.md'))
    .replaceAll('../', '')
    .replace(/href="([^"]+)\.md"/g, 'href="#$1"')
    .replace('href="#README"', 'href="#home"');
  const needle = JSON.stringify(key) + ':';
  const i = html.indexOf(needle);
  if (i < 0) throw new Error('key not found: ' + key);
  const valStart = i + needle.length;
  if (html[valStart] !== '"') throw new Error('expected string value at ' + key);
  // scan forward to find the matching closing quote of this JSON string
  let j = valStart + 1, esc = false;
  for (; j < html.length; j++) {
    const c = html[j];
    if (esc) { esc = false; continue; }
    if (c === '\\') { esc = true; continue; }
    if (c === '"') break;
  }
  const oldLen = j + 1 - valStart;
  html = html.slice(0, valStart) + JSON.stringify(html_frag) + html.slice(valStart + oldLen);
  console.log('updated', key, 'old', oldLen, 'new', JSON.stringify(html_frag).length);
}

fs.writeFileSync('docs/index.html', html);
