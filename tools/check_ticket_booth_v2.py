"""Midway Ticket Booth v2 landing checks: run after tools/check.py.

Verifies the v2 drop actually replaced the old ticket-press tool (landed in
6dce013) with 48 distinct designs and fixed the three complaints Lewis gave
verbatim:
 - "most of the ticket backs look the same ... block admin 1 vs block
   carousel. block day vs block week vs block weekend. block ride vs
   block game." -> each of the 7 named block-style ids must render a
   UNIQUE back SVG (hashed), not a handful of ids sharing one template.
 - "raffle tickets normally had a line for name and phone number" -> the
   'contact' reverse option (NAME/PHONE fields) must be a real, selectable
   option in the print tool UI, not just in the underlying library.
 - "raffle numbers are usually much bigger when read on the end" -> the
   edge/end serial's font-size must be larger than the old tool's (39).
Also checks the crew-shirt Paper-for-Three.js wiring (src/stock.mjs +
src/lab3d.js + a 3D mount point in the Materials tab) landed somewhere in
the admissions tool, per this drop's own integration choice (folded into
the existing tool rather than a separate docs/shirts/ page -- see
docs/admissions/README.md for why).
"""
import hashlib, json, pathlib, re, sys

P = pathlib.Path
ADM = P('docs/admissions')
fails = []


def check(cond, msg):
    if not cond:
        fails.append(msg)


# 1. The old 6dce013 single-set svg/ (flat svg/star-*.svg, svg/block-*.svg
# with no back/front/ink split) must be GONE, replaced by the v2 structure.
check(not (ADM / 'svg' / 'block-admit-one.svg').exists(),
      'old flat svg/block-admit-one.svg still present -- v2 drop not integrated')
check((ADM / 'svg' / 'back').is_dir() and (ADM / 'svg' / 'ink').is_dir(),
      'v2 svg/back and svg/ink directories missing')

# 2. catalog.json has the real 48-design catalog (not the old smaller set).
cat = json.loads((ADM / 'catalog.json').read_text())
entries = cat['entries'] if isinstance(cat, dict) else cat
check(len(entries) == 48, f'expected 48 ticket designs, found {len(entries)}')

# 3. Each of the 7 named block-style ids renders a unique back SVG.
block_ids = ['block-admit-one', 'block-carousel', 'block-day', 'block-week',
             'block-weekend', 'block-ride', 'block-game']
hashes = {}
for bid in block_ids:
    f = ADM / 'svg' / 'back' / f'{bid}.svg'
    check(f.exists(), f'missing back SVG for {bid}')
    if f.exists():
        hashes[bid] = hashlib.md5(f.read_bytes()).hexdigest()
check(len(set(hashes.values())) == len(block_ids),
      f'block-style backs are not all distinct: {hashes}')

# 4. The 'contact' reverse (name+phone raffle field) is a selectable UI
# option for roll/double-format tickets, not just present in tickets.js.
booth_js = (ADM / 'src' / 'booth.js').read_text()
check("'contact'" in booth_js and re.search(r"backs\s*=.*contact", booth_js),
      "booth.js reverse-select list is missing the 'contact' option")
tickets_js = (ADM / 'src' / 'tickets.js').read_text()
check("fields={contact:['NAME','PHONE']" in tickets_js,
      'tickets.js missing the contact NAME/PHONE back layout')

# 5. The edge/end serial font-size was bumped up from the old tool's 39.
m = re.search(r"const column=.*?T\(0,\d+,number\(n\),(\d+),", tickets_js)
check(bool(m) and int(m.group(1)) >= 60,
      'edge serial font-size was not enlarged for the "read on the end" fix')

# 6. Crew-shirt Paper-for-Three.js wiring landed (folded into this tool).
check((ADM / 'src' / 'stock.mjs').exists(), 'src/stock.mjs (Paper for Three.js) missing')
check((ADM / 'src' / 'lab3d.js').exists(), 'src/lab3d.js (3D material preview) missing')
index_html = (ADM / 'index.html').read_text()
check('stage3d' in index_html and 'lab3d.js' in index_html,
      'index.html missing the 3D material preview mount/import')
check('shirtOptions' in index_html and 'ride silhouette' in index_html.lower(),
      'crew-shirt options (ride silhouette, lettering toggle) missing from index.html')

if fails:
    print('FAILED', len(fails), 'checks:')
    for f in fails:
        print(' -', f)
    sys.exit(1)
print('Ticket Booth v2 landing OK:', len(entries), 'designs,',
      len(block_ids), 'distinct block backs, contact field + 3D stock wiring verified')
