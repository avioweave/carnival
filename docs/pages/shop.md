# Mending Van

![mobile workshop](../art/shop.webp)

**mobile workshop** · Grounds · [Scene data](../data/shop.json) · [3D model](../viewer.html?model=shop)

> Fictional game profile. Timings, staffing, loads and controls are authored presets unless a source is explicitly named. Never use these scenes to operate, erect or approve equipment.

Track open service requests on a bench board. Workers exchange boxed parts with the ride crew through the rear service lane.

### Scene logic

Record **jobs queued** as the visible state. Use a public-facing view for the open midway and a rear view during the move. Keep service traffic in the back lane. See [site plan and utilities](../SITE.md).

## Art and service notes

- **Inventory** · drawers, vise and storage bins.
- **Palette** · red steel. Show steady task spill with a small state indicator.
- **Surface story** · scarred bench and dark fingerprints. Atmosphere cue — no local engine plume in this scene.
- **Sim demand** · 4 kW electric · 1 assigned during use. Controls below describe the simulation overlay even on unpowered props.

![Guest and crew layout](../svg/shop-map.svg)

![Fictional interface](../svg/shop-panel.svg)


## From truck to midway

**Scene budget** · 2 people for 45 min in · 2 people for 35 min out. Elapsed game time, including staging. Each row is a visual transition between modeled states. Engineering work, safety checks and release to service take place off screen.

### Build montage

| min | Scene cue |
|---|---|
| 0–7 | Show the packed load at the reserved pitch. |
| 7–26 | Swing out the tool wall and task lamps. |
| 26–38 | Reveal drawers, vise and storage bins. |
| 38–45 | Set the open state and reveal steady task spill with a small state indicator. |

### Strike montage

| min | Scene cue |
|---|---|
| 0–5 | Stop arrivals and clear the frontage. |
| 5–18 | Return tool silhouettes to drawers and close the hatch. |
| 18–30 | Transition to packed inventory for drawers, vise and storage bins. |
| 30–35 | Show an empty pitch with only surface marks. |

### Placement

Reserve a serviced pitch with a firm frontage and a separate backstage access strip. On approved grass, draw broad support pads, local ground impressions and a level floor independent of the terrain mesh. On hardstand, add rubber shadows and scuff decals. Ground approval is an external scene flag. If absent, show the transport state. No assumed soil capacity or slope tolerance.

[Site and power](../SITE.md) · [Evidence and assumptions](../SOURCES.md) · [Back to midway](../../README.md)
