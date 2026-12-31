# Power Bobbin

![diesel generator trailer](../art/diesel.webp)

**diesel generator trailer** · Grounds · [Scene data](../data/diesel.json) · [3D model](../viewer.html?model=diesel)

> Fictional game profile. Timings, staffing, loads and controls are authored presets unless a source is explicitly named. Never use these scenes to operate, erect or approve equipment.

A service-side power source feeds a distribution area. Model a changing engine note, louver vibration, load gauge and a small exhaust heat shimmer above the stack. Leave the public outside the service fence.

### Scene logic

Record **load kW** as the visible state. Use a public-facing view for the open midway and a rear view during the move. Keep service traffic in the back lane. See [site plan and utilities](../SITE.md).

**Example source** · The [182 ekW reference](../SOURCES.md) gives 28, 41 and 56 L/h at half, three-quarter and full load. Animate a varying meter and fan pitch. Zero below refers to consumer load. The trailer supplies power. Do not infer capacity for a real midway from this example.

## Art and service notes

- **Inventory** · vented steel shell, silencer, bundled cable tails.
- **Palette** · amber charcoal. Show steady task spill with a small state indicator.
- **Surface story** · soot halo, dusty louvers and oily sill. Atmosphere cue — localized warm air at the exhaust outlet.
- **Sim demand** · 0 kW electric · 1 assigned during use. Controls below describe the simulation overlay even on unpowered props.

![Guest and crew layout](../svg/diesel-map.svg)

![Fictional interface](../svg/diesel-panel.svg)


## From truck to midway

**Scene budget** · 3 people for 100 min in · 3 people for 80 min out. Elapsed game time, including staging. Each row is a visual transition between modeled states. Engineering work, safety checks and release to service take place off screen.

### Build montage

| min | Scene cue |
|---|---|
| 0–15 | Show the packed load at the reserved pitch. |
| 15–57 | Show the closed enclosure, guarded yard and feeder route. |
| 57–85 | Reveal vented steel shell, silencer, bundled cable tails. |
| 85–100 | Set the open state and reveal steady task spill with a small state indicator. |

### Strike montage

| min | Scene cue |
|---|---|
| 0–12 | Stop arrivals and clear the frontage. |
| 12–40 | Fade the simulated load to zero before the parked state. |
| 40–68 | Transition to packed inventory for vented steel shell, silencer, bundled cable tails. |
| 68–80 | Show an empty pitch with only surface marks. |

### Placement

Reserve a serviced pitch with a firm frontage and a separate backstage access strip. On approved grass, draw broad support pads, local ground impressions and a level floor independent of the terrain mesh. On hardstand, add rubber shadows and scuff decals. Ground approval is an external scene flag. If absent, show the transport state. No assumed soil capacity or slope tolerance.

[Site and power](../SITE.md) · [Evidence and assumptions](../SOURCES.md) · [Back to midway](../../README.md)
