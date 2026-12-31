"""Satin Carousel v9 upgrade checks: run from repo root after tools/check.py.

Verifies:
 - docs/models/carousel.glb is the v9 model (not the old v5 file), matching
   the hash of the v9 drop's own deploy/models/carousel.glb.
 - carousel now has a real measured footprint in layout-core.js's MEASURED
   table (it previously had none and rendered as a ghost-box placeholder).
 - the new far-tier shared paint/UV atlas (docs/textures/*-far.webp +
   atlas-layout.json) exists, is meaningfully smaller than the full-res
   source art, and is documented.
 - the carousel's own page explains the v9 upgrade and the near/far choice.
 - the organ/busker exclusion from Midway Expansion v9 still holds (this
   upgrade must not un-exclude anything organ-specific).
"""
import hashlib, json, pathlib, sys

P = pathlib.Path
fails = []


def check(cond, msg):
    if not cond:
        fails.append(msg)


# 1. carousel.glb is the v9 model, confirmed by its known deploy sha256
# (recorded in the v9 drop's own old-hashes.json as a recognized hash).
KNOWN_V9_SHA256 = "9454330dc7a8debed896e52b27d94ab4dbc1a7fb67a73552eb5dcd7044bcdced"
glb = P("docs/models/carousel.glb")
check(glb.exists(), "docs/models/carousel.glb missing")
if glb.exists():
    actual = hashlib.sha256(glb.read_bytes()).hexdigest()
    check(actual == KNOWN_V9_SHA256,
          f"carousel.glb is not the v9 model (sha256 {actual}, expected {KNOWN_V9_SHA256})")
    check(glb.stat().st_size < 10_000_000,
          "carousel.glb looks uncompressed (expected the meshopt+webp deploy copy)")

# 2. Real measured footprint registered (not a ghost-box placeholder).
layout_js = P("docs/layout-core.js").read_text()
check('"carousel":{"x":16.12,"z":20.93' in layout_js,
      "layout-core.js MEASURED is missing carousel's real v9 footprint")

# 3. New far-tier shared atlas textures exist and are much smaller than the
# full-resolution near tier (1254x1254 PNG source, embedded in the GLB).
tex_dir = P("docs/textures")
for name in ["paintings", "scenes", "brocade"]:
    far = tex_dir / f"{name}-far.webp"
    check(far.exists(), f"missing far-tier atlas texture {far}")
    if far.exists():
        check(far.stat().st_size < 100_000,
              f"{far} is not meaningfully reduced for a far/mid-distance tier")
check((tex_dir / "atlas-layout.json").exists(), "missing docs/textures/atlas-layout.json")
check((tex_dir / "README.md").exists(), "missing docs/textures/README.md documenting the LOD split")
readme = (tex_dir / "README.md").read_text() if (tex_dir / "README.md").exists() else ""
check("near" in readme.lower() and "far" in readme.lower(),
      "docs/textures/README.md doesn't document the near/far tier choice")

# 4. The carousel page documents the upgrade and the atlas tiering.
page = P("docs/pages/carousel.md").read_text()
check("v9" in page.lower(), "carousel.md doesn't mention the v9 upgrade")
check("drum plinth" in page.lower() or "collar" in page.lower(),
      "carousel.md doesn't describe the new upright/plinth/collar geometry")
check("near" in page.lower() and "far" in page.lower(),
      "carousel.md doesn't document the near/far atlas tiers")

# 5. This upgrade must not un-exclude the still-excluded organ pieces.
for bad in ["docs/models/organ.glb", "docs/models/busker.glb",
            "docs/audio/selvage-serenade.mp3", "docs/organ-player.js"]:
    check(not P(bad).exists(), f"excluded organ asset leaked into repo: {bad}")
cat_text = P("docs/catalog.json").read_text().lower()
check('"organ"' not in cat_text, "catalog.json mentions organ id")
check("busker" not in cat_text, "catalog.json mentions busker")

if fails:
    print("FAILED", len(fails), "checks:")
    for f in fails:
        print(" -", f)
    sys.exit(1)
print("Satin Carousel v9 upgrade OK: model/footprint/atlas-LOD/docs verified, organ exclusion intact")
