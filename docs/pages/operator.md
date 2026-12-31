# Control Thimble

![operator kiosk](../art/operator.webp)

**operator kiosk** · Grounds · [Scene data](../data/operator.json) · [3D model](../viewer.html?model=operator)

> Fictional game profile. Timings, staffing, loads and controls are authored presets unless a source is explicitly named. Never use these scenes to operate, erect or approve equipment.

The attendant faces the dispatch area with the return gate in peripheral view. Link this prop to the selected ride page and animate the same indicators.

### Scene logic

Record **ride status** as the visible state. Use a public-facing view for the open midway and a rear view during the move. Keep service traffic in the back lane. See [site plan and utilities](../SITE.md).

## Art and service notes

- **Inventory** · glazed shelter, stool, console and radio.
- **Palette** · navy cream. Show steady task spill with a small state indicator.
- **Surface story** · sun haze, worn push faces and shoe marks. Atmosphere cue — no local engine plume in this scene.
- **Sim demand** · 0.5 kW electric · 1 assigned during use. Controls below describe the simulation overlay even on unpowered props.

![Guest and crew layout](../svg/operator-map.svg)

![Fictional interface](../svg/operator-panel.svg)


## From truck to midway

**Scene budget** · 2 people for 40 min in · 2 people for 30 min out. Elapsed game time, including staging. Each row is a visual transition between modeled states. Engineering work, safety checks and release to service take place off screen.

### Build montage

| min | Scene cue |
|---|---|
| 0–6 | Show the packed load at the reserved pitch. |
| 6–23 | Open glare hood and reveal the selected panel. |
| 23–34 | Reveal glazed shelter, stool, console and radio. |
| 34–40 | Set the open state and reveal steady task spill with a small state indicator. |

### Strike montage

| min | Scene cue |
|---|---|
| 0–4 | Stop arrivals and clear the frontage. |
| 4–15 | Blank the panel and cover the windows. |
| 15–26 | Transition to packed inventory for glazed shelter, stool, console and radio. |
| 26–30 | Show an empty pitch with only surface marks. |

### Placement

Reserve a serviced pitch with a firm frontage and a separate backstage access strip. On approved grass, draw broad support pads, local ground impressions and a level floor independent of the terrain mesh. On hardstand, add rubber shadows and scuff decals. Ground approval is an external scene flag. If absent, show the transport state. No assumed soil capacity or slope tolerance.

[Site and power](../SITE.md) · [Evidence and assumptions](../SOURCES.md) · [Back to midway](../../README.md)
