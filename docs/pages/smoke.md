# Smoky Selvage

![barbecue pit trailer](../art/smoke.webp)

**barbecue pit trailer** · Food · [Scene data](../data/smoke.json) · [3D model](../viewer.html?model=food-smoke)

> Fictional game profile. Timings, staffing, loads and controls are authored presets unless a source is explicitly named. Never use these scenes to operate, erect or approve equipment.

**Service loop** · Lift the barrel lid to reveal a mahogany rib rack. Serve prepared portions from a separate window.

Budget 85 s per order on a stocked line and 3 worker(s). Four orders ahead add about 340 s with a single service lane. Batch preparation can run behind the window. Mark an empty batch as waiting rather than serving an invisible item.

### Counter and supply

Orders enter left and pickup is on the right. Split the register and the preparation pose. Pass finished portions across the inner shelf. Stage deliveries behind the unit. Leave the wash point and closed waste props off the guest path.

**Fuel animation** · 0 kg/h LPG budget in game. Wood is tracked separately as a prop.

## Art and service notes

- **Inventory** · offset smoker, split wood bin, carving board.
- **Palette** · black copper. Show a warm counter strip and slow alternating perimeter bulbs.
- **Surface story** · stack soot and worn black paint. Atmosphere cue — wood smoke, ambient wood stock.
- **Sim demand** · 1 kW electric · 3 assigned during use. Controls below describe the simulation overlay even on unpowered props.

![Guest and crew layout](../svg/smoke-map.svg)

![Fictional interface](../svg/smoke-panel.svg)


## From truck to midway

**Scene budget** · 2 people for 45 min in · 2 people for 35 min out. Elapsed game time, including staging. Each row is a visual transition between modeled states. Engineering work, safety checks and release to service take place off screen.

### Build montage

| min | Scene cue |
|---|---|
| 0–7 | Show the packed load at the reserved pitch. |
| 7–26 | Raise the awning and expose offset smoker, split wood bin, carving board. |
| 26–38 | Reveal the dressed counter, crew and waiting marks. |
| 38–45 | Set the open state and reveal a warm counter strip and slow alternating perimeter bulbs. |

### Strike montage

| min | Scene cue |
|---|---|
| 0–5 | Stop arrivals and clear the frontage. |
| 5–18 | Close the service window, clear displayed food and roll away supply bins. |
| 18–30 | Transition to packed inventory for offset smoker, split wood bin, carving board. |
| 30–35 | Show an empty pitch with only surface marks. |

### Placement

Reserve a serviced pitch with a firm frontage and a separate backstage access strip. On approved grass, draw broad support pads, local ground impressions and a level floor independent of the terrain mesh. On hardstand, add rubber shadows and scuff decals. Ground approval is an external scene flag. If absent, show the transport state. No assumed soil capacity or slope tolerance.

[Site and power](../SITE.md) · [Evidence and assumptions](../SOURCES.md) · [Back to midway](../../README.md)
