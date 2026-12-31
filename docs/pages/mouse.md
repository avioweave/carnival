# Mouse Tail

![wild mouse, switchback coaster](../art/mouse.webp)

**wild mouse, switchback coaster** · Rides · [Scene data](../data/mouse.json) · [3D model](../viewer.html?model=mouse)

> Fictional game profile. Timings, staffing, loads and controls are authored presets unless a source is explicitly named. Never use these scenes to operate, erect or approve equipment.

It feels as if the front car has missed the turn before it darts back across the structure.

**5 tickets** · Thrill 4/5 · Queasiness 3/5 · 4 on shift · 62 kW show allowance including lights · electric, no local engine plume

## Dispatch and passenger movement

1 units × 4 place(s) = **4 places**. All units accept guests together. Fill the farthest places first.

| Board | Experience incl. transitions | Clear | One full group ahead at cycle start | Ideal guests/h |
|---|---|---|---|---|
| 27 s | 96 s | 16 s | 139 s | 103 |

This estimate runs one complete roster at a time. Empty places reduce throughput. A walk-through can overlap groups if the scene tracks room occupancy.

**Operator** · Glazed booth at the front right looking across the admission edge. Attendants cover the approach and return. The guest boundary stays outside the motion envelope. In Markdown, teal traces entry and gold traces return for the first place. The interactive viewer shows the selected path. Each numbered unit has its own points in the JSON.

**Guest interface** · Individual lap bars. No verified model-specific minimum or maximum in this profile. [Reference examples](../SOURCES.md) apply only to their listed machines. Populate height, weight, companion, fit and accessibility rules from the selected asset. Unknown values keep eligibility undecided.

![Guest and crew layout](../svg/mouse-map.svg)

![Fictional interface](../svg/mouse-panel.svg)

## Motion and lights

Model a single car on a lift, a series of tight flat upper bends, short dips and a brake run. Let the next car leave only for a free scene block.

**Finish** · yellow teal pink. Model polished rail head and scratched mouse noses.

**Show cue** · Turn markers pulse from left to right. Attract at half brightness over an eight-second loop. Hold steady task lights for boarding. Fade the scenic chase in over the first fifth of motion, repeat every 1.92 s, then resolve to a stationary outline at the dock. Keep gate lighting separate.

### Show timeline

| s | Scene cue |
|---|---|
| 0–7 | Close the visible individual lap bars and freeze admissions |
| 7–24 | Ease into the first movement |
| 24–72 | Play the feature motion |
| 72–90 | Coast toward the home pose |
| 90–96 | Damp residual motion and confirm the dock pose |

## From truck to midway

**Scene budget** · 10 people for 780 min in · 8 people for 510 min out. Elapsed game time, including staging. Each row is a visual transition between modeled states. Engineering work, safety checks and release to service take place off screen.

### Build montage

| min | Scene cue |
|---|---|
| 0–62 | Park the closed load. Multiple trailers of support frames, rails and cars. |
| 62–172 | Show the site changing from reserved to prepared. Reveal support props and mark the work area. |
| 172–312 | Show the station and rectangular support grid. |
| 312–499 | Add stacked switchbacks above the lower return. |
| 499–702 | Reveal themed cars between block markers. |
| 702–780 | Dress the gates, light strips and operator position. Cut to the empty preview cycle after external release. |

### Strike montage

| min | Scene cue |
|---|---|
| 0–41 | Clear the guest graph and fade to work lights. Cut to the released work scene. |
| 41–117 | Remove the queue dressing and stow light props. |
| 117–250 | Return passenger pieces to their transport poses. Reverse this reveal — reveal themed cars between block markers. |
| 250–372 | Collapse the main silhouette in a slow reverse blend — add stacked switchbacks above the lower return. |
| 372–459 | Close the platform or base layers — show the station and rectangular support grid. |
| 459–510 | Show the closed load with inventory complete. Multiple trailers of support frames, rails and cars. |

### Placement

Give the structure a full prepared pad with a dedicated carrier route and space for separate loads. On approved grass, draw broad support pads, local ground impressions and a level floor independent of the terrain mesh. On hardstand, add rubber shadows and scuff decals. Ground approval is an external scene flag. If absent, show the transport state. No assumed soil capacity or slope tolerance.

[Site and power](../SITE.md) · [Evidence and assumptions](../SOURCES.md) · [Back to midway](../../README.md)
