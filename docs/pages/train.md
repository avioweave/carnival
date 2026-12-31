# Spool Express

![miniature railway, kiddie train](../art/train.webp)

**miniature railway, kiddie train** · Rides · [Scene data](../data/train.json) · [3D model](../viewer.html?model=train)

> Fictional game profile. Timings, staffing, loads and controls are authored presets unless a source is explicitly named. Never use these scenes to operate, erect or approve equipment.

The whistle announces a gentle tour behind the booths. Each car clicks over the same track joints.

**2 tickets** · Thrill 1/5 · Queasiness 1/5 · 2 on shift · 6 kW show allowance including lights · electric, no local engine plume

## Dispatch and passenger movement

5 units × 4 place(s) = **20 places**. All units accept guests together. Fill the farthest places first.

| Board | Experience incl. transitions | Clear | One full group ahead at cycle start | Ideal guests/h |
|---|---|---|---|---|
| 80 s | 150 s | 55 s | 285 s | 252 |

This estimate runs one complete roster at a time. Empty places reduce throughput. A walk-through can overlap groups if the scene tracks room occupancy.

**Operator** · Open podium at the front right looking across the admission edge. Attendants cover the approach and return. The guest boundary stays outside the motion envelope. In Markdown, teal traces entry and gold traces return for the first place. The interactive viewer shows the selected path. Each numbered unit has its own points in the JSON.

**Guest interface** · Coach doors. No verified model-specific minimum or maximum in this profile. [Reference examples](../SOURCES.md) apply only to their listed machines. Populate height, weight, companion, fit and accessibility rules from the selected asset. Unknown values keep eligibility undecided.

![Guest and crew layout](../svg/train-map.svg)

![Fictional interface](../svg/train-panel.svg)

## Motion and lights

Follow a rounded loop by arc length with each truck sampling the rail separately. Play wheel ticks at joints and stop the locomotive past the passenger gate.

**Finish** · forest red brass. Model stainless rails, wheel-edge shine and dusty kickboards.

**Show cue** · Warm carriage dots with a white headlamp. Attract at half brightness over an eight-second loop. Hold steady task lights for boarding. Fade the scenic chase in over the first fifth of motion, repeat every 3.18 s, then resolve to a stationary outline at the dock. Keep gate lighting separate.

### Show timeline

| s | Scene cue |
|---|---|
| 0–10 | Close the visible coach doors and freeze admissions |
| 10–38 | Ease into the first movement |
| 38–112 | Play the feature motion |
| 112–141 | Coast toward the home pose |
| 141–150 | Damp residual motion and confirm the dock pose |

## From truck to midway

**Scene budget** · 4 people for 140 min in · 3 people for 90 min out. Elapsed game time, including staging. Each row is a visual transition between modeled states. Engineering work, safety checks and release to service take place off screen.

### Build montage

| min | Scene cue |
|---|---|
| 0–11 | Park the closed load. Battery locomotive, car rack and curved rail bundles. |
| 11–31 | Show the site changing from reserved to prepared. Reveal support props and mark the work area. |
| 31–56 | Draw the station mat and perimeter line. |
| 56–90 | Place the oval and scenic tunnel in sections. |
| 90–126 | Show connected coaches and a lantern on the last car. |
| 126–140 | Dress the gates, light strips and operator position. Cut to the empty preview cycle after external release. |

### Strike montage

| min | Scene cue |
|---|---|
| 0–7 | Clear the guest graph and fade to work lights. Cut to the released work scene. |
| 7–21 | Remove the queue dressing and stow light props. |
| 21–44 | Return passenger pieces to their transport poses. Reverse this reveal — show connected coaches and a lantern on the last car. |
| 44–66 | Collapse the main silhouette in a slow reverse blend — place the oval and scenic tunnel in sections. |
| 66–81 | Close the platform or base layers — draw the station mat and perimeter line. |
| 81–90 | Show the closed load with inventory complete. Battery locomotive, car rack and curved rail bundles. |

### Placement

Use a prepared pitch with a clear rear service lane and separate queue frontage. On approved grass, draw broad support pads, local ground impressions and a level floor independent of the terrain mesh. On hardstand, add rubber shadows and scuff decals. Ground approval is an external scene flag. If absent, show the transport state. No assumed soil capacity or slope tolerance.

[Site and power](../SITE.md) · [Evidence and assumptions](../SOURCES.md) · [Back to midway](../../README.md)
