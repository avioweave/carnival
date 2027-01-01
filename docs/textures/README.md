# Shared paint/UV atlas — near/far texture tiers

`paintings.png`, `scenes.png` and `brocade.png` (1254×1254 each) are the shared
painted atlas for the Satin Carousel's horses/sleigh/chariots, baked by the
v9 drop's own procedural generator (`createGround('carousel', ...)`).
The two band organs use their own wing and frieze artwork.

## Why two tiers

This repo's only prior near/far split (`docs/data/midway-games.json`'s
`farModel`/`farTriangles` fields, the `-far` suffix wired through
`layout-core.js`'s `modelUrlFor()`) is a GEOMETRY decimation for
close-up-gameplay-focus props that would otherwise ship too many triangles
for ambient/background placement. It has no texture-resolution component —
the near and far GLBs for a Midway Game both embed whatever resolution the
drop shipped.

The Satin Carousel is a different case: it's the SAME texture atlas reused
at two very different viewing distances —

- **Near (full 1254×1254, WebP, embedded in `docs/models/carousel.glb`)** —
  this ride itself, viewed close-up at rider proximity, where painting and
  brocade detail on the horses/seats/panels is actually visible.
- **Far (`paintings-far.webp` / `scenes-far.webp` / `brocade-far.webp`,
  256×256, ~25x smaller) — this repo's new addition** — available for distant
  views of the carousel. Generated
  from the same v9 drop source PNGs with a straight Lanczos downsample, no
  recrop (the UV rectangles in `atlas-layout.json`, copied alongside, stay
  valid at either resolution since it's the same square image just smaller).

No existing naming convention covered a texture-resolution tier (only a
geometry one), so this introduces one scoped to just this shared atlas,
using the same `-far` suffix style for consistency rather than a new scheme.

## Measured result: Midway Organs v13 ships a SEPARATE texture family

The Midway Organs v13 drop landed Selvage Serenade and Pocket Pleat. Its own
`textures/` folder does contain `paintings.png` and `scenes.png` at the same
1254×1254 resolution as this file's near tier — and a direct pixel
comparison (downsample to 256×256, Lanczos, compare against this repo's
`paintings-far.webp`/`scenes-far.webp`) confirms they are **the literal same
artwork** (mean per-channel difference ~7–8/255, consistent with WebP lossy
compression, not a different image).

However, the drop's own README documents that the organs' actual VISIBLE
paint — the trailer wings and frieze panels guests would see — uses a
**different, separate pair of files: `wings.png` and `frieze.png`** (also
1254×1254, with their own `-normal.png`/`-orm.png` maps), with four designs
(Roses/Lyre/Swallows/Windmill) that do not correspond to this atlas's tile
labels (Trumpet/Harp/Castle/Carousel, Swan/Peacock/Valley/..., Roses/
Diamonds/Stars/Wings). A pixel comparison of `wings.png` against this file's
`brocade-far.webp` shows a mean per-channel difference of ~66/255 — a
clearly different painted pattern, not the same art at a different crop.

**Conclusion:** `paintings.png`/`scenes.png` exist as shared, identical
assets in both drops (apparently carried along in the organ drop's texture
folder but not actually wired into the organ/busker materials), while the
actual organ wing/frieze paint is its own separate `wings.png`/`frieze.png`
family. Selvage Serenade and Pocket Pleat use their own textures directly
(as shipped in `deploy/models/organ.glb` and `deploy/models/busker.glb`) —
this repo's near/far LOD split stays scoped to the carousel's own artwork
and is not applied to the organ pieces, since there's no real reuse to
anchor it to.
