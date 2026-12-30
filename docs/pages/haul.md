# Long Spool

![road tractor and folded ride](../art/haul.webp)

**road tractor and folded ride** · Grounds · [Scene data](../data/haul.json)

> Fictional game profile. Timings, staffing, loads and controls are authored presets unless a source is explicitly named. Never use these scenes to operate, erect or approve equipment.

A tractor backs into the empty lot with a colorful low load. Keep an articulated hitch transform and record each trailer parking pose before the midway opens.

### Scene logic

Record **trailer ID** as the visible state. Use a public-facing view for the open midway and a rear view during the move. Keep service traffic in the back lane. See [site plan and utilities](../SITE.md).

## Art and service notes

- **Inventory** · fifth-wheel deck, tarps, strapped light bars.
- **Palette** · silver red. Show reflected midway color and no powered decorative lamps.
- **Surface story** · diesel stack heat, brake dust and road spray. Atmosphere cue — localized warm air at the exhaust outlet.
- **Sim demand** · 0 kW electric · 1 assigned during use. Controls below describe the simulation overlay even on unpowered props.

![Guest and crew layout](../svg/haul-map.svg)

![Fictional interface](../svg/haul-panel.svg)


## From truck to midway

**Scene budget** · 2 people for 40 min in · 2 people for 35 min out. Elapsed game time, including staging. Each row is a visual transition between modeled states. Engineering work, safety checks and release to service take place off screen.

### Build montage

| min | Scene cue |
|---|---|
| 0–6 | Show the packed load at the reserved pitch. |
| 6–23 | Separate the cab silhouette from the parked ride load. |
| 23–34 | Reveal fifth-wheel deck, tarps, strapped light bars. |
| 34–40 | Set the open state and reveal reflected midway color and no powered decorative lamps. |

### Strike montage

| min | Scene cue |
|---|---|
| 0–5 | Stop arrivals and clear the frontage. |
| 5–18 | Restore the closed trailer shell and coupled tractor pose. |
| 18–30 | Transition to packed inventory for fifth-wheel deck, tarps, strapped light bars. |
| 30–35 | Show an empty pitch with only surface marks. |

### Placement

Reserve a serviced pitch with a firm frontage and a separate backstage access strip. On approved grass, draw broad support pads, local ground impressions and a level floor independent of the terrain mesh. On hardstand, add rubber shadows and scuff decals. Ground approval is an external scene flag. If absent, show the transport state. No assumed soil capacity or slope tolerance.

[Site and power](../SITE.md) · [Evidence and assumptions](../SOURCES.md) · [Back to midway](../../README.md)
