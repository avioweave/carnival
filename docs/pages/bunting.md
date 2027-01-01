# Canopy Flag Trim

![scalloped pennant valance, tent-edge bunting](../art/bunting.webp)

**scalloped pennant valance, tent-edge bunting** · Grounds · [Scene data](../data/bunting.json) · [3D model](../viewer.html?model=bunting)

> Fictional game profile. Timings, staffing, loads and controls are authored presets unless a source is explicitly named. Never use these scenes to operate, erect or approve equipment.

Canopy Flag Trim is the scalloped pennant-edge cloth strip that hangs from a stall canopy's two long sides.

## Art and service notes

- **Inventory** · the scalloped canopy flag trim strips.
- **Palette** · teal ivory. Show none; counter accessory.
- **Sim demand** · 0 kW electric · 0 assigned during use. Controls below describe the simulation overlay even on unpowered props.

![Guest and crew layout](../svg/bunting-map.svg)

![Fictional interface](../svg/bunting-panel.svg)

## From truck to midway

**Scene budget** · 1 people for 10 min in · 1 people for 8 min out. Elapsed game time, including staging.

### Build montage

| min | Scene cue |
|---|---|
| 0–3 | Show the packed load at the reserved pitch. |
| 3–6 | Unload and reveal the scalloped canopy flag trim strips. |
| 6–10 | Set the open state and reveal none; counter accessory. |

### Strike montage

| min | Scene cue |
|---|---|
| 0–2 | Stop arrivals and clear the frontage. |
| 2–6 | Pack away the scalloped canopy flag trim strips. |
| 6–8 | Show an empty pitch with only surface marks. |

### Placement

Reserve a serviced pitch with a firm frontage and a separate backstage access strip. On approved grass, draw broad support pads, local ground impressions and a level floor independent of the terrain mesh. On hardstand, add rubber shadows and scuff decals. Ground approval is an external scene flag. If absent, show the transport state. No assumed soil capacity or slope tolerance.

## Asset-architecture note

This is a real, standalone extraction, not a new illustrated prop: `docs/models/bunting.glb` was cut with glTF-Transform from the `Flag0`/`Flag1` node pair found baked inside `food-pizza.glb` (the same node names and per-side cloth-panel structure also recur in `food-dogs`, `food-fries`, `food-funnel` — which has seven, `Flag0`–`Flag6` — and `food-skewers`). Each of those stall models still carries its own baked copy of this trim; this card exists so a future pass can reference one shared `bunting` model instead of duplicating it per stall, per Lewis's "pull flags out as individual reusable objects" note.

[Site and power](../SITE.md) · [Evidence and assumptions](../SOURCES.md) · [Back to midway](../../README.md)
