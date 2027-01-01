// Markdown links start at the source file. The browser renders every card at docs/index.html.
const fs = require('node:fs')
const path = require('node:path')
const { parse } = require('marked')
const rides = new Set(require('../docs/catalog.json').filter(c => c.capacity).map(c => c.id))

module.exports = function renderPage(key) {
  const read = file => fs.readFileSync(path.join(__dirname, '../docs', file), 'utf8')
  const html = parse(read(key + '.md'))
  return html.replace(/(href|src)="([^"]+)"/g, (attr, type, ref) => {
    if (/^(?:[a-z]+:|\/|#)/i.test(ref)) return attr
    let target = path.posix.join(path.posix.dirname(key), ref)
    if (target === '../README.md') target = '#home'
    else if (target.endsWith('.md')) target = '#' + target.slice(0, -3)
    // Keep the selectable path overlay when refreshing just one ride, too.
    const id = path.posix.basename(key)
    if (type === 'src' && rides.has(id) && target === 'svg/' + id + '-map.svg') {
      const svg = read(target).replace(/<polyline .*?\/>/g, '').replace('Unit 1 route', 'Selected route')
      target = 'data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64') + '#-map.svg'
    }
    return type + '="' + target + '"'
  })
}
