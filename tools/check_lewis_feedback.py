"""Lewis feedback batch checks: run from repo root after tools/check.py.

Covers the 2026-12-31 feedback items:
 1-3/5. Ripple Toss (bowls), Fortune Reel (fortune), Bushel Bounce (basket)
    and Water Warp (water) were real catalog/page entries with real 3D
    cross-links the whole time, but layout-core.js's MEASURED dict never
    got an entry for their own catalog id (only for the 3D model's own id,
    e.g. game-fish) -- so on the grounds/layout pages they silently fell
    back to a wireframe ghost-box placeholder instead of their real model.
    This checks the fix: MEASURED now has entries for all four, each
    pointing at the correct cross-linked model.
 4. Camera framing: re-rendering every Games-category id through
    tools/capture.html's auto-fit pixel analysis lands each one in the
    70-85% fill band already (verified separately, not re-asserted here
    since it needs a live render -- see the render run in the session
    notes). This file instead checks the staff-access documentation gap
    that auto-fit can't catch: every Games page must now state where the
    host/staff position is relative to the booth.
 6. Two real component extractions (register till, canopy flag trim) cut
    from baked nodes shared across multiple Food GLBs, landed as their own
    catalog/data/page/model with real measured footprints.
"""
import json, pathlib, re, sys

P = pathlib.Path
fails = []


def check(cond, msg):
    if not cond:
        fails.append(msg)


cat = json.loads(P("docs/catalog.json").read_text())
cat_ids = {c["id"] for c in cat}
layout_js = P("docs/layout-core.js").read_text()
viewer = P("docs/viewer.html").read_text()

# 1-3/5. Ripple Toss / Fortune Reel / Bushel Bounce / Water Warp are real,
# catalogued and now correctly registered for real 3D rendering in the
# layout, not a ghost-box placeholder.
CROSS_LINKS = {
    "bowls": ("Ripple Toss", "game-fish"),
    "fortune": ("Fortune Reel", "game-wheel"),
    "basket": ("Bushel Bounce", "game-bucket"),
    "water": ("Water Warp", "game-clown"),
}

# Every Games-category id with a real landed 3D model must have a MEASURED
# footprint keyed to its OWN catalog id (not just the model's id) or it
# falls back to a ghost-box placeholder on the grounds/layout pages. 25 of
# the 43 Midway Games ids (ridge, horse, star, ... ballrace) had a real
# model and viewer link but no MEASURED entry at all -- this was the
# biggest concrete cause behind "most games are hard to see"/look missing.
ALL_GAME_MODELS = {
    "rings": "game-rings", "darts": "game-darts", "ducks": "game-ducks",
    "hoops": "game-hoops", "bottles": "game-bottles", "hammer": "game-hammer",
    "ladder": "game-ladder", "roll": "game-roll", "cats": "game-cats",
    "dunk": "game-dunk", "claw": "game-claw", "moles": "game-moles",
    "fish": "game-magnet", "face": "game-face",
    "ridge": "game-rails", "horse": "game-horse", "star": "game-star",
    "milk": "game-milk", "dice": "game-dice", "derby": "game-derby",
    "cans": "game-cans", "lobster": "game-lobster", "bowling": "game-bowling",
    "gold": "game-gold", "frog": "game-frog", "tubes": "game-tubes",
    "goblet": "game-goblet", "pegs": "game-pegs", "mallard": "game-mallard",
    "football": "game-football", "soccer": "game-soccer", "baseball": "game-baseball",
    "bank": "game-bank", "blocks": "game-blocks", "pitch": "game-pitch",
    "poles": "game-poles", "bingo": "game-bingo", "pick": "game-pick",
    "ballrace": "game-ballrace",
}
for gid, model in ALL_GAME_MODELS.items():
    measured_section = layout_js.split("VIEWER_IDS")[0]
    check(f'"{gid}":{{' in measured_section,
          f"layout-core.js MEASURED is missing {gid} -> will render as a ghost-box "
          f"placeholder on the grounds/layout pages despite having a real {model} model")
for cid, (name, model) in CROSS_LINKS.items():
    check(cid in cat_ids, f"{cid} ({name}) missing from docs/catalog.json")
    page = P(f"docs/pages/{cid}.md")
    check(page.exists(), f"missing docs/pages/{cid}.md for {name}")
    if page.exists():
        text = page.read_text()
        check(f"viewer.html?model={model}" in text,
              f"{cid}.md doesn't link to its real 3D model ({model})")
    check(f'"{cid}":{{' in layout_js.split("VIEWER_IDS")[0],
          f"layout-core.js MEASURED is missing a real footprint for {cid} "
          f"({name}) -- it will render as a ghost-box placeholder")
    check(f'"model":"{model}"' in layout_js.split("VIEWER_IDS")[0].split(f'"{cid}":')[-1][:80],
          f"layout-core.js MEASURED[{cid!r}] doesn't point at {model}")
    check(f'"{model}"' in viewer, f"viewer.html missing option for {model}")

# 5. Water Warp specifically -- Lewis asked "are we sure we made this".
check("water" in cat_ids, "Water Warp (water) missing from catalog -- was NOT already made")

# 4. Every Games-category page documents a staff access point now.
games = [c for c in cat if c.get("category") == "Games"]
check(len(games) >= 43, f"expected at least 43 Games entries, found {len(games)}")
for g in games:
    gid = g["id"]
    page = P(f"docs/pages/{gid}.md")
    check(page.exists(), f"missing docs/pages/{gid}.md")
    if page.exists():
        text = page.read_text()
        check("## Staff access" in text,
              f"{gid}.md doesn't document a staff access point")
        check(re.search(r"viewer\.html\?model=[\w-]+\)", text),
              f"{gid}.md has no 3D model link")

# 6. register + bunting component extractions are real, landed ids.
for cid, model in [("register", "register"), ("bunting", "bunting")]:
    check(cid in cat_ids, f"{cid} missing from docs/catalog.json")
    check(P(f"docs/models/{model}.glb").exists(), f"docs/models/{model}.glb missing")
    check(P(f"docs/data/{cid}.json").exists(), f"missing docs/data/{cid}.json")
    check(P(f"docs/pages/{cid}.md").exists(), f"missing docs/pages/{cid}.md")
    check(P(f"docs/art/{cid}.webp").exists(), f"missing docs/art/{cid}.webp")
    check(f'"{model}"' in viewer, f"viewer.html missing option for {model}")
    check(f'"{cid}":{{' in layout_js.split("VIEWER_IDS")[0],
          f"layout-core.js MEASURED missing real footprint for {cid}")
    check(f'"{cid}"' in layout_js.split("VIEWER_IDS")[1], f"{cid} missing from VIEWER_IDS")
    page_text = P(f"docs/pages/{cid}.md").read_text()
    check("Asset-architecture note" in page_text,
          f"{cid}.md should document the real source-node extraction it came from")

if fails:
    print("FAILED", len(fails), "checks:")
    for f in fails:
        print(" -", f)
    sys.exit(1)
print("Lewis feedback batch OK:", len(CROSS_LINKS), "cross-links re-registered,",
      len(games), "Games pages carry a staff-access note, register/bunting landed")
