# AvioWeave Carnival

![AvioWeave Carnival](docs/cover.jpg)

A traveling show from road arrival to the last trailer out. Open **docs/index.html** (or the live GitHub Pages site) to search all 146 entries, select a place on a ride and play or scrub its boarding and exit paths. Choose an illustration to open its field card. All names are provisional nicknames, not final or trademark-cleared. Tickets express relative game value only.

[Ride index](docs/Rides.md) · [Games](docs/Games.md) · [Food](docs/Food.md) · [Grounds](docs/Grounds.md)

[Chain swing storyboard](docs/SWINGS.md) · [Midway plan and power](docs/SITE.md) · [Scene conventions](docs/SIM.md) · [Reference notes](docs/SOURCES.md) · [Catalog data](docs/catalog.json)

This is a visual design library for a simulator. Real machines vary. Numbers are authored game settings unless explicitly cited. No equipment instructions or certification are implied.


## Lewis feedback pass (2026-12-31)

Audited against Lewis's live-site feedback; see `tools/check_lewis_feedback.py`.

- **Ripple Toss / Fortune Reel / Bushel Bounce / Water Warp** ("ripple toss is missing", "fish bowls and ping pong balls", "fortune reel and bushel bounce") -- all four were real, catalogued pages with real 3D cross-links the whole session (`bowls.md`→`game-fish`, `fortune.md`→`game-wheel`, `basket.md`→`game-bucket`, `water.md`→`game-clown`). The actual regression: `docs/layout-core.js`'s `MEASURED` dict only had entries for the *3D model's* id, never for these four 2D profile ids themselves, so on the grounds/layout pages they fell back to a wireframe ghost-box placeholder instead of rendering their real model -- which is very likely what read as "missing" to Lewis browsing the site. Fixed: `MEASURED["bowls"]`, `["fortune"]`, `["basket"]` and `["water"]` now point at their real cross-linked models with real measured footprints.
- **Water Warp** -- confirmed it already exists (`water` id, "Water Warp", Games category) with a real cross-link to the Clown Splash 3D model. It was never missing; only the layout registration above was.
- **Camera framing** -- re-rendered all 43 Games-category ids through `tools/capture.html`'s pixel-space auto-fit; every one lands in the intended 70-85% fill band already (no ghost-box, no edge-clipping), so the auto-fit logic itself needed no change. What genuinely was missing: none of the 43 game pages stated where a staff member accesses/hosts the booth. Every `docs/pages/<game-id>.md` now has a "Staff access" section. Inspecting the GLBs directly (no `door`/`gate`-named node in any of the 43 game models) confirmed this is a real gap in the asset, not just the docs: these are single front-open booth shells with no modeled rear door, so staff access is "the open back of the canopy," documented as such rather than invented.
- **Asset componentization** (food/condiments/heating/menus/prizes/flags/game-components as reusable objects) -- `condiments`, `balloon-cart` and `twist` were already landed as standalone reusable Grounds models in an earlier drop. This pass adds two more real extractions, confirmed by node inspection (not invented): `register` (Order Till) cut from the identically-named `Register` node baked into 11 separate Food GLBs, and `bunting` (Canopy Flag Trim) cut from the `Flag0`/`Flag1` nodes baked into `food-pizza.glb` (the same pattern recurs in `food-dogs`, `food-fries`, `food-funnel`, `food-skewers`). Genuine limitation, not faked: heating/prep equipment (e.g. `food-grill.glb`'s `grill_*` nodes) and the food items themselves are a single fused mesh per stall with no separable sub-node: they can't be cleanly split without rebuilding geometry. Individual game components (balls, fishbowls, rods) are almost all fused the same way -- four exceptions do have their own separable node (`baseball_ball`, `football_ball`, `hoops_ball`, `soccer_ball`, and `game-pick`'s `Prize`) but were not extracted in this pass; flagged here for a future drop.

## Midway Expansion v9 (latest drop)


Lands the ticket/pass/raffle print system, the face-paint and balloon-twist contact-sheet
binders, new equipment (a runabout vehicle with matching utility trailer, a token-spool payment
collector, height-measurement signage, ATMs, PA system, ticket kiosk and placard, gate/notice
signage, a connecting game trailer and a restock trolley), and real 3D models for 18 previously
data-only Food and Games cards (Candy Bolt, Kettle Knot, pizza/fries/funnel-cake/apple/corn/
skewers/smoke carts, Painted Patch, Plush Picker, Hook and Line, Splash Stitch, Patch Cats, Loose
Ladder and Bell Pull), replacing their placeholder illustrations with real renders.

- **[Ticket press](docs/admissions/index.html)** — tint paper and ink independently, export
  transparent ink, choose Illustrated/Stars/Block print styles across paper-strip, paper-book,
  paper-roll, paper-pass and paper-raffle. See them in the [3D viewer](docs/viewer.html).
- **[Face paint & balloon-twist binders](docs/designs/index.html)** — 48 face-paint samples and 32
  balloon-sculpture samples as contact sheets (original generated art).
- **Equipment** — [Midway runabout](docs/pages/golf-cart.md),
  [utility trailer](docs/pages/utility-trailer.md), [Token Spool](docs/pages/token.md),
  [Measure Up height signage](docs/pages/height-check.md), plus ATMs, PA, ticket kiosk/placard,
  gate/notice signage, connecting game trailer and restock trolley — 21 new Grounds cards in all.

The two portable band organs shipped separately in Midway Organs v13. The checks in
`tools/check_midway9.py` now verify that both appear in the catalog and viewer.

### Satin Carousel v9 upgrade

The v9 drop's own `install.mjs` refused to land the carousel automatically: its upgrade path only
overwrites `docs/models/carousel.glb` when the file currently live in the target checkout hashes to
one of a small list of known v1–v8 hashes recorded in the drop's `old-hashes.json`. The live v5
carousel's actual sha256 wasn't in that list, so `install.mjs --upgrade` threw `Would overwrite a
different model` even with `--upgrade` passed — a deliberate safety check against clobbering an
unexpected file, not a sign of an actual conflict. Lewis confirmed this is the intended v9 upgrade
(new drum-plinth/collar upright geometry, updated chariots and refreshed artwork per `Organs.md`'s
own "Satin Carousel" section), so it was landed by hand instead of through the installer:

- The previous v5 `docs/models/carousel.glb`, `docs/data/carousel.json`, `docs/pages/carousel.md`
  and `docs/art/carousel.webp` were backed up to `.midway-backup-<timestamp>/` (same naming/shape
  as `install.mjs --apply`'s own backup folder) before anything was overwritten.
- `docs/models/carousel.glb` now ships the v9 model (meshopt + WebP, matching the drop's own
  `deploy/models/carousel.glb`); `docs/art/carousel.webp` was re-rendered from the real v9 geometry.
- The ride's real measured 16.12 × 20.93 m footprint is now registered in `layout-core.js`'s
  `MEASURED` table (it previously had none, so it rendered as a ghost-box placeholder in the
  sitewide grounds layout despite already having a v5 model).
- See [docs/pages/carousel.md](docs/pages/carousel.md) for the geometry changes, and
  [docs/textures/README.md](docs/textures/README.md) for the near/far texture-resolution split
  added for the shared paint/UV atlas — it was sized anticipating organ-piece reuse, though the
  Midway Organs v13 drop below turned out to ship its own separate `wings.png`/`frieze.png` family
  instead, so this near/far split stays scoped to the carousel's own artwork.

### Midway Organs v13 (latest drop) — Selvage Serenade and Pocket Pleat land

The Midway Organs v13 drop is the finished, tested two-organ system Lewis held back from v9: both
attractions are now un-excluded, catalogued, wired into the viewer and live.

- **[Selvage Serenade](docs/pages/organ.md)** — the trailer-mounted band organ. Procedural
  2/3/4/5-bay display builder (seed/drive/bays/ranks/bassWood params), six independent trailer
  `Open` clips (hatches, crew door, apron, skirts), `Activity`/`ServiceRoll` animation and an
  extras-based `Stopper_N` system.
- **[Pocket Pleat](docs/pages/busker.md)** — the cart-mounted roll organ. 17-pipe front rank,
  `OpenWingLeft`/`OpenWingRight`/`StowCover` clips, the same extras-based stopper system, and a
  20-port tracker bar.
- Both share a four-design painted enamel set (Roses/Lyre/Swallows/Windmill) across `wings.png` and
  `frieze.png` base color/normal/ORM maps — **a texture family separate from the Satin Carousel's
  `paintings.png`/`scenes.png`/`brocade.png` atlas**, confirmed by direct pixel comparison (see
  [docs/textures/README.md](docs/textures/README.md)). The carousel's near/far LOD tier is not
  reused here; these two ship their own `deploy/models/` Meshopt+WebP compressed copies in
  `docs/models/organ.glb` and `docs/models/busker.glb`, matching every other ride's convention.
- `docs/audio/selvage-serenade.mp3` is landed alongside the trailer model.
- The drop's own self-checks (`case-check.js`, `tracker-check.js`, `verify.js`) all pass against
  the landed models — see [docs/pages/organ.md](docs/pages/organ.md) and
  [docs/pages/busker.md](docs/pages/busker.md) for the measured results.
- `tools/check_midway9.py`'s organ/busker assertion is flipped from "must be absent" to "must be
  present and wired in"; a new `tools/check_organs_v13.py` verifies the landed models, catalog
  entries, viewer options, `layout-core.js` footprints and page documentation.

## Rides

| | | |
|---|---|---|
| [![Sky Stitch](docs/art/sky-stitch.webp)](docs/pages/sky-stitch.md)<br>**[Sky Stitch](docs/pages/sky-stitch.md)**<br>chain swings | [![Roulette Rosette](docs/art/roulette.webp)](docs/pages/roulette.md)<br>**[Roulette Rosette](docs/pages/roulette.md)**<br>Casino variant | [![Coil Twist](docs/art/coil.webp)](docs/pages/coil.md)<br>**[Coil Twist](docs/pages/coil.md)**<br>Cobra family |
| [![Egg Whisk](docs/art/egg.webp)](docs/pages/egg.md)<br>**[Egg Whisk](docs/pages/egg.md)**<br>egg scrambler | [![Loop Stitch](docs/art/loop.webp)](docs/pages/loop.md)<br>**[Loop Stitch](docs/pages/loop.md)**<br>Zipper | [![Bobbin Wheel](docs/art/wheel.webp)](docs/pages/wheel.md)<br>**[Bobbin Wheel](docs/pages/wheel.md)**<br>Ferris wheel |
| [![Shuttle Ship](docs/art/ship.webp)](docs/pages/ship.md)<br>**[Shuttle Ship](docs/pages/ship.md)**<br>pirate ship | [![Satin Carousel](docs/art/carousel.webp)](docs/pages/carousel.md)<br>**[Satin Carousel](docs/pages/carousel.md)**<br>merry-go-round | [![Dragon Thread](docs/art/dragon.webp)](docs/pages/dragon.md)<br>**[Dragon Thread](docs/pages/dragon.md)**<br>kiddie coaster |
| [![Crooked Hem](docs/art/funhouse.webp)](docs/pages/funhouse.md)<br>**[Crooked Hem](docs/pages/funhouse.md)**<br>fun house | [![Bobbin Bay](docs/art/boats.webp)](docs/pages/boats.md)<br>**[Bobbin Bay](docs/pages/boats.md)**<br>dry boats | [![Flying Shuttles](docs/art/planes.webp)](docs/pages/planes.md)<br>**[Flying Shuttles](docs/pages/planes.md)**<br>flying planes |
| [![Bumper Binding](docs/art/dodgems.webp)](docs/pages/dodgems.md)<br>**[Bumper Binding](docs/pages/dodgems.md)**<br>bumper cars | [![Tumbling Thimble](docs/art/tilt.webp)](docs/pages/tilt.md)<br>**[Tumbling Thimble](docs/pages/tilt.md)**<br>tilting tubs | [![Porcelain Purl](docs/art/cups.webp)](docs/pages/cups.md)<br>**[Porcelain Purl](docs/pages/cups.md)**<br>tea cups |
| [![Spool Express](docs/art/train.webp)](docs/pages/train.md)<br>**[Spool Express](docs/pages/train.md)**<br>miniature railway | [![Ribbon Rapids](docs/art/slide.webp)](docs/pages/slide.md)<br>**[Ribbon Rapids](docs/pages/slide.md)**<br>super slide | [![Orbit Overlock](docs/art/saucer.webp)](docs/pages/saucer.md)<br>**[Orbit Overlock](docs/pages/saucer.md)**<br>enclosed rotor |
| [![Upright Reel](docs/art/rotor.webp)](docs/pages/rotor.md)<br>**[Upright Reel](docs/pages/rotor.md)**<br>open rotor | [![Dropped Stitch](docs/art/drop.webp)](docs/pages/drop.md)<br>**[Dropped Stitch](docs/pages/drop.md)**<br>drop tower | [![Rhythm Seam](docs/art/music.webp)](docs/pages/music.md)<br>**[Rhythm Seam](docs/pages/music.md)**<br>music express |
| [![Loom Lift](docs/art/carpet.webp)](docs/pages/carpet.md)<br>**[Loom Lift](docs/pages/carpet.md)**<br>magic carpet | [![Shuttle Storm](docs/art/pendulum.webp)](docs/pages/pendulum.md)<br>**[Shuttle Storm](docs/pages/pendulum.md)**<br>spinning pendulum | [![Ghost Thread](docs/art/ghost.webp)](docs/pages/ghost.md)<br>**[Ghost Thread](docs/pages/ghost.md)**<br>ghost train |
| [![Mirror Weave](docs/art/maze.webp)](docs/pages/maze.md)<br>**[Mirror Weave](docs/pages/maze.md)**<br>glass house | [![Pillow Patch](docs/art/bounce.webp)](docs/pages/bounce.md)<br>**[Pillow Patch](docs/pages/bounce.md)**<br>bounce house | [![Hemline Highway](docs/art/convoy.webp)](docs/pages/convoy.md)<br>**[Hemline Highway](docs/pages/convoy.md)**<br>kiddie convoy |
| [![Parasol Stitch](docs/art/chutes.webp)](docs/pages/chutes.md)<br>**[Parasol Stitch](docs/pages/chutes.md)**<br>paratrooper | [![Eight Ply](docs/art/octopus.webp)](docs/pages/octopus.md)<br>**[Eight Ply](docs/pages/octopus.md)**<br>octopus | [![Double Bobbin](docs/art/double.webp)](docs/pages/double.md)<br>**[Double Bobbin](docs/pages/double.md)**<br>double wheel |
| [![Sky Spindle](docs/art/tower.webp)](docs/pages/tower.md)<br>**[Sky Spindle](docs/pages/tower.md)**<br>tower swings | [![Cross Stitch](docs/art/hammers.webp)](docs/pages/hammers.md)<br>**[Cross Stitch](docs/pages/hammers.md)**<br>twin hammers | [![Rolling Eyelet](docs/art/rock.webp)](docs/pages/rock.md)<br>**[Rolling Eyelet](docs/pages/rock.md)**<br>rocking cage wheel |
| [![Continuous Loop](docs/art/ring.webp)](docs/pages/ring.md)<br>**[Continuous Loop](docs/pages/ring.md)**<br>ring coaster | [![Mouse Tail](docs/art/mouse.webp)](docs/pages/mouse.md)<br>**[Mouse Tail](docs/pages/mouse.md)**<br>wild mouse | [![Waterfall Weft](docs/art/flume.webp)](docs/pages/flume.md)<br>**[Waterfall Weft](docs/pages/flume.md)**<br>portable flume |
| [![Grand Bobbin](docs/art/grand-bobbin.webp)](docs/pages/grand-bobbin.md)<br>**[Grand Bobbin](docs/pages/grand-bobbin.md)**<br>Grand wheel |  |  |

## Games

| | | |
|---|---|---|
| [![Ring Around the Spool](docs/art/rings.webp)](docs/pages/rings.md)<br>**[Ring Around the Spool](docs/pages/rings.md)**<br>ring toss | [![Pin Cushion](docs/art/darts.webp)](docs/pages/darts.md)<br>**[Pin Cushion](docs/pages/darts.md)**<br>balloon darts | [![Water Warp](docs/art/water.webp)](docs/pages/water.md)<br>**[Water Warp](docs/pages/water.md)**<br>water gun race |
| [![Lucky Duck Stitch](docs/art/ducks.webp)](docs/pages/ducks.md)<br>**[Lucky Duck Stitch](docs/pages/ducks.md)**<br>duck pond | [![Hoop Hem](docs/art/hoops.webp)](docs/pages/hoops.md)<br>**[Hoop Hem](docs/pages/hoops.md)**<br>basketball toss | [![Topple the Bobbins](docs/art/bottles.webp)](docs/pages/bottles.md)<br>**[Topple the Bobbins](docs/pages/bottles.md)**<br>milk bottle knockdown |
| [![Bell Pull](docs/art/hammer.webp)](docs/pages/hammer.md)<br>**[Bell Pull](docs/pages/hammer.md)**<br>high striker | [![Loose Ladder](docs/art/ladder.webp)](docs/pages/ladder.md)<br>**[Loose Ladder](docs/pages/ladder.md)**<br>rope ladder climb | [![Roll the Bobbin](docs/art/roll.webp)](docs/pages/roll.md)<br>**[Roll the Bobbin](docs/pages/roll.md)**<br>alley roller |
| [![Ripple Toss](docs/art/bowls.webp)](docs/pages/bowls.md)<br>**[Ripple Toss](docs/pages/bowls.md)**<br>fishbowl toss | [![Patch Cats](docs/art/cats.webp)](docs/pages/cats.md)<br>**[Patch Cats](docs/pages/cats.md)**<br>knock down cats | [![Bushel Bounce](docs/art/basket.webp)](docs/pages/basket.md)<br>**[Bushel Bounce](docs/pages/basket.md)**<br>bushel basket toss |
| [![Splash Stitch](docs/art/dunk.webp)](docs/pages/dunk.md)<br>**[Splash Stitch](docs/pages/dunk.md)**<br>dunk tank | [![Fortune Reel](docs/art/fortune.webp)](docs/pages/fortune.md)<br>**[Fortune Reel](docs/pages/fortune.md)**<br>prize wheel | [![Plush Picker](docs/art/claw.webp)](docs/pages/claw.md)<br>**[Plush Picker](docs/pages/claw.md)**<br>claw crane |
| [![Mending Mallets](docs/art/moles.webp)](docs/pages/moles.md)<br>**[Mending Mallets](docs/pages/moles.md)**<br>pop-up target game | [![Hook and Line](docs/art/fish.webp)](docs/pages/fish.md)<br>**[Hook and Line](docs/pages/fish.md)**<br>magnetic fishing | [![Painted Patch](docs/art/face.webp)](docs/pages/face.md)<br>**[Painted Patch](docs/pages/face.md)**<br>face painting |
| [![Roll the Ridge](docs/art/ridge.webp)](docs/pages/ridge.md)<br>**[Roll the Ridge](docs/pages/ridge.md)**<br>bowling hump roll | [![Pick a Pony](docs/art/horse.webp)](docs/pages/horse.md)<br>**[Pick a Pony](docs/pages/horse.md)**<br>pony color race | [![Red Star](docs/art/star.webp)](docs/pages/star.md)<br>**[Red Star](docs/pages/star.md)**<br>clear the red star |
| [![Milk Can Toss](docs/art/milk.webp)](docs/pages/milk.md)<br>**[Milk Can Toss](docs/pages/milk.md)**<br>ball through the can | [![Lucky Dice](docs/art/dice.webp)](docs/pages/dice.md)<br>**[Lucky Dice](docs/pages/dice.md)**<br>felt tray dice roll | [![Rolling Derby](docs/art/derby.webp)](docs/pages/derby.md)<br>**[Rolling Derby](docs/pages/derby.md)**<br>ball roll horse race |
| [![Tin Can Alley](docs/art/cans.webp)](docs/pages/cans.md)<br>**[Tin Can Alley](docs/pages/cans.md)**<br>beanbag can toss | [![Lobster Launch](docs/art/lobster.webp)](docs/pages/lobster.md)<br>**[Lobster Launch](docs/pages/lobster.md)**<br>paddle flip lobster | [![Five Pin Roll](docs/art/bowling.webp)](docs/pages/bowling.md)<br>**[Five Pin Roll](docs/pages/bowling.md)**<br>short lane pin roll |
| [![Gold Pan](docs/art/gold.webp)](docs/pages/gold.md)<br>**[Gold Pan](docs/pages/gold.md)**<br>gravel scoop pick | [![Flying Frogs](docs/art/frog.webp)](docs/pages/frog.md)<br>**[Flying Frogs](docs/pages/frog.md)**<br>paddle flip frog | [![Tube Toss](docs/art/tubes.webp)](docs/pages/tubes.md)<br>**[Tube Toss](docs/pages/tubes.md)**<br>honeycomb ball toss |
| [![Goblet Pitch](docs/art/goblet.webp)](docs/pages/goblet.md)<br>**[Goblet Pitch](docs/pages/goblet.md)**<br>ball into goblets | [![Peg Drop](docs/art/pegs.webp)](docs/pages/pegs.md)<br>**[Peg Drop](docs/pages/pegs.md)**<br>peg board puck drop | [![Duck Gallery](docs/art/mallard.webp)](docs/pages/mallard.md)<br>**[Duck Gallery](docs/pages/mallard.md)**<br>moving duck shooting gallery |
| [![Touchdown](docs/art/football.webp)](docs/pages/football.md)<br>**[Touchdown](docs/pages/football.md)**<br>football hoop throw | [![Goal Kick](docs/art/soccer.webp)](docs/pages/soccer.md)<br>**[Goal Kick](docs/pages/soccer.md)**<br>corner goal kick | [![Strike Zone](docs/art/baseball.webp)](docs/pages/baseball.md)<br>**[Strike Zone](docs/pages/baseball.md)**<br>catcher strike throw |
| [![Bank Shot](docs/art/bank.webp)](docs/pages/bank.md)<br>**[Bank Shot](docs/pages/bank.md)**<br>bank board ball toss | [![Blockbuster](docs/art/blocks.webp)](docs/pages/blocks.md)<br>**[Blockbuster](docs/pages/blocks.md)**<br>pedestal block clear | [![Plate Pitch](docs/art/pitch.webp)](docs/pages/pitch.md)<br>**[Plate Pitch](docs/pages/pitch.md)**<br>token onto raised dish |
| [![Hoop the Post](docs/art/poles.webp)](docs/pages/poles.md)<br>**[Hoop the Post](docs/pages/poles.md)**<br>rope hoop over posts | [![Ball Bingo](docs/art/bingo.webp)](docs/pages/bingo.md)<br>**[Ball Bingo](docs/pages/bingo.md)**<br>rolling ball bingo grid | [![String Pull](docs/art/pick.webp)](docs/pages/pick.md)<br>**[String Pull](docs/pages/pick.md)**<br>mystery string pull |
| [![Balloon Blast](docs/art/ballrace.webp)](docs/pages/ballrace.md)<br>**[Balloon Blast](docs/pages/ballrace.md)**<br>water gun balloon race |  |  |

## Food

| | | |
|---|---|---|
| [![Lace Cakes](docs/art/funnel.webp)](docs/pages/funnel.md)<br>**[Lace Cakes](docs/pages/funnel.md)**<br>funnel cake trailer | [![Stick Stitch](docs/art/dogs.webp)](docs/pages/dogs.md)<br>**[Stick Stitch](docs/pages/dogs.md)**<br>corn dog stand | [![Candy Floss](docs/art/floss.webp)](docs/pages/floss.md)<br>**[Candy Floss](docs/pages/floss.md)**<br>cotton candy cart |
| [![Poplin Pops](docs/art/pop.webp)](docs/pages/pop.md)<br>**[Poplin Pops](docs/pages/pop.md)**<br>popcorn wagon | [![Lemon Loop](docs/art/lemon.webp)](docs/pages/lemon.md)<br>**[Lemon Loop](docs/pages/lemon.md)**<br>fresh lemonade kiosk | [![Ruby Bobbins](docs/art/apples.webp)](docs/pages/apples.md)<br>**[Ruby Bobbins](docs/pages/apples.md)**<br>candy apple display |
| [![Pie Chart](docs/art/pizza.webp)](docs/pages/pizza.md)<br>**[Pie Chart](docs/pages/pizza.md)**<br>pizza truck | [![Sausage Seam](docs/art/grill.webp)](docs/pages/grill.md)<br>**[Sausage Seam](docs/pages/grill.md)**<br>sausage and peppers grill | [![Soft Spiral](docs/art/cream.webp)](docs/pages/cream.md)<br>**[Soft Spiral](docs/pages/cream.md)**<br>soft serve van |
| [![Golden Fringe](docs/art/fries.webp)](docs/pages/fries.md)<br>**[Golden Fringe](docs/pages/fries.md)**<br>fries truck | [![Kettle Knot](docs/art/kettle.webp)](docs/pages/kettle.md)<br>**[Kettle Knot](docs/pages/kettle.md)**<br>kettle corn tent | [![Frost Fringe](docs/art/ice.webp)](docs/pages/ice.md)<br>**[Frost Fringe](docs/pages/ice.md)**<br>shaved ice and slush |
| [![Smoky Selvage](docs/art/smoke.webp)](docs/pages/smoke.md)<br>**[Smoky Selvage](docs/pages/smoke.md)**<br>barbecue pit trailer | [![Threaded Grill](docs/art/skewers.webp)](docs/pages/skewers.md)<br>**[Threaded Grill](docs/pages/skewers.md)**<br>kebab stand | [![Salt Knot](docs/art/pretzel.webp)](docs/pages/pretzel.md)<br>**[Salt Knot](docs/pages/pretzel.md)**<br>pretzel cart |
| [![Silk Spool](docs/art/corn.webp)](docs/pages/corn.md)<br>**[Silk Spool](docs/pages/corn.md)**<br>roasted corn booth | [![Velvet Fold](docs/art/ear.webp)](docs/pages/ear.md)<br>**[Velvet Fold](docs/pages/ear.md)**<br>elephant ear trailer | [![Candy Bolt](docs/art/fudge.webp)](docs/pages/fudge.md)<br>**[Candy Bolt](docs/pages/fudge.md)**<br>fudge and caramel corn counter |
| [![Griddle Seam](docs/art/griddle.webp)](docs/pages/griddle.md)<br>**[Griddle Seam](docs/pages/griddle.md)**<br>hot dog pushcart | [![Copper Spool](docs/art/nuts.webp)](docs/pages/nuts.md)<br>**[Copper Spool](docs/pages/nuts.md)**<br>roasted nuts pushcart | [![Shell Knot](docs/art/peanuts.webp)](docs/pages/peanuts.md)<br>**[Shell Knot](docs/pages/peanuts.md)**<br>boiled peanuts stand |
| [![Brine Fold](docs/art/barrel.webp)](docs/pages/barrel.md)<br>**[Brine Fold](docs/pages/barrel.md)**<br>dill pickle barrel | [![Dill Loop](docs/art/dill.webp)](docs/pages/dill.md)<br>**[Dill Loop](docs/pages/dill.md)**<br>pickle stand |  |

## Grounds

| | | |
|---|---|---|
| [![Ticket Loom](docs/art/tickets.webp)](docs/pages/tickets.md)<br>**[Ticket Loom](docs/pages/tickets.md)**<br>ticket wagon | [![Welcome Warp](docs/art/arch.webp)](docs/pages/arch.md)<br>**[Welcome Warp](docs/pages/arch.md)**<br>entry arch | [![Queue Quilt](docs/art/rails.webp)](docs/pages/rails.md)<br>**[Queue Quilt](docs/pages/rails.md)**<br>switchbacks and gates |
| [![Power Bobbin](docs/art/diesel.webp)](docs/pages/diesel.md)<br>**[Power Bobbin](docs/pages/diesel.md)**<br>diesel generator trailer | [![Cable Hem](docs/art/crossing.webp)](docs/pages/crossing.md)<br>**[Cable Hem](docs/pages/crossing.md)**<br>feeder crossing and cable ramp | [![Current Quilt](docs/art/distro.webp)](docs/pages/distro.md)<br>**[Current Quilt](docs/pages/distro.md)**<br>power distribution enclosure |
| [![Light Spindle](docs/art/lights.webp)](docs/pages/lights.md)<br>**[Light Spindle](docs/pages/lights.md)**<br>portable light tower | [![Water Shuttle](docs/art/water-tank.webp)](docs/pages/water-tank.md)<br>**[Water Shuttle](docs/pages/water-tank.md)**<br>water delivery tanker | [![Comfort Row](docs/art/toilets.webp)](docs/pages/toilets.md)<br>**[Comfort Row](docs/pages/toilets.md)**<br>portable toilets and wash point |
| [![Care Patch](docs/art/aid.webp)](docs/pages/aid.md)<br>**[Care Patch](docs/pages/aid.md)**<br>first aid and reunion tent | [![Table Weave](docs/art/dining.webp)](docs/pages/dining.md)<br>**[Table Weave](docs/pages/dining.md)**<br>picnic canopy | [![Tidy Thread](docs/art/trash.webp)](docs/pages/trash.md)<br>**[Tidy Thread](docs/pages/trash.md)**<br>refuse and recycling stations |
| [![Long Spool](docs/art/haul.webp)](docs/pages/haul.md)<br>**[Long Spool](docs/pages/haul.md)**<br>road tractor and folded ride | [![Sleeper Stitch](docs/art/bunk.webp)](docs/pages/bunk.md)<br>**[Sleeper Stitch](docs/pages/bunk.md)**<br>crew bunkhouse | [![Mending Van](docs/art/shop.webp)](docs/pages/shop.md)<br>**[Mending Van](docs/pages/shop.md)**<br>mobile workshop |
| [![Prize Pantry](docs/art/stock.webp)](docs/pages/stock.md)<br>**[Prize Pantry](docs/pages/stock.md)**<br>prize stock trailer | [![Control Thimble](docs/art/operator.webp)](docs/pages/operator.md)<br>**[Control Thimble](docs/pages/operator.md)**<br>operator kiosk | [![Chain Cradle](docs/art/chain-cart.webp)](docs/pages/chain-cart.md)<br>**[Chain Cradle](docs/pages/chain-cart.md)**<br>swing seat staging and chain racks |
| [![Ticket Thimble](docs/art/ticket-single.webp)](docs/pages/ticket-single.md)<br>**[Ticket Thimble](docs/pages/ticket-single.md)**<br>single clerk ticket kiosk | [![Cash Stitch](docs/art/atm.webp)](docs/pages/atm.md)<br>**[Cash Stitch](docs/pages/atm.md)**<br>standalone ATM | [![Pocket Change](docs/art/atm-hood.webp)](docs/pages/atm-hood.md)<br>**[Pocket Change](docs/pages/atm-hood.md)**<br>sheltered ATM |
| [![Double Draw](docs/art/atm-duo.webp)](docs/pages/atm-duo.md)<br>**[Double Draw](docs/pages/atm-duo.md)**<br>twin ATM trailer | [![Thread Finder](docs/art/waypost.webp)](docs/pages/waypost.md)<br>**[Thread Finder](docs/pages/waypost.md)**<br>midway directions | [![Spool Runner](docs/art/restock.webp)](docs/pages/restock.md)<br>**[Spool Runner](docs/pages/restock.md)**<br>restock trolley |
| [![Calling Thread](docs/art/pa.webp)](docs/pages/pa.md)<br>**[Calling Thread](docs/pages/pa.md)**<br>public address horns | [![Token Spool](docs/art/token.webp)](docs/pages/token.md)<br>**[Token Spool](docs/pages/token.md)**<br>bill and card token changer | [![Ticket placard](docs/art/ticket-board.webp)](docs/pages/ticket-board.md)<br>**[Ticket placard](docs/pages/ticket-board.md)**<br>Ticket placard |
| [![Entrance and exit](docs/art/gate-sign.webp)](docs/pages/gate-sign.md)<br>**[Entrance and exit](docs/pages/gate-sign.md)**<br>Entrance and exit | [![Ride notice](docs/art/waiver.webp)](docs/pages/waiver.md)<br>**[Ride notice](docs/pages/waiver.md)**<br>Ride notice | [![Ride warning](docs/art/warning.webp)](docs/pages/warning.md)<br>**[Ride warning](docs/pages/warning.md)**<br>Ride warning |
| [![Employees only](docs/art/staff.webp)](docs/pages/staff.md)<br>**[Employees only](docs/pages/staff.md)**<br>Employees only | [![Midway runabout](docs/art/golf-cart.webp)](docs/pages/golf-cart.md)<br>**[Midway runabout](docs/pages/golf-cart.md)**<br>Midway runabout | [![Utility trailer](docs/art/utility-trailer.webp)](docs/pages/utility-trailer.md)<br>**[Utility trailer](docs/pages/utility-trailer.md)**<br>Utility trailer |
| [![Connecting game trailer](docs/art/game-trailer.webp)](docs/pages/game-trailer.md)<br>**[Connecting game trailer](docs/pages/game-trailer.md)**<br>Connecting game trailer | [![Town Crier](docs/art/pa-pole.webp)](docs/pages/pa-pole.md)<br>**[Town Crier](docs/pages/pa-pole.md)**<br>pole-mounted public address array | [![Measure Up](docs/art/height-check.webp)](docs/pages/height-check.md)<br>**[Measure Up](docs/pages/height-check.md)**<br>minimum height sign |
| [![Finishing Touches](docs/art/condiments.webp)](docs/pages/condiments.md)<br>**[Finishing Touches](docs/pages/condiments.md)**<br>condiment station | [![Balloon Bouquet](docs/art/balloon-cart.webp)](docs/pages/balloon-cart.md)<br>**[Balloon Bouquet](docs/pages/balloon-cart.md)**<br>balloon vendor | [![Twist & Tie](docs/art/twist.webp)](docs/pages/twist.md)<br>**[Twist & Tie](docs/pages/twist.md)**<br>balloon artist tent |
| [![Selvage Serenade](docs/art/organ.webp)](docs/pages/organ.md)<br>**[Selvage Serenade](docs/pages/organ.md)**<br>trailer-mounted band organ | [![Pocket Pleat](docs/art/busker.webp)](docs/pages/busker.md)<br>**[Pocket Pleat](docs/pages/busker.md)**<br>cart-mounted roll organ | [![Order Till](docs/art/register.webp)](docs/pages/register.md)<br>**[Order Till](docs/pages/register.md)**<br>point-of-sale till |
| [![Canopy Flag Trim](docs/art/bunting.webp)](docs/pages/bunting.md)<br>**[Canopy Flag Trim](docs/pages/bunting.md)**<br>scalloped pennant valance |  |  |

## Known gaps / follow-ups (from Lewis's review of the Midway v9/v13 drops)

- **Game booths don't yet share a common trailer base.** The 7 game-booth models landed in
  Midway v9 (Patch Cats, Plush Picker, Splash Stitch, Painted Patch, Hook and Line, Loose Ladder,
  Bell Pull) are each their own free-standing structure with no chassis at all — no steps, no
  doors, no wheels, no tow hitch. The separate **[Connecting game trailer](docs/pages/game-trailer.md)**
  Grounds item (`docs/models/game-trailer.glb`) is the only piece in the repo with that kind of
  trailer base, and it's a standalone equipment card, not something the game booths build on.
  Checked both `docs/models/` and the original `/tmp/midway-check/v9-complete/{models,deploy/models}`
  drop folders for a `game-trailer-base`-style shared-chassis file before concluding this — it
  doesn't exist anywhere. Making the booths "share the connecting game trailer base that can have
  steps on either side, adjoining doors, and removable tow hitch" needs a new shared base
  model/texture authored once and then re-exported per booth (or a rig that mounts each booth's
  existing game art onto that shared chassis) — this is real new 3D asset work, not a data/material
  fix, and isn't something to fake without the source art.
- **Control Thimble (`docs/pages/operator.md`) has no door node.** Its sibling kiosk
  `docs/models/ticket-single.glb` (Ticket Thimble) has an explicit `ClerkDoor` node for rear staff
  access; `docs/models/operator.glb` has no door geometry anywhere in its node list — the walls are
  solid panels with no door cutout. Confirms Lewis's "may be missing a door" read was correct. Fixing
  this properly needs the booth re-exported with an actual door cutout (matching the `ClerkDoor`
  convention), not a borrowed door mesh glued onto a solid wall with no opening behind it.
