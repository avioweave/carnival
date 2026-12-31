# Ghost Thread

![ghost train, haunted dark ride](../art/ghost.webp)

**ghost train, haunted dark ride** · Rides · [Scene data](../data/ghost.json) · [3D model](../viewer.html?model=ghost)

> Fictional game profile. Timings, staffing, loads and controls are authored presets unless a source is explicitly named. Never use these scenes to operate, erect or approve equipment.

A creaking door hides the next scene. Brief light and sound cues surprise riders in a slow car.

**3 tickets** · Thrill 3/5 · Queasiness 1/5 · 3 on shift · 12 kW show allowance including lights · electric, no local engine plume

## Dispatch and passenger movement

3 units × 2 place(s) = **6 places**. Exchange 1 unit(s) at the fixed dock per stop. 3 stops serve a full roster. Show about 6.0 s in and 4.0 s out per group, including index pauses.

| Board | Experience incl. transitions | Clear | One full group ahead at cycle start | Ideal guests/h |
|---|---|---|---|---|
| 18 s | 95 s | 12 s | 125 s | 172 |

This estimate runs one complete roster at a time. Empty places reduce throughput. A walk-through can overlap groups if the scene tracks room occupancy.

**Operator** · Glazed booth at the front right looking across the admission edge. Attendants cover the approach and return. The guest boundary stays outside the motion envelope. In Markdown, teal traces entry and gold traces return for the first place. The interactive viewer shows the selected path. Each numbered unit has its own points in the JSON.

**Guest interface** · Bench gate. No verified model-specific minimum or maximum in this profile. [Reference examples](../SOURCES.md) apply only to their listed machines. Populate height, weight, companion, fit and accessibility rules from the selected asset. Unknown values keep eligibility undecided.

![Guest and crew layout](../svg/ghost-map.svg)

![Fictional interface](../svg/ghost-panel.svg)

## Motion and lights

Release cars into separated scene blocks. Trigger doors, silhouettes and sound by car location. Stop at the return platform with effects fading behind.

**Finish** · purple green amber. Model painted foam, canvas scuffs and shiny car noses.

**Show cue** · Dim window glints and a crawling lantern glow. Attract at half brightness over an eight-second loop. Hold steady task lights for boarding. Fade the scenic chase in over the first fifth of motion, repeat every 2.34 s, then resolve to a stationary outline at the dock. Keep gate lighting separate.

### Show timeline

| s | Scene cue |
|---|---|
| 0–7 | Close the visible bench gate and freeze admissions |
| 7–24 | Ease into the first movement |
| 24–71 | Play the feature motion |
| 71–89 | Coast toward the home pose |
| 89–95 | Damp residual motion and confirm the dock pose |

## From truck to midway

**Scene budget** · 5 people for 270 min in · 5 people for 190 min out. Elapsed game time, including staging. Each row is a visual transition between modeled states. Engineering work, safety checks and release to service take place off screen.

### Build montage

| min | Scene cue |
|---|---|
| 0–22 | Park the closed load. Folded scenic facade with separate interior flats. |
| 22–59 | Show the site changing from reserved to prepared. Reveal support props and mark the work area. |
| 59–108 | Reveal the return platform and dark floor. |
| 108–173 | Raise false parapets and interior partitions. |
| 173–243 | Show cars on their route and hinged scenery doors. |
| 243–270 | Dress the gates, light strips and operator position. Cut to the empty preview cycle after external release. |

### Strike montage

| min | Scene cue |
|---|---|
| 0–15 | Clear the guest graph and fade to work lights. Cut to the released work scene. |
| 15–44 | Remove the queue dressing and stow light props. |
| 44–93 | Return passenger pieces to their transport poses. Reverse this reveal — show cars on their route and hinged scenery doors. |
| 93–139 | Collapse the main silhouette in a slow reverse blend — raise false parapets and interior partitions. |
| 139–171 | Close the platform or base layers — reveal the return platform and dark floor. |
| 171–190 | Show the closed load with inventory complete. Folded scenic facade with separate interior flats. |

### Placement

Give the structure a full prepared pad with a dedicated carrier route and space for separate loads. On approved grass, draw broad support pads, local ground impressions and a level floor independent of the terrain mesh. On hardstand, add rubber shadows and scuff decals. Ground approval is an external scene flag. If absent, show the transport state. No assumed soil capacity or slope tolerance.

[Site and power](../SITE.md) · [Evidence and assumptions](../SOURCES.md) · [Back to midway](../../README.md)
