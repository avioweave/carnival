# Bobbin Wheel

![Ferris wheel, gondola wheel](../art/wheel.webp)

**Ferris wheel, gondola wheel** · Rides · [Scene data](../data/wheel.json) · [3D model: gondola](../viewer.html?model=bobbin-gondola) · [bench alternate](../viewer.html?model=bobbin-bench)

> Fictional game profile. Timings, staffing, loads and controls are authored presets unless a source is explicitly named. Never use these scenes to operate, erect or approve equipment.

The longest pause can come high above the field as other riders board. A free-hanging gondola gives a gentle rock at each stop.

**4 tickets** · Thrill 2/5 · Queasiness 1/5 · 3 on shift · 26 kW show allowance including lights · electric, no local engine plume

## Dispatch and passenger movement

12 units × 4 place(s) = **48 places**. Exchange 1 unit(s) at the fixed dock per stop. 12 stops serve a full roster. Show about 20.0 s in and 12.0 s out per group, including index pauses. Show unloading before boarding at each exchange. Hide waiting groups behind the front gate during index motion. Group IDs describe a visual roster only.

| Board | Experience incl. transitions | Clear | One full group ahead at cycle start | Ideal guests/h |
|---|---|---|---|---|
| 240 s | 165 s | 144 s | 549 s | 314 |

This estimate runs one complete roster at a time. Empty places reduce throughput. A walk-through can overlap groups if the scene tracks room occupancy.

**Operator** · Glazed booth at the front right looking across the admission edge. Attendants cover the approach and return. The guest boundary stays outside the motion envelope. In Markdown, teal traces entry and gold traces return for the first place. The interactive viewer shows the selected path. Each numbered unit has its own points in the JSON.

**Guest interface** · Cabin door and seated rail. 48 in for one wheel. A different 16-car model lists 42 in accompanied or 48 alone. [Reference examples](../SOURCES.md) apply only to their listed machines. Populate height, weight, companion, fit and accessibility rules from the selected asset. Unknown values keep eligibility undecided.

![Guest and crew layout](../svg/wheel-map.svg)

![Fictional interface](../svg/wheel-panel.svg)

## Motion and lights

Index a single car into the bottom station. During the show turn smoothly for several revolutions. Preserve a world-down cabin pose with small damped sway. Finish at the bottom mark.

**Finish** · royal blue ivory gold. Model painted truss, hanging pin halos, boot scuffs on gondola sills.

**Show cue** · Spoke spirals dissolve to a full white rim on the skyline. Attract at half brightness over an eight-second loop. Hold steady task lights for boarding. Fade the scenic chase in over the first fifth of motion, repeat every 2.76 s, then resolve to a stationary outline at the dock. Keep gate lighting separate.

### Show timeline

| s | Scene cue |
|---|---|
| 0–12 | Close the visible cabin door and seated rail and freeze admissions |
| 12–41 | Ease into the first movement |
| 41–124 | Play the feature motion |
| 124–155 | Coast toward the home pose |
| 155–165 | Damp residual motion and confirm the dock pose |

## From truck to midway

**Scene budget** · 6 people for 360 min in · 6 people for 220 min out. Elapsed game time, including staging. Each row is a visual transition between modeled states. Engineering work, safety checks and release to service take place off screen.

### Build montage

| min | Scene cue |
|---|---|
| 0–29 | Park the closed load. Hub trailer and a separate rack of tubs and rim sections. |
| 29–79 | Show the site changing from reserved to prepared. Reveal support props and mark the work area. |
| 79–144 | Open the station floor and wheel support silhouettes. |
| 144–230 | Show spokes radiating from the raised axle and rim infill appearing by sector. |
| 230–324 | Distribute suspended gondolas from the rack in successive reveals. |
| 324–360 | Dress the gates, light strips and operator position. Cut to the empty preview cycle after external release. |

### Strike montage

| min | Scene cue |
|---|---|
| 0–18 | Clear the guest graph and fade to work lights. Cut to the released work scene. |
| 18–51 | Remove the queue dressing and stow light props. |
| 51–108 | Return passenger pieces to their transport poses. Reverse this reveal — distribute suspended gondolas from the rack in successive reveals. |
| 108–161 | Collapse the main silhouette in a slow reverse blend — show spokes radiating from the raised axle and rim infill appearing by sector. |
| 161–198 | Close the platform or base layers — open the station floor and wheel support silhouettes. |
| 198–220 | Show the closed load with inventory complete. Hub trailer and a separate rack of tubs and rim sections. |

### Placement

Give the structure a full prepared pad with a dedicated carrier route and space for separate loads. On approved grass, draw broad support pads, local ground impressions and a level floor independent of the terrain mesh. On hardstand, add rubber shadows and scuff decals. Ground approval is an external scene flag. If absent, show the transport state. No assumed soil capacity or slope tolerance.

[Site and power](../SITE.md) · [Evidence and assumptions](../SOURCES.md) · [Back to midway](../../README.md)
