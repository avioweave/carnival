# Sleeper Stitch

![crew bunkhouse](../art/bunk.webp)

**crew bunkhouse** · Grounds · [Scene data](../data/bunk.json) · [3D model](../viewer.html?model=bunk)

> Fictional game profile. Timings, staffing, loads and controls are authored presets unless a source is explicitly named. Never use these scenes to operate, erect or approve equipment.

A row of tiny private doors faces the crew yard. Dim cabin lights in sequence after close. Keep this area out of the public route graph.

### Scene logic

Record **rooms occupied** as the visible state. Use a public-facing view for the open midway and a rear view during the move. Keep service traffic in the back lane. See [site plan and utilities](../SITE.md).

## Art and service notes

- **Inventory** · ribbed siding, vents and step treads.
- **Palette** · ivory gray. Show steady task spill with a small state indicator.
- **Surface story** · mud under doors and AC drip streaks. Atmosphere cue — no local engine plume in this scene.
- **Sim demand** · 7 kW electric · 1 assigned during use. Controls below describe the simulation overlay even on unpowered props.

![Guest and crew layout](../svg/bunk-map.svg)

![Fictional interface](../svg/bunk-panel.svg)


## From truck to midway

**Scene budget** · 2 people for 60 min in · 2 people for 50 min out. Elapsed game time, including staging. Each row is a visual transition between modeled states. Engineering work, safety checks and release to service take place off screen.

### Build montage

| min | Scene cue |
|---|---|
| 0–9 | Show the packed load at the reserved pitch. |
| 9–34 | Extend step units and shade canopies. |
| 34–51 | Reveal ribbed siding, vents and step treads. |
| 51–60 | Set the open state and reveal steady task spill with a small state indicator. |

### Strike montage

| min | Scene cue |
|---|---|
| 0–8 | Stop arrivals and clear the frontage. |
| 8–25 | Retract steps and show latched windows. |
| 25–42 | Transition to packed inventory for ribbed siding, vents and step treads. |
| 42–50 | Show an empty pitch with only surface marks. |

### Placement

Reserve a serviced pitch with a firm frontage and a separate backstage access strip. On approved grass, draw broad support pads, local ground impressions and a level floor independent of the terrain mesh. On hardstand, add rubber shadows and scuff decals. Ground approval is an external scene flag. If absent, show the transport state. No assumed soil capacity or slope tolerance.

[Site and power](../SITE.md) · [Evidence and assumptions](../SOURCES.md) · [Back to midway](../../README.md)
