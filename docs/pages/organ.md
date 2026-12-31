# Selvage Serenade

![buggy/trailer-mounted mechanical fairground organ](../art/organ.webp)

**buggy/trailer-mounted mechanical fairground organ** · Grounds · [Scene data](../data/organ.json) · [3D model](../viewer.html?model=organ)

> Fictional game profile. Timings, staffing, loads and controls are authored presets unless a source is explicitly named. Never use these scenes to operate, erect or approve equipment.

Selvage Serenade is the large, trailer-mounted sibling of the two Midway band organs (see [Pocket Pleat](busker.md) for the cart-mounted mechanism). It was held out of the Midway Expansion v9 drop by Lewis's explicit request while the wedge feeders, flywheel and bellows/reservoir mechanism were still in progress; the Midway Organs v13 drop is the finished, tested system and this ride is now live.

## Display and procedural build

The facade is a procedural display with a 2/3/4/5-bay selector; choosing fewer bays shortens the chassis. The default export is the five-bay arrangement:

| Bays | Display from left to right | Approximate bed length |
| --- | --- | --- |
| 2 | Pipes, pipes | 3.94 m |
| 3 | Pipes, conductor, pipes | 4.80 m |
| 4 | Drum, pipes, pipes, drum | 5.50 m |
| 5 | Drum, pipes, conductor, pipes, drum | 6.36 m |

`ranks` can be Single or Layered (Layered adds a shorter rank ahead of each principal rank and two groups behind the bandmaster when present). Enabling `bassWood` gives the larger pipes a deeper stain; by default all pipes share the same honey-colored wood. `drive` selects Flywheel (trailer motor) or Hand. Build with the drop's own generator:

```js
await ready()
const organ = createGround('organ', {seed: 152, drive: 'Hand', bays: 3})
scene.add(organ.root)
organ.seek(elapsedSeconds)
```

## Painted enamel wings

The trailer wings carry a painted enamel PBR set — base color, tangent-space normal and ORM maps, all sharing UVs — in four designs selected by `seed` modulo four (or an explicit scheme 0–3):

| Design | wings.png cell | frieze.png band |
| --- | --- | --- |
| Roses | Upper left | Top quarter |
| Lyre | Upper right | Second quarter |
| Swallows | Lower left | Third quarter |
| Windmill | Lower right | Bottom quarter |

This `wings.png`/`frieze.png` atlas is a **separate texture family from the Satin Carousel's shared `paintings.png`/`scenes.png`/`brocade.png` atlas** (see [docs/textures/README.md](../textures/README.md) for the measured comparison) — it is not reused here, and the carousel's near/far LOD tiers stay reserved for the carousel's own artwork.

## Motion and animation

`Activity` runs the continuous drive; `ServiceRoll` poses a stopped roll exchange independently. On the trailer, six `Open` clips independently pose the hatches, crew door, apron and skirts (`LoopOnce` + `clampWhenFinished` for a one-way opening); the trailer starts open in the standard export. `Stopper_N` nodes carry numeric `extras.home`/`extras.travel`; set local `position.y = home + travel * amount` with `amount` between -1 and 1 to move an individual stopper.

## Verification

The drop's own `verify.js` samples the standard GLB at 961 positions over two seconds, checking both rod ends in world space, clearance between rod planes, fixed deck/reservoir hinge positions, positive opening angles, opposed throws and the drive. The largest measured joint error on this build was 0.31 mm. It does not test all mesh collisions or the compressed deploy copy, and no acoustic tuning, air pressure or roll-buildup is simulated — this is a visual approximation, not a working instrument.

## From truck to midway

**Scene budget** · 2 people for 70 min in · 2 people for 50 min out. Elapsed game time, including staging.

### Build montage

| min | Scene cue |
|---|---|
| 0–20 | Show the packed trailer load at the reserved pitch. |
| 20–55 | Open the hatches, crew door, apron and skirts (the six trailer `Open` clips). |
| 55–70 | Set the open facade and reveal the painted wing panels. |

### Strike montage

| min | Scene cue |
|---|---|
| 0–10 | Stop the drive and pause admissions. |
| 10–40 | Close the painted wing panels and reverse the hatch/apron/skirt reveal. |
| 40–50 | Show the closed trailer load at the pitch. |

### Placement

Reserve a serviced pitch with a firm frontage and a separate backstage access strip. On approved grass, draw broad support pads, local ground impressions and a level floor independent of the terrain mesh. On hardstand, add rubber shadows and scuff decals. Ground approval is an external scene flag. If absent, show the transport state. No assumed soil capacity or slope tolerance.

[Site and power](../SITE.md) · [Evidence and assumptions](../SOURCES.md) · [Back to midway](../../README.md)
