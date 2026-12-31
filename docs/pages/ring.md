# Continuous Loop

![ring coaster, looping train](../art/ring.webp)

**ring coaster, looping train** · Rides · [Scene data](../data/ring.json) · [3D model](../viewer.html?model=ring)

> Fictional game profile. Timings, staffing, loads and controls are authored presets unless a source is explicitly named. Never use these scenes to operate, erect or approve equipment.

Repeated passes through the station lead to a moment upside down at the top.

**5 tickets** · Thrill 5/5 · Queasiness 5/5 · 3 on shift · 90 kW show allowance including lights · electric, no local engine plume

## Dispatch and passenger movement

6 units × 4 place(s) = **24 places**. All units accept guests together. Fill the farthest places first.

| Board | Experience incl. transitions | Clear | One full group ahead at cycle start | Ideal guests/h |
|---|---|---|---|---|
| 135 s | 100 s | 85 s | 320 s | 270 |

This estimate runs one complete roster at a time. Empty places reduce throughput. A walk-through can overlap groups if the scene tracks room occupancy.

**Operator** · Glazed booth at the front right looking across the admission edge. Attendants cover the approach and return. The guest boundary stays outside the motion envelope. In Markdown, teal traces entry and gold traces return for the first place. The interactive viewer shows the selected path. Each numbered unit has its own points in the JSON.

**Guest interface** · Individual shoulder bars. No verified model-specific minimum or maximum in this profile. [Reference examples](../SOURCES.md) apply only to their listed machines. Populate height, weight, companion, fit and accessibility rules from the selected asset. Unknown values keep eligibility undecided.

![Guest and crew layout](../svg/ring-map.svg)

![Fictional interface](../svg/ring-panel.svg)

## Motion and lights

Track one articulated train on the inner circumference. Increase the arc until it completes a loop, reverse the sweep and return the train to the lower curve.

**Finish** · red black gold. Model wheel-polished track, pad corners and faded spokes.

**Show cue** · Bulbs race the train around the ring. Attract at half brightness over an eight-second loop. Hold steady task lights for boarding. Fade the scenic chase in over the first fifth of motion, repeat every 1.5 s, then resolve to a stationary outline at the dock. Keep gate lighting separate.

### Show timeline

| s | Scene cue |
|---|---|
| 0–7 | Close the visible individual shoulder bars and freeze admissions |
| 7–25 | Ease into the first movement |
| 25–75 | Play the feature motion |
| 75–94 | Coast toward the home pose |
| 94–100 | Damp residual motion and confirm the dock pose |

## From truck to midway

**Scene budget** · 7 people for 345 min in · 6 people for 225 min out. Elapsed game time, including staging. Each row is a visual transition between modeled states. Engineering work, safety checks and release to service take place off screen.

### Build montage

| min | Scene cue |
|---|---|
| 0–28 | Park the closed load. Base segment on trailer plus curved rail stacks. |
| 28–76 | Show the site changing from reserved to prepared. Reveal support props and mark the work area. |
| 76–138 | Open the low access bridges. |
| 138–221 | Show the side arcs growing into a continuous hoop. |
| 221–310 | Line the lower arc with linked cars. |
| 310–345 | Dress the gates, light strips and operator position. Cut to the empty preview cycle after external release. |

### Strike montage

| min | Scene cue |
|---|---|
| 0–18 | Clear the guest graph and fade to work lights. Cut to the released work scene. |
| 18–52 | Remove the queue dressing and stow light props. |
| 52–110 | Return passenger pieces to their transport poses. Reverse this reveal — line the lower arc with linked cars. |
| 110–164 | Collapse the main silhouette in a slow reverse blend — show the side arcs growing into a continuous hoop. |
| 164–202 | Close the platform or base layers — open the low access bridges. |
| 202–225 | Show the closed load with inventory complete. Base segment on trailer plus curved rail stacks. |

### Placement

Give the structure a full prepared pad with a dedicated carrier route and space for separate loads. On approved grass, draw broad support pads, local ground impressions and a level floor independent of the terrain mesh. On hardstand, add rubber shadows and scuff decals. Ground approval is an external scene flag. If absent, show the transport state. No assumed soil capacity or slope tolerance.

[Site and power](../SITE.md) · [Evidence and assumptions](../SOURCES.md) · [Back to midway](../../README.md)
