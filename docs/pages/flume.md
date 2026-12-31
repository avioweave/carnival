# Waterfall Weft

![portable flume, log ride](../art/flume.webp)

**portable flume, log ride** · Rides · [Scene data](../data/flume.json) · [3D model](../viewer.html?model=flume)

> Fictional game profile. Timings, staffing, loads and controls are authored presets unless a source is explicitly named. Never use these scenes to operate, erect or approve equipment.

The floating boat meets a lift, tips into daylight and sends a fan of spray past the last row.

**4 tickets** · Thrill 3/5 · Queasiness 2/5 · 4 on shift · 82 kW show allowance including lights · electric, no local engine plume

## Dispatch and passenger movement

1 units × 4 place(s) = **4 places**. All units accept guests together. Fill the farthest places first.

| Board | Experience incl. transitions | Clear | One full group ahead at cycle start | Ideal guests/h |
|---|---|---|---|---|
| 28 s | 105 s | 16 s | 149 s | 96 |

This estimate runs one complete roster at a time. Empty places reduce throughput. A walk-through can overlap groups if the scene tracks room occupancy.

**Operator** · Glazed booth at the front right looking across the admission edge. Attendants cover the approach and return. The guest boundary stays outside the motion envelope. In Markdown, teal traces entry and gold traces return for the first place. The interactive viewer shows the selected path. Each numbered unit has its own points in the JSON.

**Guest interface** · Boat seating and station gates. No verified model-specific minimum or maximum in this profile. [Reference examples](../SOURCES.md) apply only to their listed machines. Populate height, weight, companion, fit and accessibility rules from the selected asset. Unknown values keep eligibility undecided.

![Guest and crew layout](../svg/flume-map.svg)

![Fictional interface](../svg/flume-panel.svg)

## Motion and lights

Follow a trough spline, blending from bobbing to conveyor motion, a descent and a wake spreading into the catch pool. Ease to a platform stop.

**Finish** · blue green cedar. Model fiberglass waterline, mineral haze and worn bow rails.

**Show cue** · Blue edge runners end in a white splash. Attract at half brightness over an eight-second loop. Hold steady task lights for boarding. Fade the scenic chase in over the first fifth of motion, repeat every 2.34 s, then resolve to a stationary outline at the dock. Keep gate lighting separate.

### Show timeline

| s | Scene cue |
|---|---|
| 0–7 | Close the visible boat seating and station gates and freeze admissions |
| 7–26 | Ease into the first movement |
| 26–79 | Play the feature motion |
| 79–99 | Coast toward the home pose |
| 99–105 | Damp residual motion and confirm the dock pose |

## From truck to midway

**Scene budget** · 9 people for 660 min in · 8 people for 440 min out. Elapsed game time, including staging. Each row is a visual transition between modeled states. Engineering work, safety checks and release to service take place off screen.

### Build montage

| min | Scene cue |
|---|---|
| 0–53 | Park the closed load. Nested channels, lift carrier and pump trailer. |
| 53–145 | Show the site changing from reserved to prepared. Reveal support props and mark the work area. |
| 145–264 | Show a lined lower basin and dock. |
| 264–422 | Add raised chute and sloped return. |
| 422–594 | Reveal water level, boats and spray effects. |
| 594–660 | Dress the gates, light strips and operator position. Cut to the empty preview cycle after external release. |

### Strike montage

| min | Scene cue |
|---|---|
| 0–35 | Clear the guest graph and fade to work lights. Cut to the released work scene. |
| 35–101 | Remove the queue dressing and stow light props. |
| 101–216 | Return passenger pieces to their transport poses. Reverse this reveal — reveal water level, boats and spray effects. |
| 216–321 | Collapse the main silhouette in a slow reverse blend — add raised chute and sloped return. |
| 321–396 | Close the platform or base layers — show a lined lower basin and dock. |
| 396–440 | Show the closed load with inventory complete. Nested channels, lift carrier and pump trailer. |

### Placement

Give the structure a full prepared pad with a dedicated carrier route and space for separate loads. On approved grass, draw broad support pads, local ground impressions and a level floor independent of the terrain mesh. On hardstand, add rubber shadows and scuff decals. Ground approval is an external scene flag. If absent, show the transport state. No assumed soil capacity or slope tolerance.

[Site and power](../SITE.md) · [Evidence and assumptions](../SOURCES.md) · [Back to midway](../../README.md)
