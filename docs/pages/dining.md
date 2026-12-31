# Table Weave

![picnic canopy](../art/dining.webp)

**picnic canopy** · Grounds · [Scene data](../data/dining.json) · [3D model](../viewer.html?model=dining)

> Fictional game profile. Timings, staffing, loads and controls are authored presets unless a source is explicitly named. Never use these scenes to operate, erect or approve equipment.

Seats turn over as food orders arrive. Keep a clear aisle and open table ends for mobility devices.

### Scene logic

Record **open tables** as the visible state. Use a public-facing view for the open midway and a rear view during the move. Keep service traffic in the back lane. See [site plan and utilities](../SITE.md).

## Art and service notes

- **Inventory** · wood tops, folding legs and fabric roof.
- **Palette** · green cream. Show steady task spill with a small state indicator.
- **Surface story** · cup rings, ketchup flecks and ground wear. Atmosphere cue — no local engine plume in this scene.
- **Sim demand** · 0.5 kW electric · 1 assigned during use. Controls below describe the simulation overlay even on unpowered props.

![Guest and crew layout](../svg/dining-map.svg)

![Fictional interface](../svg/dining-panel.svg)


## From truck to midway

**Scene budget** · 4 people for 85 min in · 4 people for 60 min out. Elapsed game time, including staging. Each row is a visual transition between modeled states. Engineering work, safety checks and release to service take place off screen.

### Build montage

| min | Scene cue |
|---|---|
| 0–13 | Show the packed load at the reserved pitch. |
| 13–48 | Unfold the roof silhouette and fan tables into rows. |
| 48–72 | Reveal wood tops, folding legs and fabric roof. |
| 72–85 | Set the open state and reveal steady task spill with a small state indicator. |

### Strike montage

| min | Scene cue |
|---|---|
| 0–9 | Stop arrivals and clear the frontage. |
| 9–30 | Stack benches on the table wagon. |
| 30–51 | Transition to packed inventory for wood tops, folding legs and fabric roof. |
| 51–60 | Show an empty pitch with only surface marks. |

### Placement

Use a prepared walking surface with clear passage at each end. On approved grass, draw broad support pads, local ground impressions and a level floor independent of the terrain mesh. On hardstand, add rubber shadows and scuff decals. Ground approval is an external scene flag. If absent, show the transport state. No assumed soil capacity or slope tolerance.

[Site and power](../SITE.md) · [Evidence and assumptions](../SOURCES.md) · [Back to midway](../../README.md)
