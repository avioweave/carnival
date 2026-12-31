"""Midway Organs v13 landing checks: run from repo root after tools/check.py.

Verifies the Midway Organs v13 drop's two previously-excluded attractions
(Selvage Serenade / organ, Pocket Pleat / busker) are now fully landed:
 - docs/models/organ.glb and docs/models/busker.glb are the drop's own
   deploy/models/ (Meshopt+WebP) compressed copies, matching every other
   ride's live-site convention -- confirmed by sha256, not just presence.
 - docs/audio/selvage-serenade.mp3 is landed alongside the trailer model.
 - Both have catalog entries, docs/data/<id>.json, docs/pages/<id>.md.
 - Both are wired into docs/viewer.html's model selector.
 - Both have real measured footprints in layout-core.js's MEASURED table
   and appear in VIEWER_IDS (not a ghost-box placeholder).
 - Both pages document the texture-sharing determination: wings.png/
   frieze.png is a SEPARATE family from the Satin Carousel's shared
   paintings.png/scenes.png/brocade.png atlas (confirmed by direct pixel
   comparison -- see docs/textures/README.md).
"""
import hashlib, json, pathlib, sys

P = pathlib.Path
fails = []


def check(cond, msg):
    if not cond:
        fails.append(msg)


# 1. Landed models are the drop's own deploy/models/ (Meshopt+WebP) copies.
KNOWN_SHA256 = {
    "organ": "a1b24d6e953823364c810be369cee85e81b5ebf4e9d6535aa1d7c5e76bde20a6",
    "busker": "90efe7ef2bc74356a9b624a85bd60f6f41f966f34edea59bef3a31312dd264c7",
}
for cid, expected in KNOWN_SHA256.items():
    glb = P(f"docs/models/{cid}.glb")
    check(glb.exists(), f"docs/models/{cid}.glb missing")
    if glb.exists():
        actual = hashlib.sha256(glb.read_bytes()).hexdigest()
        check(actual == expected,
              f"docs/models/{cid}.glb is not the v13 deploy build (sha256 {actual}, expected {expected})")
        check(glb.stat().st_size < 10_000_000,
              f"docs/models/{cid}.glb looks uncompressed (expected the meshopt+webp deploy copy)")

check(P("docs/audio/selvage-serenade.mp3").exists(), "docs/audio/selvage-serenade.mp3 missing")

# 2. Catalog + data + page files exist for both ids.
cat = json.loads(P("docs/catalog.json").read_text())
cat_ids = {c["id"] for c in cat}
for cid in ("organ", "busker"):
    check(cid in cat_ids, f"{cid} missing from docs/catalog.json")
    check(P(f"docs/data/{cid}.json").exists(), f"missing docs/data/{cid}.json")
    check(P(f"docs/pages/{cid}.md").exists(), f"missing docs/pages/{cid}.md")

# 3. Wired into the viewer's model selector.
viewer = P("docs/viewer.html").read_text()
for cid in ("organ", "busker"):
    check(f'value="{cid}"' in viewer, f'viewer.html missing option for {cid}')

# 4. Real measured footprints registered (not a ghost-box placeholder).
layout_js = P("docs/layout-core.js").read_text()
check('"organ":{"x":9.9,"z":4.44' in layout_js,
      "layout-core.js MEASURED is missing organ's real footprint")
check('"busker":{"x":1.72,"z":0.87' in layout_js,
      "layout-core.js MEASURED is missing busker's real footprint")
check('"organ"' in layout_js.split("VIEWER_IDS")[1], "organ missing from VIEWER_IDS")
check('"busker"' in layout_js.split("VIEWER_IDS")[1], "busker missing from VIEWER_IDS")

# 5. Pages document the texture-sharing determination (separate family from
# the carousel's shared atlas) rather than assuming reuse that isn't real.
for cid in ("organ", "busker"):
    page = P(f"docs/pages/{cid}.md").read_text().lower()
    check("wings.png" in page and "frieze.png" in page,
          f"{cid}.md doesn't document the wings/frieze paint set")
    check("separate" in page and "paintings.png" in page,
          f"{cid}.md doesn't document the texture-sharing determination vs. the carousel atlas")

# 6. Still-excluded README note is gone / replaced with a landing note.
readme = P("README.md").read_text()
check("Midway Organs v13" in readme, "README.md missing the Midway Organs v13 landing section")

if fails:
    print("FAILED", len(fails), "checks:")
    for f in fails:
        print(" -", f)
    sys.exit(1)
print("Midway Organs v13 landing OK: organ/busker models, catalog, viewer, layout-core.js and docs all verified")
