# Rolling Eyelet

![rocking cage wheel, looping tubs](../art/rock.webp)

**rocking cage wheel, looping tubs** · Rides · [Scene data](../data/rock.json) · [3D model](../viewer.html?model=rock)

> Fictional game profile. Timings, staffing, loads and controls are authored presets unless a source is explicitly named. Never use these scenes to operate, erect or approve equipment.

The horizon flips as the rider rocks a round cage inside a turning wheel.

**4 tickets** · Thrill 4/5 · Queasiness 5/5 · 2 on shift · 22 kW show allowance including lights · electric, no local engine plume

## Dispatch and passenger movement

8 units × 2 place(s) = **16 places**. Exchange 1 unit(s) at the fixed dock per stop. 8 stops serve a full roster. Show about 18.8 s in and 11.9 s out per group, including index pauses. Show unloading before boarding at each exchange. Hide waiting groups behind the front gate during index motion. Group IDs describe a visual roster only.

| Board | Experience incl. transitions | Clear | One full group ahead at cycle start | Ideal guests/h |
|---|---|---|---|---|
| 150 s | 110 s | 95 s | 355 s | 162 |

This estimate runs one complete roster at a time. Empty places reduce throughput. A walk-through can overlap groups if the scene tracks room occupancy.

**Operator** · Open podium at the front right looking across the admission edge. Attendants cover the approach and return. The guest boundary stays outside the motion envelope. In Markdown, teal traces entry and gold traces return for the first place. The interactive viewer shows the selected path. Each numbered unit has its own points in the JSON.

**Guest interface** · Mesh cage rail. No verified model-specific minimum or maximum in this profile. [Reference examples](../SOURCES.md) apply only to their listed machines. Populate height, weight, companion, fit and accessibility rules from the selected asset. Unknown values keep eligibility undecided.

![Guest and crew layout](../svg/rock-map.svg)

![Fictional interface](../svg/rock-panel.svg)

## Motion and lights

Drive a single wheel and assign a separate pitch joint to each cage. Limit passenger input to the show interval and center each cage at the dock.

**Finish** · orange purple ivory. Model polished cage rods and pad seams.

**Show cue** · A running outline traces one cage at a time. Attract at half brightness over an eight-second loop. Hold steady task lights for boarding. Fade the scenic chase in over the first fifth of motion, repeat every 1.92 s, then resolve to a stationary outline at the dock. Keep gate lighting separate.

### Show timeline

| s | Scene cue |
|---|---|
| 0–8 | Close the visible mesh cage rail and freeze admissions |
| 8–28 | Ease into the first movement |
| 28–82 | Play the feature motion |
| 82–103 | Coast toward the home pose |
| 103–110 | Damp residual motion and confirm the dock pose |

## From truck to midway

**Scene budget** · 4 people for 175 min in · 4 people for 110 min out. Elapsed game time, including staging. Each row is a visual transition between modeled states. Engineering work, safety checks and release to service take place off screen.

### Build montage

| min | Scene cue |
|---|---|
| 0–14 | Park the closed load. Spoke bed with eight ball cages. |
| 14–38 | Show the site changing from reserved to prepared. Reveal support props and mark the work area. |
| 38–70 | Open the narrow dock. |
| 70–112 | Spread the wheel spokes around the axle. |
| 112–158 | Show round cages in contrasting pairs. |
| 158–175 | Dress the gates, light strips and operator position. Cut to the empty preview cycle after external release. |

### Strike montage

| min | Scene cue |
|---|---|
| 0–9 | Clear the guest graph and fade to work lights. Cut to the released work scene. |
| 9–25 | Remove the queue dressing and stow light props. |
| 25–54 | Return passenger pieces to their transport poses. Reverse this reveal — show round cages in contrasting pairs. |
| 54–80 | Collapse the main silhouette in a slow reverse blend — spread the wheel spokes around the axle. |
| 80–99 | Close the platform or base layers — open the narrow dock. |
| 99–110 | Show the closed load with inventory complete. Spoke bed with eight ball cages. |

### Placement

Use a prepared pitch with a clear rear service lane and separate queue frontage. On approved grass, draw broad support pads, local ground impressions and a level floor independent of the terrain mesh. On hardstand, add rubber shadows and scuff decals. Ground approval is an external scene flag. If absent, show the transport state. No assumed soil capacity or slope tolerance.

[Site and power](../SITE.md) · [Evidence and assumptions](../SOURCES.md) · [Back to midway](../../README.md)
