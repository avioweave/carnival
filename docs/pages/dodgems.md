# Bumper Binding

![bumper cars, dodgems](../art/dodgems.webp)

**bumper cars, dodgems** · Rides · [Scene data](../data/dodgems.json) · [3D model](../viewer.html?model=dodgems)

> Fictional game profile. Timings, staffing, loads and controls are authored presets unless a source is explicitly named. Never use these scenes to operate, erect or approve equipment.

A quick turn becomes a slide and a rubbery bump. Finding a clear lane becomes the game.

**3 tickets** · Thrill 2/5 · Queasiness 1/5 · 3 on shift · 32 kW show allowance including lights · electric, no local engine plume

## Dispatch and passenger movement

12 units × 2 place(s) = **24 places**. All units accept guests together. Fill the farthest places first. Rebuild exit paths from the actual parked car positions before guests leave.

| Board | Experience incl. transitions | Clear | One full group ahead at cycle start | Ideal guests/h |
|---|---|---|---|---|
| 90 s | 120 s | 55 s | 265 s | 326 |

This estimate runs one complete roster at a time. Empty places reduce throughput. A walk-through can overlap groups if the scene tracks room occupancy.

**Operator** · Glazed booth at the front right looking across the admission edge. Attendants cover the approach and return. The guest boundary stays outside the motion envelope. In Markdown, teal traces entry and gold traces return for the first place. The interactive viewer shows the selected path. Each numbered unit has its own points in the JSON.

**Guest interface** · Seat belts. No verified model-specific minimum or maximum in this profile. [Reference examples](../SOURCES.md) apply only to their listed machines. Populate height, weight, companion, fit and accessibility rules from the selected asset. Unknown values keep eligibility undecided.

![Guest and crew layout](../svg/dodgems-map.svg)

![Fictional interface](../svg/dodgems-panel.svg)

## Motion and lights

Scatter cars in the arena with low speed steering and soft collision impulses. Fade input at the bell. Keep each final pose for the walk-off mesh.

**Finish** · violet amber blue. Model highly burnished plates, tire smears and torn vinyl corners.

**Show cue** · Roof lanes change direction on the beat. Attract at half brightness over an eight-second loop. Hold steady task lights for boarding. Fade the scenic chase in over the first fifth of motion, repeat every 2.76 s, then resolve to a stationary outline at the dock. Keep gate lighting separate.

### Show timeline

| s | Scene cue |
|---|---|
| 0–8 | Close the visible seat belts and freeze admissions |
| 8–30 | Ease into the first movement |
| 30–90 | Play the feature motion |
| 90–113 | Coast toward the home pose |
| 113–120 | Damp residual motion and confirm the dock pose |

## From truck to midway

**Scene budget** · 6 people for 330 min in · 5 people for 215 min out. Elapsed game time, including staging. Each row is a visual transition between modeled states. Engineering work, safety checks and release to service take place off screen.

### Build montage

| min | Scene cue |
|---|---|
| 0–26 | Park the closed load. Floor stacks and roof wagon with a separate car load. |
| 26–73 | Show the site changing from reserved to prepared. Reveal support props and mark the work area. |
| 73–132 | Show metal floor tiles spreading to a rectangle. |
| 132–211 | Unfold the roof trusses and striped fascia. |
| 211–297 | Roll cars in and raise collector poles against a ceiling grid. |
| 297–330 | Dress the gates, light strips and operator position. Cut to the empty preview cycle after external release. |

### Strike montage

| min | Scene cue |
|---|---|
| 0–17 | Clear the guest graph and fade to work lights. Cut to the released work scene. |
| 17–49 | Remove the queue dressing and stow light props. |
| 49–105 | Return passenger pieces to their transport poses. Reverse this reveal — roll cars in and raise collector poles against a ceiling grid. |
| 105–157 | Collapse the main silhouette in a slow reverse blend — unfold the roof trusses and striped fascia. |
| 157–194 | Close the platform or base layers — show metal floor tiles spreading to a rectangle. |
| 194–215 | Show the closed load with inventory complete. Floor stacks and roof wagon with a separate car load. |

### Placement

Give the structure a full prepared pad with a dedicated carrier route and space for separate loads. On approved grass, draw broad support pads, local ground impressions and a level floor independent of the terrain mesh. On hardstand, add rubber shadows and scuff decals. Ground approval is an external scene flag. If absent, show the transport state. No assumed soil capacity or slope tolerance.

[Site and power](../SITE.md) · [Evidence and assumptions](../SOURCES.md) · [Back to midway](../../README.md)
