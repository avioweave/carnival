# Satin Carousel

![merry-go-round, galloper](../art/carousel.webp)

**merry-go-round, galloper** · Rides · [Scene data](../data/carousel.json) · [3D model](../viewer.html?model=carousel)

> Fictional game profile. Timings, staffing, loads and controls are authored presets unless a source is explicitly named. Never use these scenes to operate, erect or approve equipment.

An outside horse passes the same waving parent on each lap. Inside mounts move more slowly across the background.

**3 tickets** · Thrill 1/5 · Queasiness 1/5 · 2 on shift · 16 kW show allowance including lights · electric, no local engine plume

## Dispatch and passenger movement

24 units × 1 place(s) = **24 places**. All units accept guests together. Fill the farthest places first. The manifest models individual mounts. The scenic carriage is unoccupied.

| Board | Experience incl. transitions | Clear | One full group ahead at cycle start | Ideal guests/h |
|---|---|---|---|---|
| 100 s | 125 s | 75 s | 300 s | 288 |

This estimate runs one complete roster at a time. Empty places reduce throughput. A walk-through can overlap groups if the scene tracks room occupancy.

**Operator** · Open podium at the front right looking across the admission edge. Attendants cover the approach and return. The guest boundary stays outside the motion envelope. In Markdown, teal traces entry and gold traces return for the first place. The interactive viewer shows the selected path. Each numbered unit has its own points in the JSON.

**Guest interface** · Mount belt or carriage entry. 36 in accompanied, 42 in alone on one listed carousel. [Reference examples](../SOURCES.md) apply only to their listed machines. Populate height, weight, companion, fit and accessibility rules from the selected asset. Unknown values keep eligibility undecided.

![Guest and crew layout](../svg/carousel-map.svg)

![Fictional interface](../svg/carousel-panel.svg)

## Motion and lights

Turn the floor as one piece. Offset neighboring vertical cranks, leave the carriage static relative to the deck and taper speed into a music-box stop.

**Finish** · cream ruby gold. Model carved or glass-fiber horses, shiny saddles and brass pole hand marks.

**v9 model upgrade** · Twelve inner uprights now land on a drum plinth and join a collar under the canopy; the walking deck stays separate. Lamps face outward from the vertical fascia. Polished brass poles sit 318 mm ahead of the horse seat origins and carry deck and roof collars. The four chariots ride level; the remaining twenty positions rise and fall (per the v9 drop's own `Organs.md`, "Satin Carousel" section). Replaces the previous v5 model — see [Scene data](../data/carousel.json) for the measured 16.12 × 20.93 m footprint now wired into the sitewide layout.

**Shared paint/UV atlas** · The horses, sleigh and chariot artwork (textures/paintings.png, textures/scenes.png, textures/brocade.png, 1254×1254 each) ships two resolution tiers. The near tier (full 1254×1254, WebP-compressed, embedded directly in this ride's `docs/models/carousel.glb`) is used for this ride's own close, rider-proximity view. A new far tier — `docs/textures/{paintings,scenes,brocade}-far.webp` at 256×256, generated from the same source art, alongside a copy of `atlas-layout.json` for the shared UV rectangles — is reserved for future midway scenery viewed from further away (the still-excluded Selvage Serenade/Pocket Pleat organ pieces reuse the same atlas for their trailer wings and saddlecloth-style trim per the v9 drop's `Organs.md`, "Paint and UV workflow" section). See [docs/textures/README.md](../textures/README.md) for why this tier was added and how to reuse it.

**Show cue** · Steady amber mirrors with a slow scallop ripple. Attract at half brightness over an eight-second loop. Hold steady task lights for boarding. Fade the scenic chase in over the first fifth of motion, repeat every 3.18 s, then resolve to a stationary outline at the dock. Keep gate lighting separate.

### Show timeline

| s | Scene cue |
|---|---|
| 0–9 | Close the visible mount belt or carriage entry and freeze admissions |
| 9–31 | Ease into the first movement |
| 31–94 | Play the feature motion |
| 94–118 | Coast toward the home pose |
| 118–125 | Damp residual motion and confirm the dock pose |

## From truck to midway

**Scene budget** · 6 people for 300 min in · 5 people for 200 min out. Elapsed game time, including staging. Each row is a visual transition between modeled states. Engineering work, safety checks and release to service take place off screen.

### Build montage

| min | Scene cue |
|---|---|
| 0–24 | Park the closed load. Center pole wagon, segmented floor and horse van. |
| 24–66 | Show the site changing from reserved to prepared. Reveal support props and mark the work area. |
| 66–120 | Tile circular floor wedges around the central organ. |
| 120–192 | Open canopy spars and lower the striped valance. |
| 192–270 | Reveal horses on poles in two staggered rings. |
| 270–300 | Dress the gates, light strips and operator position. Cut to the empty preview cycle after external release. |

### Strike montage

| min | Scene cue |
|---|---|
| 0–16 | Clear the guest graph and fade to work lights. Cut to the released work scene. |
| 16–46 | Remove the queue dressing and stow light props. |
| 46–98 | Return passenger pieces to their transport poses. Reverse this reveal — reveal horses on poles in two staggered rings. |
| 98–146 | Collapse the main silhouette in a slow reverse blend — open canopy spars and lower the striped valance. |
| 146–180 | Close the platform or base layers — tile circular floor wedges around the central organ. |
| 180–200 | Show the closed load with inventory complete. Center pole wagon, segmented floor and horse van. |

### Placement

Give the structure a full prepared pad with a dedicated carrier route and space for separate loads. On approved grass, draw broad support pads, local ground impressions and a level floor independent of the terrain mesh. On hardstand, add rubber shadows and scuff decals. Ground approval is an external scene flag. If absent, show the transport state. No assumed soil capacity or slope tolerance.

[Site and power](../SITE.md) · [Evidence and assumptions](../SOURCES.md) · [Back to midway](../../README.md)
