# Midway Games

![36 carnival game booths](../art/midway-games.webp)

**36 carnival game booths, 4 equipment props, 11 prizes** · Games · [Scene data](../data/midway-games.json) · [3D model](../viewer.html?model=game-rings)

> Fictional game profile. Timings, staffing, loads and controls are authored presets unless a source is explicitly named. Never use these scenes to operate, erect or approve equipment. The games show representative actions — throws, jets, tumbling targets, ball returns and resets are stylized animation. There is no general input or scoring engine, staff, fluid simulation, live animal, functional weapon or operational engineering model.

36 independent close-range game booths (trailer, front-tent, four-sided-stand and lift-up mounted), each a baked GLB with a 28 s embedded `Midway_round` demonstration clip (trailer opens 0–6 s, sign rises 4–7 s, main demonstration 8–19 s, equipment resets and the trailer closes). Plus 4 standalone equipment props (basketball, football, soccer, baseball — used as the close-up ball/equipment detail for Hoop Rush, Touchdown, Goal Kick and Strike Zone) and 11 standalone prize props (9 plush toy designs, a hanging chain and a stocked prize rack).

## Triangle budget: close-up gameplay vs. background scenery

This repo had no documented triangle-budget convention before this drop. Existing single-instance hero props already ship at full raw detail with no decimation (Midway Booth 150k–254k tris, rides up to 621k for Grand Bobbin) — compression there only reduces file size (quantization + WebP), not geometry. Existing small, repeated background props (Midway Carts) ship far lower, 21k–58k tris, because many sit on screen scattered across a midway at once.

These 36 games are the **close-up, full-view gameplay focus during actual play** — closer in role to the hero props than to scattered background scenery, so the shipped **near** model keeps full raw detail (meshopt + WebP compressed for size only, not geometry). Establishing a convention for this drop: **80,000 triangles** is the close-up-gameplay budget; anything over that, when the same booth needs to be placed at a distance as ordinary midway background, should use a decimated **far** LOD instead, targeting roughly **24,000 triangles** to match the existing Carts' ambient range.

All 36 games' near-tier detail (98,304–275,840 tris, raw from the source drop — meshopt compression does not reduce triangle count) exceed 80,000 triangles, so **all 36 got a second, decimated far LOD** via `gltf-transform optimize --simplify true` (ratio tuned per model, `--simplify-error 0.02`), landing at 25,510–38,917 tris (median 27,794) — real, measured runs, not estimates. The `-far` files ship alongside the primary models in `docs/models/` (`game-<id>-far.glb`) for anyone placing these as distant background booths; the viewer and this catalog page default to the full-detail `near` model for every booth, since that's the correct choice for a scene where the player is close enough to actually play the game.

| Tier | Triangles (min–max, median) | File size (sum, 36 games) |
|---|---:|---:|
| Raw (source drop) | 96,580–275,632, median 133,626 | 234.8 MB |
| Near (shipped, meshopt+WebP, full detail) | 98,304–275,840, median 135,340 | 50.8 MB (4.6× smaller) |
| Far (shipped, decimated LOD) | 25,510–38,917, median 27,794 | 20.2 MB |

Equipment (4 props) compressed 3.57 MB → 0.39 MB; prizes (11 props) compressed 5.16 MB → 0.82 MB — both stay in the low thousands of triangles already (576–8,384 raw), well under the close-up budget, so neither category needed a second LOD.

## 36 games

