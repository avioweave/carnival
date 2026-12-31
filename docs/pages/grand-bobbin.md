# Grand Bobbin

![Grand wheel, covered gondola wheel](../art/grand-bobbin.webp)

**Grand wheel, covered gondola wheel** · Rides · [Scene data](../data/grand-bobbin.json) · [3D model](../viewer.html?model=grand-bobbin)

> Fictional game profile. Timings, staffing, loads and controls are authored presets unless a source is explicitly named. Never use these scenes to operate, erect or approve equipment.

Twenty covered cabins climb past both platforms at once. Two groups board together, 9° to either side of bottom center, then the wheel indexes half a pitch and does it again.

**5 tickets** · Thrill 3/5 · Queasiness 2/5 · 4 on shift · 40 kW show allowance including lights · electric, no local engine plume

## Dispatch and passenger movement

20 units × 4 place(s) = **80 places**. Exchange 2 unit(s) at the paired docks per stop, 9° either side of bottom center, 36° apart from the next pair. 10 stops serve a full roster. Show about 23.0 s in and 16.5 s out per group pair, including index pauses. Show unloading before boarding at each exchange. Hide waiting groups behind the front gate during index motion. Group IDs describe a visual roster only.

| Board | Experience incl. transitions | Clear | One full group ahead at cycle start | Ideal guests/h |
|---|---|---|---|---|
| 230 s | 175 s | 165 s | 570 s | 505 |

This estimate runs one complete roster at a time. Empty places reduce throughput. A walk-through can overlap groups if the scene tracks room occupancy.

**Operator** · Two glazed booths, one at each platform, looking across their own admission edge. Attendants cover both approaches and returns. The guest boundary stays outside the motion envelope. In Markdown, teal traces entry and gold traces return for the first place. The interactive viewer shows the selected path. Each numbered unit has its own points in the JSON.

**Guest interface** · Covered cabin door and seated rail, 80 in across 20 four-place cabins. [Reference examples](../SOURCES.md) apply only to their listed machines. Populate height, weight, companion, fit and accessibility rules from the selected asset. Unknown values keep eligibility undecided.

![Guest and crew layout](../svg/grand-bobbin-map.svg)

![Fictional interface](../svg/grand-bobbin-panel.svg)

## Motion and lights

Index two cabins together into twin stations 9° either side of bottom center. During the show turn smoothly for two revolutions. Preserve a world-down cabin pose with small damped sway. Finish both cabins level at their marks.

**Finish** · garnet brass ivory. Model painted truss, hanging pin halos, boot scuffs on cabin sills.

**Show cue** · Paired rim chases converge at two platforms before resolving to a full white skyline rim. Attract at half brightness over an eight-second loop. Hold steady task lights for boarding. Fade the scenic chase in over the first fifth of motion, then resolve to a stationary outline at the dock. Keep gate lighting separate.

### Show timeline

| s | Scene cue |
|---|---|
| 0–12 | Close the visible covered cabin doors and seated rails and freeze admissions at both platforms |
| 12–43 | Ease into the first movement |
| 43–131 | Play the feature motion across two full revolutions |
| 131–164 | Coast toward the home pose |
| 164–175 | Damp residual motion and confirm both dock poses |

## From truck to midway

**Scene budget** · 8 people for 480 min in · 7 people for 300 min out. Elapsed game time, including staging. Each row is a visual transition between modeled states. Engineering work, safety checks and release to service take place off screen.

### Build montage

| min | Scene cue |
|---|---|
| 0–38 | Park the closed load. Three-axle wheel trailer and a separate single trailer carrying all 20 cabins racked in two rows of ten. |
| 38–105 | Show the site changing from reserved to prepared. Reveal support props and mark the work area. |
| 105–191 | Open the twin-stair station floor and wheel support silhouettes. |
| 191–306 | Show spokes radiating from the raised axle and rim infill appearing by sector. |
| 306–431 | Distribute covered cabins from the single rack in successive reveals, installed individually. |
| 431–480 | Dress the gates, light strips and both operator positions. Cut to the empty preview cycle after external release. |

### Strike montage

| min | Scene cue |
|---|---|
| 0–24 | Clear the guest graph and fade to work lights. Cut to the released work scene. |
| 24–69 | Remove the queue dressing and stow light props. |
| 69–147 | Return passenger pieces to their transport poses. Reverse this reveal — distribute covered cabins from the single rack in successive reveals. |
| 147–219 | Collapse the main silhouette in a slow reverse blend — show spokes radiating from the raised axle and rim infill appearing by sector. |
| 219–270 | Close the platform or base layers — open the twin-stair station floor and wheel support silhouettes. |
| 270–300 | Show the closed load with inventory complete. Three-axle wheel trailer and a separate single trailer carrying all 20 cabins racked in two rows of ten. |

### Placement

Give the structure a full prepared pad with a dedicated carrier route and space for separate loads. On approved grass, draw broad support pads, local ground impressions and a level floor independent of the terrain mesh. On hardstand, add rubber shadows and scuff decals. Ground approval is an external scene flag. If absent, show the transport state. No assumed soil capacity or slope tolerance.

## Why one trailer, not two

Grand Bobbin's three-axle, 14 m wheel-chassis trailer carries the folded wheel itself and was never the doubled-up part. Only the cabin **storage racking** — the shelving that holds all 20 covered cabins between runs — previously modeled as two separate carrier trailers (two rows of five each). That's now consolidated onto a single trailer bed racked two rows of ten, matching how the smaller Bobbin Wheel already ships its cabins on one carrier. See [Bobbin Wheel](wheel.md) for the shared family and the [bench](../models/bobbin-bench.glb) / [gondola](../models/bobbin-gondola.glb) variants it carries the same way.

[Site and power](../SITE.md) · [Evidence and assumptions](../SOURCES.md) · [Back to midway](../../README.md)
