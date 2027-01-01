"""Midway Expansion v9 landing checks: run from repo root after tools/check.py.

Verifies the v9 drop's scope decisions survive in the committed tree:
 - Selvage Serenade (organ) and Pocket Pleat (busker) were excluded when this
   check was written (wedge feeders, flywheel, bellows/reservoir mechanism
   still in progress). The Midway Organs v13 drop finished and tested both,
   so this assertion is now INVERTED: both must be present and wired in
   (model, catalog entry, viewer option, audio for the trailer). See
   tools/check_organs_v13.py for the detailed landing checks.
 - The 46 new/updated Grounds+Games+Food models, 5 paper-ticket props and the
   two standalone tools (admissions ticket press, designs binder) are present
   and wired into the viewer.
 - catalog.json grew by exactly the 21 new Grounds equipment ids this drop adds
   (plus the 2 organ/busker ids landed later by Midway Organs v13).
"""
import json, pathlib, sys

P = pathlib.Path
fails = []

def check(cond, msg):
    if not cond:
        fails.append(msg)

# 1. Selvage Serenade (organ) and Pocket Pleat (busker) are now landed and
# live (Midway Organs v13) -- this used to assert their absence.
for required in ['docs/models/organ.glb', 'docs/models/busker.glb',
                  'docs/audio/selvage-serenade.mp3']:
    check(P(required).exists(), f'organ/busker asset missing from repo: {required}')
cat_text = P('docs/catalog.json').read_text().lower()
check('"busker"' in cat_text, 'catalog.json missing busker id')
check('"organ"' in cat_text, 'catalog.json missing organ id')

# 2. New Grounds equipment models landed in docs/models/ (deploy/meshopt copies).
new_grounds = ["ticket-single","atm","atm-hood","atm-duo","waypost","restock","pa","token",
 "ticket-board","gate-sign","waiver","warning","staff","golf-cart","utility-trailer","game-trailer",
 "pa-pole","height-check","condiments","balloon-cart","twist"]
for cid in new_grounds:
    check(P(f'docs/models/{cid}.glb').exists(), f'missing model docs/models/{cid}.glb')
    check(P(f'docs/data/{cid}.json').exists(), f'missing data docs/data/{cid}.json')
    check(P(f'docs/pages/{cid}.md').exists(), f'missing page docs/pages/{cid}.md')
    check(P(f'docs/art/{cid}.webp').exists(), f'missing art docs/art/{cid}.webp')

# 3. Paper ticket/pass/raffle props: GLBs + viewer options (Props category, no catalog card).
paper_ids = ['paper-strip', 'paper-book', 'paper-roll', 'paper-pass', 'paper-raffle']
viewer = P('docs/viewer.html').read_text()
for pid in paper_ids:
    check(P(f'docs/models/{pid}.glb').exists(), f'missing paper model {pid}.glb')
    check(f'value="{pid}"' in viewer, f'viewer.html missing option for {pid}')

# 4. Standalone tools present and non-trivial.
# Midway Ticket Booth v2 (see tools/check_ticket_booth_v2.py) restructured
# the admissions tool from one self-contained index.html into index.html +
# separate src/*.js + a Midway-Ticket-Booth-v2.html offline bundle, so the
# >50KB floor now applies to the real bundled entry point instead.
check(P('docs/admissions/Midway-Ticket-Booth-v2.html').stat().st_size > 50_000, 'admissions tool bundle missing or too small')
check(P('docs/designs/index.html').exists(), 'designs/index.html missing')
check(len(list(P('docs/designs').glob('*.webp'))) >= 80, 'designs/ binder missing atlas webps')

# 5. catalog.json grew by exactly the 21 new Grounds ids (121 existing + 21 = 142),
# plus organ/busker landed later by Midway Organs v13 (142 + 2 = 144),
# plus register/bunting components landed by the Lewis-feedback pass (144 + 2 = 146).
cat = json.loads(P('docs/catalog.json').read_text())
check(len(cat) == 146, f'expected 146 catalog entries, found {len(cat)}')
cat_ids = {c['id'] for c in cat}
for cid in new_grounds + ['organ', 'busker']:
    check(cid in cat_ids, f'{cid} missing from catalog.json')

# 6. Homepage links to both new tools.
index_html = P('docs/index.html').read_text()
check('admissions/index.html' in index_html, 'homepage missing admissions tool link')
check('designs/index.html' in index_html, 'homepage missing designs tool link')

if fails:
    print('FAILED', len(fails), 'checks:')
    for f in fails:
        print(' -', f)
    sys.exit(1)
print('Midway v9 landing OK:', len(new_grounds), 'Grounds ids,', len(paper_ids), 'paper props, 2 tools, organ/busker verified present and landed')