| Game | Mount | Tickets | Near tris | Far tris | 3D model |
|---|---|---:|---:|---:|---|
| Alley Roll | trailer | 4 | 112,036 | 27,873 | [viewer](../viewer.html?model=game-roll) |
| Ball Bingo | C | 3 | 253,172 | 30,945 | [viewer](../viewer.html?model=game-bingo) |
| Balloon Blast | trailer | 4 | 133,572 | 28,265 | [viewer](../viewer.html?model=game-ballrace) |
| Balloon Darts | trailer | 3 | 203,238 | 27,709 | [viewer](../viewer.html?model=game-darts) |
| Bank Shot | front tent | 3 | 114,236 | 27,019 | [viewer](../viewer.html?model=game-bank) |
| Blockbuster | front tent | 3 | 100,932 | 25,987 | [viewer](../viewer.html?model=game-blocks) |
| Bottle Bash | front tent | 3 | 98,304 | 26,790 | [viewer](../viewer.html?model=game-bottles) |
| Bottle Rings | C | 3 | 275,840 | 31,622 | [viewer](../viewer.html?model=game-rings) |
| Clown Splash | trailer | 4 | 120,144 | 26,568 | [viewer](../viewer.html?model=game-clown) |
| Duck Gallery | trailer | 4 | 123,068 | 31,176 | [viewer](../viewer.html?model=game-mallard) |
| Fish Bowl | C | 3 | 210,068 | 26,795 | [viewer](../viewer.html?model=game-fish) |
| Five Pin Roll | front tent | 3 | 115,520 | 32,088 | [viewer](../viewer.html?model=game-bowling) |
| Flying Frogs | C | 3 | 251,596 | 33,592 | [viewer](../viewer.html?model=game-frog) |
| Goal Kick | front tent | 4 | 116,312 | 25,946 | [viewer](../viewer.html?model=game-soccer) |
| Goblet Pitch | C | 3 | 269,760 | 32,474 | [viewer](../viewer.html?model=game-goblet) |
| Gold Pan | C | 2 | 235,956 | 36,313 | [viewer](../viewer.html?model=game-gold) |
| Hoop Rush | trailer | 5 | 115,128 | 25,730 | [viewer](../viewer.html?model=game-hoops) |
| Hoop the Post | C | 3 | 254,912 | 31,780 | [viewer](../viewer.html?model=game-poles) |
| Lobster Launch | C | 3 | 246,272 | 33,075 | [viewer](../viewer.html?model=game-lobster) |
| Lucky Dice | C | 2 | 247,040 | 31,691 | [viewer](../viewer.html?model=game-dice) |
| Lucky Ducks | C | 2 | 264,402 | 38,917 | [viewer](../viewer.html?model=game-ducks) |
| Milk Can Toss | front tent | 3 | 178,406 | 26,275 | [viewer](../viewer.html?model=game-milk) |
| Peg Drop | trailer | 2 | 115,248 | 25,917 | [viewer](../viewer.html?model=game-pegs) |
| Pick a Pony | trailer | 3 | 109,526 | 25,510 | [viewer](../viewer.html?model=game-horse) |
| Plate Pitch | C | 3 | 257,276 | 31,847 | [viewer](../viewer.html?model=game-pitch) |
| Pop Up Patch | trailer | 4 | 149,088 | 29,213 | [viewer](../viewer.html?model=game-moles) |
| Prize Wheel | front tent | 2 | 137,108 | 27,714 | [viewer](../viewer.html?model=game-wheel) |
| Red Star | trailer | 5 | 120,896 | 26,217 | [viewer](../viewer.html?model=game-star) |
| Roll the Ridge | front tent | 3 | 131,972 | 27,920 | [viewer](../viewer.html?model=game-rails) |
| Rolling Derby | trailer | 4 | 108,614 | 26,320 | [viewer](../viewer.html?model=game-derby) |
| Stay In | front tent | 3 | 122,836 | 26,559 | [viewer](../viewer.html?model=game-bucket) |
| Strike Zone | front tent | 3 | 165,090 | 25,926 | [viewer](../viewer.html?model=game-baseball) |
| String Pull | front tent | 2 | 143,780 | 31,066 | [viewer](../viewer.html?model=game-pick) |
| Tin Can Alley | front tent | 3 | 104,236 | 26,144 | [viewer](../viewer.html?model=game-cans) |
| Touchdown | front tent | 4 | 104,476 | 25,559 | [viewer](../viewer.html?model=game-football) |
| Tube Toss | C | 3 | 252,976 | 32,005 | [viewer](../viewer.html?model=game-tubes) |

## Equipment and prizes

Standalone props reused as the close-up detail for some games (equipment) and as hanging/stocked rail stock (prizes). Each is its own small GLB, independently placeable.

