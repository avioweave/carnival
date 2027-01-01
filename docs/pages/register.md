# Order Till

![point-of-sale till, cash register](../art/register.webp)

**point-of-sale till, cash register** · Grounds · [Scene data](../data/register.json) · [3D model](../viewer.html?model=register)

> Fictional game profile. Timings, staffing, loads and controls are authored presets unless a source is explicitly named. Never use these scenes to operate, erect or approve equipment.

Order Till is the order-and-payment till/keypad/display used at the guest-facing counter.

## Art and service notes

- **Inventory** · the order till, keypad and display.
- **Palette** · black ivory. Show none; counter accessory.
- **Sim demand** · 0 kW electric · 0 assigned during use. Controls below describe the simulation overlay even on unpowered props.

![Guest and crew layout](../svg/register-map.svg)

![Fictional interface](../svg/register-panel.svg)

## From truck to midway

**Scene budget** · 1 people for 15 min in · 1 people for 10 min out. Elapsed game time, including staging.

### Build montage

| min | Scene cue |
|---|---|
| 0–5 | Show the packed load at the reserved pitch. |
| 5–10 | Unload and reveal the order till, keypad and display. |
| 10–15 | Set the open state and reveal none; counter accessory. |

### Strike montage

| min | Scene cue |
|---|---|
| 0–2 | Stop arrivals and clear the frontage. |
| 2–8 | Pack away the order till, keypad and display. |
| 8–10 | Show an empty pitch with only surface marks. |

### Placement

Reserve a serviced pitch with a firm frontage and a separate backstage access strip. On approved grass, draw broad support pads, local ground impressions and a level floor independent of the terrain mesh. On hardstand, add rubber shadows and scuff decals. Ground approval is an external scene flag. If absent, show the transport state. No assumed soil capacity or slope tolerance.

## Asset-architecture note

This is a real, standalone extraction, not a new illustrated prop: `docs/models/register.glb` was cut with glTF-Transform from the `Register` node found baked (identically named, identically shaped) inside 11 separate Food-category GLBs (`food-apples`, `food-corn`, `food-dogs`, `food-fries`, `food-fudge`, `food-funnel`, `food-grill`, `food-kettle`, `food-pizza`, `food-skewers`, `food-smoke`). Those stall models each still carry their own baked copy of this till — this card exists so a future pass can reference one shared `register` model instead of 11 duplicated copies, per Lewis's "pull food/menu/prize equipment out as individual reusable objects" note.

[Site and power](../SITE.md) · [Evidence and assumptions](../SOURCES.md) · [Back to midway](../../README.md)
