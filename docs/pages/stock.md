# Prize Pantry

![prize stock trailer](../art/stock.webp)

**prize stock trailer** · Grounds · [Scene data](../data/stock.json) · [3D model](../viewer.html?model=stock)

> Fictional game profile. Timings, staffing, loads and controls are authored presets unless a source is explicitly named. Never use these scenes to operate, erect or approve equipment.

Count plush by prize tier and send replenishment carts to game backs when hooks run low.

### Scene logic

Record **stock count** as the visible state. Use a public-facing view for the open midway and a rear view during the move. Keep service traffic in the back lane. See [site plan and utilities](../SITE.md).

## Art and service notes

- **Inventory** · clear sacks, rack shelves, tote bins.
- **Palette** · pink orange. Show steady task spill with a small state indicator.
- **Surface story** · torn film and cardboard dust. Atmosphere cue — no local engine plume in this scene.
- **Sim demand** · 0.4 kW electric · 1 assigned during use. Controls below describe the simulation overlay even on unpowered props.

![Guest and crew layout](../svg/stock-map.svg)

![Fictional interface](../svg/stock-panel.svg)


## From truck to midway

**Scene budget** · 2 people for 35 min in · 2 people for 25 min out. Elapsed game time, including staging. Each row is a visual transition between modeled states. Engineering work, safety checks and release to service take place off screen.

### Build montage

| min | Scene cue |
|---|---|
| 0–5 | Show the packed load at the reserved pitch. |
| 5–20 | Open side doors and reveal color-coded shelves. |
| 20–30 | Reveal clear sacks, rack shelves, tote bins. |
| 30–35 | Set the open state and reveal steady task spill with a small state indicator. |

### Strike montage

| min | Scene cue |
|---|---|
| 0–4 | Stop arrivals and clear the frontage. |
| 4–12 | Bag remaining plush and nest carts. |
| 12–21 | Transition to packed inventory for clear sacks, rack shelves, tote bins. |
| 21–25 | Show an empty pitch with only surface marks. |

### Placement

Reserve a serviced pitch with a firm frontage and a separate backstage access strip. On approved grass, draw broad support pads, local ground impressions and a level floor independent of the terrain mesh. On hardstand, add rubber shadows and scuff decals. Ground approval is an external scene flag. If absent, show the transport state. No assumed soil capacity or slope tolerance.

[Site and power](../SITE.md) · [Evidence and assumptions](../SOURCES.md) · [Back to midway](../../README.md)