| Prop | Category | Triangles | 3D model |
|---|---|---:|---|
| Baseball | Equipment | 5,610 | [viewer](../viewer.html?model=equip-baseball) |
| Basketball | Equipment | 2,252 | [viewer](../viewer.html?model=equip-basketball) |
| Football | Equipment | 3,940 | [viewer](../viewer.html?model=equip-football) |
| Soccer ball | Equipment | 8,300 | [viewer](../viewer.html?model=equip-soccer) |
| Beach ball | Prize | 1,328 | [viewer](../viewer.html?model=prize-beach-ball) |
| Bear | Prize | 2,276 | [viewer](../viewer.html?model=prize-bear) |
| Cat | Prize | 2,244 | [viewer](../viewer.html?model=prize-cat) |
| Fish | Prize | 1,832 | [viewer](../viewer.html?model=prize-fish) |
| Frog | Prize | 1,652 | [viewer](../viewer.html?model=prize-frog) |
| Panda | Prize | 2,692 | [viewer](../viewer.html?model=prize-panda) |
| Prize chain | Prize | 852 | [viewer](../viewer.html?model=prize-chain) |
| Rabbit | Prize | 2,068 | [viewer](../viewer.html?model=prize-rabbit) |
| Snake | Prize | 2,240 | [viewer](../viewer.html?model=prize-snake) |
| Star | Prize | 828 | [viewer](../viewer.html?model=prize-star) |
| Stocked rack | Prize | 5,916 | [viewer](../viewer.html?model=prize-rack) |

## Materials

The GLBs embed the 10 shared tileable PBR sets documented in the source drop's `materials/README.md` (oak, stainless, canvas, rubber, polymer, enamel, asphalt — viewer pavement, tread plate, skirt vinyl, pile for plush) — each a tintable base, tangent-space normal and packed ORM texture. No separate materials wiring is needed in this repo: the maps are baked into each compressed GLB, the same approach already used for Midway Booth's seven surface families.

## ID collisions avoided

This repo already has 18 standalone 2D "Games" catalog profiles (Ring Around the Spool, Pin Cushion, Water Warp, Lucky Duck Stitch, Hoop Hem, Topple the Bobbins, Bell Pull, Loose Ladder, Roll the Bobbin, Ripple Toss, Patch Cats, Bushel Bounce, Splash Stitch, Fortune Reel, Plush Picker, Mending Mallets, Hook and Line, Painted Patch) predating this 3D drop. Eight of this drop's own short ids collide exactly with those existing catalog ids: `rings`, `darts`, `ducks`, `hoops`, `bottles`, `roll`, `moles`, `fish`. Following the `cart-*` prefix precedent set by Midway Carts (to avoid colliding with Midway Booth), every model in this drop is stored under a `game-`, `equip-` or `prize-` prefix (`game-rings.glb`, not `rings.glb`) — so there is no file or viewer-id collision with the existing 2D profiles, which are a different, smaller-scale asset (illustrated SVG scene diagrams, not 3D GLBs) and are left untouched. Seven of the eight overlapping pages are the same game under different flavor text and each get a link to their new 3D counterpart added below their existing profile: [Ring Around the Spool](rings.md), [Pin Cushion](darts.md), [Lucky Duck Stitch](ducks.md), [Hoop Hem](hoops.md), [Topple the Bobbins](bottles.md), [Roll the Bobbin](roll.md), [Mending Mallets](moles.md). The eighth, `fish`, does **not** match: [Hook and Line](fish.md) is a magnetic fishing-rod game, while this drop's `game-fish` id is Fish Bowl, a ping-pong-ball-into-water-bowls toss — unrelated mechanics that only share the short id by coincidence. Fish Bowl instead got its own new catalog entry, [Fish Bowl](fishtoss.md) (id `fishtoss`), which links to the real [3D viewer](../viewer.html?model=game-fish); `fish.md` is left as a standalone 2D profile with no 3D counterpart claim.

### Placement

Reserve a serviced pitch with a firm frontage and a separate backstage access strip. On approved grass, draw broad support pads, local ground impressions and a level floor independent of the terrain mesh. On hardstand, add rubber shadows and scuff decals. Ground approval is an external scene flag. If absent, show the transport state. No assumed soil capacity or slope tolerance.

### Sources

Original generic models combining vendor equipment and fairground display references; art, mechanisms and staging are original approximations. [Carny Lingo](https://www.goodmagic.com/carny/car_a-c.htm), [ACP Entertainment midway trailers](https://acpentertainment.com/games/midway-game-trailers/), [Fun Services](https://funservicesbayarea.com/carnival-game-instructions/), [ACP game instructions](https://acpentertainment.com/wp-content/uploads/2023/03/Carnival-Game-Instructions.pdf), [Bob's Space Racers water race trailer](https://www.bobsspaceracers.com/Top-Glo--2-Water-Race-Trailer-Games--10-348855.html).

[Site and power](../SITE.md) · [Evidence and assumptions](../SOURCES.md) · [Back to midway](../../README.md)
