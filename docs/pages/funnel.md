# Lace Cakes

![funnel cake trailer](../art/funnel.webp)

**funnel cake trailer** · Food · [Scene data](../data/funnel.json) · [3D model](../viewer.html?model=food-funnel)

> Fictional game profile. Timings, staffing, loads and controls are authored presets unless a source is explicitly named. Never use these scenes to operate, erect or approve equipment.

**Service loop** · Loop a batter ribbon into a lacy spiral, lift the golden disc and finish with a white sugar cloud.

Budget 110 s per order on a stocked line and 3 worker(s). Four orders ahead add about 440 s with a single service lane. Batch preparation can run behind the window. Mark an empty batch as waiting rather than serving an invisible item.

### Counter and supply

Orders enter left and pickup is on the right. Split the register and the preparation pose. Pass finished portions across the inner shelf. Stage deliveries behind the unit. Leave the wash point and closed waste props off the guest path.

**Fuel animation** · 1.5 kg/h LPG budget in game. Track fuel stock separately from electrical demand.

## Art and service notes

- **Inventory** · fryer baskets, sieve, fluted plates.
- **Palette** · cream red. Show a warm counter strip and slow alternating perimeter bulbs.
- **Surface story** · flour on red enamel and oily hood corners. Atmosphere cue — warm vapor.
- **Sim demand** · 3 kW electric · 3 assigned during use. Controls below describe the simulation overlay even on unpowered props.

![Guest and crew layout](../svg/funnel-map.svg)

![Fictional interface](../svg/funnel-panel.svg)


## From truck to midway

**Scene budget** · 3 people for 90 min in · 3 people for 65 min out. Elapsed game time, including staging. Each row is a visual transition between modeled states. Engineering work, safety checks and release to service take place off screen.

### Build montage

| min | Scene cue |
|---|---|
| 0–14 | Show the packed load at the reserved pitch. |
| 14–51 | Raise the awning and expose fryer baskets, sieve, fluted plates. |
| 51–76 | Reveal the dressed counter, crew and waiting marks. |
| 76–90 | Set the open state and reveal a warm counter strip and slow alternating perimeter bulbs. |

### Strike montage

| min | Scene cue |
|---|---|
| 0–10 | Stop arrivals and clear the frontage. |
| 10–32 | Close the service window, clear displayed food and roll away supply bins. |
| 32–55 | Transition to packed inventory for fryer baskets, sieve, fluted plates. |
| 55–65 | Show an empty pitch with only surface marks. |

### Placement

Reserve a serviced pitch with a firm frontage and a separate backstage access strip. On approved grass, draw broad support pads, local ground impressions and a level floor independent of the terrain mesh. On hardstand, add rubber shadows and scuff decals. Ground approval is an external scene flag. If absent, show the transport state. No assumed soil capacity or slope tolerance.

[Site and power](../SITE.md) · [Evidence and assumptions](../SOURCES.md) · [Back to midway](../../README.md)
