# Double Bobbin

![double wheel, sky wheel](../art/double.webp)

**double wheel, sky wheel** · Rides · [Scene data](../data/double.json) · [3D model](../viewer.html?model=double)

> Fictional game profile. Timings, staffing, loads and controls are authored presets unless a source is explicitly named. Never use these scenes to operate, erect or approve equipment.

The small wheel climbs again when its entire axle rises above the midway.

**5 tickets** · Thrill 4/5 · Queasiness 3/5 · 4 on shift · 55 kW show allowance including lights · electric, no local engine plume

## Dispatch and passenger movement

16 units × 2 place(s) = **32 places**. Exchange 1 unit(s) at the fixed dock per stop. 16 stops serve a full roster. Show about 17.2 s in and 11.2 s out per group, including index pauses. Show unloading before boarding at each exchange. Hide waiting groups behind the front gate during index motion. Group IDs describe a visual roster only. Units 1–8 belong to wheel A and 9–16 to B.

| Board | Experience incl. transitions | Clear | One full group ahead at cycle start | Ideal guests/h |
|---|---|---|---|---|
| 275 s | 175 s | 180 s | 630 s | 182 |

This estimate runs one complete roster at a time. Empty places reduce throughput. A walk-through can overlap groups if the scene tracks room occupancy.

**Operator** · Glazed booth at the front right looking across the admission edge. Attendants cover the approach and return. The guest boundary stays outside the motion envelope. In Markdown, teal traces entry and gold traces return for the first place. The interactive viewer shows the selected path. Each numbered unit has its own points in the JSON.

**Guest interface** · Gondola gates. No verified model-specific minimum or maximum in this profile. [Reference examples](../SOURCES.md) apply only to their listed machines. Populate height, weight, companion, fit and accessibility rules from the selected asset. Unknown values keep eligibility undecided.

![Guest and crew layout](../svg/double-map.svg)

![Fictional interface](../svg/double-panel.svg)

## Motion and lights

Animate a carrier with two independent eight-car wheels. Exchange the lower wheel at the dock then swap wheels for the second bank. Stabilize hanging cars.

**Finish** · cyan red gold. Model hinge chips and sun-faded roofs.

**Show cue** · Counter-running pinwheels trade colors. Attract at half brightness over an eight-second loop. Hold steady task lights for boarding. Fade the scenic chase in over the first fifth of motion, repeat every 1.92 s, then resolve to a stationary outline at the dock. Keep gate lighting separate.

### Show timeline

| s | Scene cue |
|---|---|
| 0–12 | Close the visible gondola gates and freeze admissions |
| 12–44 | Ease into the first movement |
| 44–131 | Play the feature motion |
| 131–164 | Coast toward the home pose |
| 164–175 | Damp residual motion and confirm the dock pose |

## From truck to midway

**Scene budget** · 8 people for 540 min in · 7 people for 390 min out. Elapsed game time, including staging. Each row is a visual transition between modeled states. Engineering work, safety checks and release to service take place off screen.

### Build montage

| min | Scene cue |
|---|---|
| 0–43 | Park the closed load. Center beam carrier plus two wheel loads. |
| 43–119 | Show the site changing from reserved to prepared. Reveal support props and mark the work area. |
| 119–216 | Unfold the station and side bays. |
| 216–346 | Show a tall axle and opposing wheel hubs. |
| 346–486 | Reveal the two sets of small cars. |
| 486–540 | Dress the gates, light strips and operator position. Cut to the empty preview cycle after external release. |

### Strike montage

| min | Scene cue |
|---|---|
| 0–31 | Clear the guest graph and fade to work lights. Cut to the released work scene. |
| 31–90 | Remove the queue dressing and stow light props. |
| 90–191 | Return passenger pieces to their transport poses. Reverse this reveal — reveal the two sets of small cars. |
| 191–285 | Collapse the main silhouette in a slow reverse blend — show a tall axle and opposing wheel hubs. |
| 285–351 | Close the platform or base layers — unfold the station and side bays. |
| 351–390 | Show the closed load with inventory complete. Center beam carrier plus two wheel loads. |

### Placement

Give the structure a full prepared pad with a dedicated carrier route and space for separate loads. On approved grass, draw broad support pads, local ground impressions and a level floor independent of the terrain mesh. On hardstand, add rubber shadows and scuff decals. Ground approval is an external scene flag. If absent, show the transport state. No assumed soil capacity or slope tolerance.

[Site and power](../SITE.md) · [Evidence and assumptions](../SOURCES.md) · [Back to midway](../../README.md)
