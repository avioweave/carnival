"""Generate catalog.json entries + docs/data/<id>.json + docs/pages/<id>.md + SVGs
for the 25 newly-catalogued Midway Games (reuses tools/build.py's exact templates,
but only ADDS these new ids -- never rewrites the existing 96 entries or their pages,
since several of those already carry hand-added '3D model now exists' cross-link
notes that a full build.py re-run would wipe out).
"""
from pathlib import Path
import json, os

os.chdir(Path(__file__).resolve().parent.parent)

import importlib.util
spec = importlib.util.spec_from_file_location('build_funcs', 'tools/build.py')
# build.py runs its whole pipeline at import time, which we don't want -- so we
# only borrow its small drawing/text helper functions by re-defining them locally
# from the same source via exec of just the function defs (safe: pure functions,
# no I/O except the explicit write() calls they make, which we call ourselves).
import math, html as htmlmod

def write(path, s): Path(path).write_text(s.strip() + '\n', encoding='utf8')
def svg(name, w, h, body):
    write('docs/svg/' + name + '.svg', f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}"><rect width="100%" height="100%" rx="16" fill="#071c30"/><g font-family="Arial, sans-serif" fill="#f0f7ff">{body}</g></svg>')
def t(x, y, a, z=14, c='#f0f7ff', anchor='middle'):
    return f'<text x="{x}" y="{y}" fill="{c}" font-size="{z}" font-weight="bold" text-anchor="{anchor}">{htmlmod.escape(str(a))}</text>'
def box(x, y, w, h, c='#163954', r=6): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{c}"/>'
def line(p, c='#466982', s=2): return f'<polyline points="{" ".join(f"{x},{y}" for x, y in p)}" stroke-width="{s}" stroke-linecap="round" stroke-linejoin="round" stroke="{c}" fill="none"/>'
def dot(x, y, r, c): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}"/>'
aqua = '#4ee0d0'; gold = '#ffc461'; dark = '#071c30'; ice = '#78c6ff'
def controls(id, title, labs):
    b = t(24, 33, title.upper(), 18, ice, 'start') + t(774, 33, 'SIM  /  STATE MONITOR', 13, aqua, 'end')
    for j, L in enumerate(labs):
        x = 20 + j % 3 * 255; y = 50 + j // 3 * 60
        b += box(x, y, 246, 51) + dot(x + 25, y + 25, 11, dark) + dot(x + 25, y + 25, 6, [aqua, gold, ice][j % 3]) + t(x + 46, y + 31, L.upper(), 14, 'white', 'start')
    svg(id + '-panel', 800, 188, b)
