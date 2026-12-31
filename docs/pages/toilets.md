# Comfort Row

![portable toilets and wash point](../art/toilets.webp)

**portable toilets and wash point** · Grounds · [Scene data](../data/toilets.json) · [3D model](../viewer.html?model=toilets)

> Fictional game profile. Timings, staffing, loads and controls are authored presets unless a source is explicitly named. Never use these scenes to operate, erect or approve equipment.

Place an accessible unit and wash point at the end of a bank. A separate service lane behind the cabins admits a pump truck.

### Scene logic

Record **service due** as the visible state. Use a public-facing view for the open midway and a rear view during the move. Keep service traffic in the back lane. See [site plan and utilities](../SITE.md).

## Art and service notes

- **Inventory** · ribbed plastic doors, sinks and indicator slides.
- **Palette** · blue white. Show reflected midway color and no powered decorative lamps.
- **Surface story** · threshold grit and chalked roof panels. Atmosphere cue — no local engine plume in this scene.
- **Sim demand** · 0 kW electric · 1 assigned during use. Controls below describe the simulation overlay even on unpowered props.

![Guest and crew layout](../svg/toilets-map.svg)

![Fictional interface](../svg/toilets-panel.svg)


## From truck to midway

**Scene budget** · 3 people for 55 min in · 3 people for 40 min out. Elapsed game time, including staging. Each row is a visual transition between modeled states. Engineering work, safety checks and release to service take place off screen.

### Build montage

| min | Scene cue |
|---|---|
| 0–8 | Show the packed load at the reserved pitch. |
| 8–31 | Line up the molded cabins and handwash station. |
| 31–47 | Reveal ribbed plastic doors, sinks and indicator slides. |
| 47–55 | Set the open state and reveal reflected midway color and no powered decorative lamps. |

### Strike montage

| min | Scene cue |
|---|---|
| 0–6 | Stop arrivals and clear the frontage. |
| 6–20 | Swap occupied indicators to closed and reveal the transport rack. |
| 20–34 | Transition to packed inventory for ribbed plastic doors, sinks and indicator slides. |
| 34–40 | Show an empty pitch with only surface marks. |

### Placement

Reserve a serviced pitch with a firm frontage and a separate backstage access strip. On approved grass, draw broad support pads, local ground impressions and a level floor independent of the terrain mesh. On hardstand, add rubber shadows and scuff decals. Ground approval is an external scene flag. If absent, show the transport state. No assumed soil capacity or slope tolerance.

[Site and power](../SITE.md) · [Evidence and assumptions](../SOURCES.md) · [Back to midway](../../README.md)
