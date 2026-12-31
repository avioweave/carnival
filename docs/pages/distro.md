# Current Quilt

![power distribution enclosure](../art/distro.webp)

**power distribution enclosure** · Grounds · [Scene data](../data/distro.json) · [3D model](../viewer.html?model=distro)

> Fictional game profile. Timings, staffing, loads and controls are authored presets unless a source is explicitly named. Never use these scenes to operate, erect or approve equipment.

Split the animation graph into ride drives, lamps and concession branches. Show grouped tails dropping to protected routes behind the public fence.

### Scene logic

Record **branch meter** as the visible state. Use a public-facing view for the open midway and a rear view during the move. Keep service traffic in the back lane. See [site plan and utilities](../SITE.md).

## Art and service notes

- **Inventory** · metal cabinet and rubber-sheathed leads.
- **Palette** · gray blue. Show steady task spill with a small state indicator.
- **Surface story** · dust bands and handle shine. Atmosphere cue — no local engine plume in this scene.
- **Sim demand** · 0.1 kW electric · 1 assigned during use. Controls below describe the simulation overlay even on unpowered props.

![Guest and crew layout](../svg/distro-map.svg)

![Fictional interface](../svg/distro-panel.svg)


## From truck to midway

**Scene budget** · 2 people for 60 min in · 2 people for 45 min out. Elapsed game time, including staging. Each row is a visual transition between modeled states. Engineering work, safety checks and release to service take place off screen.

### Build montage

| min | Scene cue |
|---|---|
| 0–9 | Show the packed load at the reserved pitch. |
| 9–34 | Reveal the cabinet cart, barrier and colored feeder tails. |
| 34–51 | Reveal metal cabinet and rubber-sheathed leads. |
| 51–60 | Set the open state and reveal steady task spill with a small state indicator. |

### Strike montage

| min | Scene cue |
|---|---|
| 0–7 | Stop arrivals and clear the frontage. |
| 7–22 | Hide the branch graphics and roll the locked case away. |
| 22–38 | Transition to packed inventory for metal cabinet and rubber-sheathed leads. |
| 38–45 | Show an empty pitch with only surface marks. |

### Placement

Reserve a serviced pitch with a firm frontage and a separate backstage access strip. On approved grass, draw broad support pads, local ground impressions and a level floor independent of the terrain mesh. On hardstand, add rubber shadows and scuff decals. Ground approval is an external scene flag. If absent, show the transport state. No assumed soil capacity or slope tolerance.

[Site and power](../SITE.md) · [Evidence and assumptions](../SOURCES.md) · [Back to midway](../../README.md)
