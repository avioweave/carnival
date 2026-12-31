# Tidy Thread

![refuse and recycling stations](../art/trash.webp)

**refuse and recycling stations** · Grounds · [Scene data](../data/trash.json) · [3D model](../viewer.html?model=trash)

> Fictional game profile. Timings, staffing, loads and controls are authored presets unless a source is explicitly named. Never use these scenes to operate, erect or approve equipment.

A fill state grows after meal rushes. Empty bins from a side route without dragging bags through the food line.

### Scene logic

Record **fill fraction** as the visible state. Use a public-facing view for the open midway and a rear view during the move. Keep service traffic in the back lane. See [site plan and utilities](../SITE.md).

## Art and service notes

- **Inventory** · molded wheeled bins and hinged covers.
- **Palette** · blue charcoal. Show reflected midway color and no powered decorative lamps.
- **Surface story** · lid scuffs and wheel grime. Atmosphere cue — no local engine plume in this scene.
- **Sim demand** · 0 kW electric · 1 assigned during use. Controls below describe the simulation overlay even on unpowered props.

![Guest and crew layout](../svg/trash-map.svg)

![Fictional interface](../svg/trash-panel.svg)


## From truck to midway

**Scene budget** · 1 people for 15 min in · 1 people for 10 min out. Elapsed game time, including staging. Each row is a visual transition between modeled states. Engineering work, safety checks and release to service take place off screen.

### Build montage

| min | Scene cue |
|---|---|
| 0–2 | Show the packed load at the reserved pitch. |
| 2–9 | Place paired bins at the downstream side of tables. |
| 9–13 | Reveal molded wheeled bins and hinged covers. |
| 13–15 | Set the open state and reveal reflected midway color and no powered decorative lamps. |

### Strike montage

| min | Scene cue |
|---|---|
| 0–2 | Stop arrivals and clear the frontage. |
| 2–5 | Swap full liners for closed transport bins. |
| 5–8 | Transition to packed inventory for molded wheeled bins and hinged covers. |
| 8–10 | Show an empty pitch with only surface marks. |

### Placement

Use a prepared walking surface with clear passage at each end. On approved grass, draw broad support pads, local ground impressions and a level floor independent of the terrain mesh. On hardstand, add rubber shadows and scuff decals. Ground approval is an external scene flag. If absent, show the transport state. No assumed soil capacity or slope tolerance.

[Site and power](../SITE.md) · [Evidence and assumptions](../SOURCES.md) · [Back to midway](../../README.md)
