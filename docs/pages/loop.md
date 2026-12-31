# Loop Stitch

![Zipper, traveling cage boom](../art/loop.webp)

**Zipper, traveling cage boom** · Rides · [Scene data](../data/loop.json) · [3D model](../viewer.html?model=loop)

> Fictional game profile. Timings, staffing, loads and controls are authored presets unless a source is explicitly named. Never use these scenes to operate, erect or approve equipment.

Each cage rolls independently. The fast sweep around an end pulley produces a very different stomach drop from the long straightaway.

**5 tickets** · Thrill 5/5 · Queasiness 5/5 · 3 on shift · 62 kW show allowance including lights · electric, no local engine plume

### Tumble: cage-spin option on the same ride

![Loop Stitch · Tumble, cage-spin option](../art/loop-roll.webp)

**[3D model — Tumble option](../viewer.html?model=loop-roll)**

The delivered drop ships a second GLB, `loop-roll` ("Loop Stitch • Tumble"), alongside this ride's `loop` model. It is **not a separate attraction** — same 12 × 2 cars, same 24 places, same entry/exit/operator-panel coordinates (`-3.54, 0, 6.4` / `3.54, 0, 6.4` / `-5.76, 0, 4.89`) and the same real-world reference (the Chance portable Zipper). The only difference is a selectable "Pick a cage and adjust Pitch" launch-spin feature: after dispatch, chosen cages get a simulated push-spin and turn at their own pace (independently of other groups' exchanges) before settling, rather than riding level like the base `loop` model. The source README frames this explicitly as an added *option* on Loop Stitch, not a new ride.

Documented here as an alternate mode of this catalog entry rather than a duplicate card — see `loop-roll` in the viewer's model picker for the spinning-cage variant, loaded from `docs/models/loop-roll.glb`.

## Dispatch and passenger movement

12 units × 2 place(s) = **24 places**. Exchange 2 unit(s) at the fixed dock per stop. 6 stops serve a full roster. Show about 35.0 s in and 25.0 s out per group, including index pauses. Show unloading before boarding at each exchange. Hide waiting groups behind the front gate during index motion. Group IDs describe a visual roster only.

| Board | Experience incl. transitions | Clear | One full group ahead at cycle start | Ideal guests/h |
|---|---|---|---|---|
| 210 s | 105 s | 150 s | 465 s | 185 |

This estimate runs one complete roster at a time. Empty places reduce throughput. A walk-through can overlap groups if the scene tracks room occupancy.

**Operator** · Glazed booth at the front right looking across the admission edge. Attendants cover the approach and return. The guest boundary stays outside the motion envelope. In Markdown, teal traces entry and gold traces return for the first place. The interactive viewer shows the selected path. Each numbered unit has its own points in the JSON.

**Guest interface** · Mesh door with integrated padded bar. [Chance](../SOURCES.md) describes twelve two-person cars with two cars loading together on one trailer. [Reithoffer](../SOURCES.md) lists 48 in, no single riders and at most 340 lb combined per car for its example. [Reference examples](../SOURCES.md) apply only to their listed machines. Populate height, weight, companion, fit and accessibility rules from the selected asset. Unknown values keep eligibility undecided.

![Guest and crew layout](../svg/loop-map.svg)

![Fictional interface](../svg/loop-panel.svg)

## Motion and lights

Animate the main boom plus a separate racetrack path for carriers. Let each cage pitch as the carrier rounds the end. Ease both motions into the station and damp residual rocking before each exchange.

**Finish** · orange midnight cyan. Model mesh rubs at the door, chipped lattice enamel, roller path gloss.

**Show cue** · Twin white streaks round the ends under a slow orange outline. Attract at half brightness over an eight-second loop. Hold steady task lights for boarding. Fade the scenic chase in over the first fifth of motion, repeat every 1.5 s, then resolve to a stationary outline at the dock. Keep gate lighting separate.

### Show timeline

| s | Scene cue |
|---|---|
| 0–7 | Close the visible mesh door with integrated padded bar and freeze admissions |
| 7–26 | Ease into the first movement |
| 26–79 | Play the feature motion |
| 79–99 | Coast toward the home pose |
| 99–105 | Damp residual motion and confirm the dock pose |

## From truck to midway

**Scene budget** · 5 people for 240 min in · 5 people for 160 min out. Elapsed game time, including staging. Each row is a visual transition between modeled states. Engineering work, safety checks and release to service take place off screen.

### Build montage

| min | Scene cue |
|---|---|
| 0–19 | Park the closed load. Single trailer carrying a nested oblong boom and cages. |
| 19–53 | Show the site changing from reserved to prepared. Reveal support props and mark the work area. |
| 53–96 | Spread the station wings and narrow return stair. |
| 96–154 | Show hydraulic lift of the long lattice with visible cylinder travel. |
| 154–216 | Fan out the mesh cars along the two straights and around the ends. |
| 216–240 | Dress the gates, light strips and operator position. Cut to the empty preview cycle after external release. |

### Strike montage

| min | Scene cue |
|---|---|
| 0–13 | Clear the guest graph and fade to work lights. Cut to the released work scene. |
| 13–37 | Remove the queue dressing and stow light props. |
| 37–78 | Return passenger pieces to their transport poses. Reverse this reveal — fan out the mesh cars along the two straights and around the ends. |
| 78–117 | Collapse the main silhouette in a slow reverse blend — show hydraulic lift of the long lattice with visible cylinder travel. |
| 117–144 | Close the platform or base layers — spread the station wings and narrow return stair. |
| 144–160 | Show the closed load with inventory complete. Single trailer carrying a nested oblong boom and cages. |

### Placement

Use a prepared pitch with a clear rear service lane and separate queue frontage. On approved grass, draw broad support pads, local ground impressions and a level floor independent of the terrain mesh. On hardstand, add rubber shadows and scuff decals. Ground approval is an external scene flag. If absent, show the transport state. No assumed soil capacity or slope tolerance.

[Site and power](../SITE.md) · [Evidence and assumptions](../SOURCES.md) · [Back to midway](../../README.md)