def support(id, name, kind, staff):
    b = t(20, 29, name.upper() + '   /   SITE PLAN', 16, ice, 'start')
    labs = ['Prize stock', 'Host', 'Target / display', 'Play line', 'Queue', 'Collect']
    for j, l in enumerate(labs):
        x = 25 + (j % 3) * 255; y = 48 + (j // 3) * 100
        b += box(x, y, 238, 63, '#183a55' if j < 3 else '#114451') + t(x + 119, y + 36, l, 16)
    b += line([(20, 129), (776, 129)], gold, 4) + t(400, 238, 'BACK   /   ' + str(staff) + ' STAFF           \u2022           FRONT   /   FLOW  \u2192', 13, aqua)
    svg(id + '-map', 800, 257, b)
def phases(total, items, weights):
    edges = [round(total * sum(weights[:j]) / sum(weights)) for j in range(len(items) + 1)]
    return [{'start': s, 'end': e, 'action': l} for s, e, l in zip(edges, edges[1:], items)]
def tab(title, ls, unit='min'):
    return f'\n### {title}\n\n| {unit} | Scene cue |\n|---|---|\n' + ''.join(f"| {e['start']}\u2013{e['end']} | {e['action']} |\n" for e in ls)
def diagram(id):
    return f'\n![Guest and crew layout](../svg/{id}-map.svg)\n\n![Fictional interface](../svg/{id}-panel.svg)\n'

GAMES_DROP_MODEL = 'midway-games.md'

def save_game(o, body, up, down, crew, tear, model):
    id = o['id']; o['setupMin'] = up; o['strikeMin'] = down; o['setupCrew'] = crew; o['strikeCrew'] = tear
    body += f"""
## From truck to midway

**Scene budget** \u00b7 {crew} people for {up} min in \u00b7 {tear} people for {down} min out. Elapsed game time, including staging. Each row is a visual transition between modeled states. Engineering work, safety checks and release to service take place off screen.
"""
    body += tab('Build montage', o['setup']) + tab('Strike montage', o['strike'])
    body += """
### Placement

""" + o['site'] + """ On approved grass, draw broad support pads, local ground impressions and a level floor independent of the terrain mesh. On hardstand, add rubber shadows and scuff decals. Ground approval is an external scene flag. If absent, show the transport state. No assumed soil capacity or slope tolerance.

A full 3D model of this game is part of the [Midway Games](""" + GAMES_DROP_MODEL + f""") drop \u2014 see the [3D viewer](../viewer.html?model=game-{model}).

[Site and power](../SITE.md) \u00b7 [Evidence and assumptions](../SOURCES.md) \u00b7 [Back to midway](../../README.md)
"""
    write('docs/pages/' + id + '.md', f"""# {o['name']}

![{o['alias']}](../art/{id}.webp)

**{o['alias']}** \u00b7 {o['category']} \u00b7 [Scene data](../data/{id}.json) \u00b7 [3D model](../viewer.html?model=game-{model})

> Fictional game profile. Timings, staffing, loads and controls are authored presets unless a source is explicitly named. Never use these scenes to operate, erect or approve equipment.

""" + body)
    write('docs/data/' + id + '.json', json.dumps(o, indent=1))


def main():
    new = json.load(open('tools/new-games-data.json'))
    cat = json.load(open('docs/catalog.json'))
    existing_ids = {c['id'] for c in cat}
    added = []
    for g in new:
        id = g['id']
        if id in existing_ids:
            raise SystemExit(f'id collision, aborting: {id}')
        tx, tries, dur, staff = g['tickets'], g['attempts'], g['dur'], g['staff']
        play, demo, kit, wear, color, model, name, alias = g['play'], g['demo'], g['kit'], g['wear'], g['color'], g['model'], g['name'], g['alias']
        o = dict(id=id, name=name, category='Games', alias=alias, tickets=tx)
        kw = .4
        up, down, crew = 40, 25, 2
        o.update(tickets=tx, attempts=tries, playSeconds=dur)
        labs = ['ticket check', 'round timer', 'turns left', 'result', 'reset scene', 'prize tier']
        desc = f"""{play}

**{tx} tickets** \u00b7 {tries} attempt(s) in a {dur} s turn \u00b7 {staff} host(s). Allow another {15 if dur < 60 else 30} s for turnover. Scores and tickets are relative game values.

### What makes it tricky

{demo} The demonstration uses the same equipment and rules as a guest. Show the winning condition before collecting tickets.

### Interaction

Queue at left, claim a free position and start the turn at the play line. At timeout, resolve the last action before the next round. Show the result, hand off any award to the right and restore the play surface. The host faces the line with stock behind. The target area is closed to guests between rounds."""
        light = 'a two-step border chase, steady play light and a three-second result pulse'
        plume = 'no combustion plume'
        build = 'Open the frontage and show ' + kit
        remove = 'Clear the last round and return loose props and stock to bins'
        support(id, name, 'Games', staff); controls(id, name, labs)
        o.update(staff=staff, showKW=kw, site='Reserve a serviced pitch with a firm frontage and a separate backstage access strip.', palette=color, light=light)
        o['setup'] = phases(up, ['Show the packed load at the reserved pitch.', build[0].upper() + build[1:] + '.', 'Reveal the dressed counter, crew and waiting marks.', 'Set the open state and reveal ' + light + '.'], [15, 42, 28, 15])
        o['strike'] = phases(down, ['Stop arrivals and clear the frontage.', remove[0].upper() + remove[1:] + '.', 'Transition to packed inventory for ' + kit + '.', 'Show an empty pitch with only surface marks.'], [15, 35, 35, 15])
        body = desc + f"""

## Art and service notes

- **Inventory** \u00b7 {kit}.
- **Palette** \u00b7 {color}. Show {light}.
- **Surface story** \u00b7 {wear}. Atmosphere cue \u2014 {plume}.
- **Sim demand** \u00b7 {kw:g} kW electric \u00b7 {staff} assigned during use. Controls below describe the simulation overlay even on unpowered props.
{diagram(id)}
"""
        save_game(o, body, up, down, crew, crew, model)
        cat.append({k: v for k, v in o.items() if k not in ['setup', 'strike', 'paths', 'motion', 'light', 'cycle']})
        added.append(id)
    write('docs/catalog.json', json.dumps(cat, indent=2))
    print('Added', len(added), 'games:', added)

if __name__ == '__main__':
    main()
