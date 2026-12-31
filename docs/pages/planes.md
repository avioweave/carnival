# Flying Shuttles

![flying planes, kiddie jets](../art/planes.webp)

**flying planes, kiddie jets** · Rides · [Scene data](../data/planes.json) · [3D model](../viewer.html?model=planes)

> Fictional game profile. Timings, staffing, loads and controls are authored presets unless a source is explicitly named. Never use these scenes to operate, erect or approve equipment.

The pilot pulls a little lever and the horizon sinks. The next plane can be flying much lower.

**2 tickets** · Thrill 2/5 · Queasiness 1/5 · 2 on shift · 10 kW show allowance including lights · electric, no local engine plume

## Dispatch and passenger movement

8 units × 2 place(s) = **16 places**. All units accept guests together. Fill the farthest places first.

| Board | Experience incl. transitions | Clear | One full group ahead at cycle start | Ideal guests/h |
|---|---|---|---|---|
| 80 s | 100 s | 50 s | 230 s | 250 |

This estimate runs one complete roster at a time. Empty places reduce throughput. A walk-through can overlap groups if the scene tracks room occupancy.

**Operator** · Open podium at the front right looking across the admission edge. Attendants cover the approach and return. The guest boundary stays outside the motion envelope. In Markdown, teal traces entry and gold traces return for the first place. The interactive viewer shows the selected path. Each numbered unit has its own points in the JSON.

**Guest interface** · Individual lap belts. 36 in accompanied or 42 alone for a listed plane attraction. [Reference examples](../SOURCES.md) apply only to their listed machines. Populate height, weight, companion, fit and accessibility rules from the selected asset. Unknown values keep eligibility undecided.

![Guest and crew layout](../svg/planes-map.svg)

![Fictional interface](../svg/planes-panel.svg)

## Motion and lights

Orbit the central spindle. Blend each arm between low and high poses using passenger input. Return every fuselage to boarding height and idle decorative propellers.

**Finish** · red cyan butter. Model painted aluminum wing seams, worn grips and rubber cockpit edges.

**Show cue** · Wingtip pairs alternate against a revolving beacon. Attract at half brightness over an eight-second loop. Hold steady task lights for boarding. Fade the scenic chase in over the first fifth of motion, repeat every 2.76 s, then resolve to a stationary outline at the dock. Keep gate lighting separate.

### Show timeline

| s | Scene cue |
|---|---|
| 0–7 | Close the visible individual lap belts and freeze admissions |
| 7–25 | Ease into the first movement |
| 25–75 | Play the feature motion |
| 75–94 | Coast toward the home pose |
| 94–100 | Damp residual motion and confirm the dock pose |

## From truck to midway

**Scene budget** · 3 people for 100 min in · 3 people for 65 min out. Elapsed game time, including staging. Each row is a visual transition between modeled states. Engineering work, safety checks and release to service take place off screen.

### Build montage

| min | Scene cue |
|---|---|
| 0–8 | Park the closed load. Folded lift arms and fuselage cradles. |
| 8–22 | Show the site changing from reserved to prepared. Reveal support props and mark the work area. |
| 22–40 | Spread the stepped boarding floor. |
| 40–64 | Show paired pivot arms extending from the pylon. |
| 64–90 | Move plane shells out of the side racks and open their wings. |
| 90–100 | Dress the gates, light strips and operator position. Cut to the empty preview cycle after external release. |

### Strike montage

| min | Scene cue |
|---|---|
| 0–5 | Clear the guest graph and fade to work lights. Cut to the released work scene. |
| 5–15 | Remove the queue dressing and stow light props. |
| 15–32 | Return passenger pieces to their transport poses. Reverse this reveal — move plane shells out of the side racks and open their wings. |
| 32–47 | Collapse the main silhouette in a slow reverse blend — show paired pivot arms extending from the pylon. |
| 47–58 | Close the platform or base layers — spread the stepped boarding floor. |
| 58–65 | Show the closed load with inventory complete. Folded lift arms and fuselage cradles. |

### Placement

Use a prepared pitch with a clear rear service lane and separate queue frontage. On approved grass, draw broad support pads, local ground impressions and a level floor independent of the terrain mesh. On hardstand, add rubber shadows and scuff decals. Ground approval is an external scene flag. If absent, show the transport state. No assumed soil capacity or slope tolerance.

[Site and power](../SITE.md) · [Evidence and assumptions](../SOURCES.md) · [Back to midway](../../README.md)
