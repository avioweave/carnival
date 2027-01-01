# Midway runabout

![Midway runabout](../art/golf-cart.webp)

**Midway runabout** · Grounds · [Scene data](../data/golf-cart.json) · [3D model](../viewer.html?model=golf-cart)

> Fictional game profile. Timings, staffing, loads and controls are authored presets unless a source is explicitly named. Never use these scenes to operate, erect or approve equipment.

The runabout supports Bench, Cargo gate or Rope and an independent canopy setting. The golf cart points toward local -X. The model carries only the cart itself — couple it to the separate [Utility trailer](utility-trailer.md) at the cart's `Anchor_Tow` point for a towed load; the trailer is its own catalog card and marker, not bundled geometry on this model. The wheels on the cart are named groups. Driving, steering and towing dynamics are up to the host application.

## Art and service notes

- **Inventory** · bench or cargo-gate rear deck, canopy, tow anchor.
- **Palette** · forest green white. Show headlamps and a roof-mounted beacon.
- **Sim demand** · 0 kW electric · 0 assigned during use. Controls below describe the simulation overlay even on unpowered props.

![Guest and crew layout](../svg/golf-cart-map.svg)

![Fictional interface](../svg/golf-cart-panel.svg)

## From truck to midway

**Scene budget** · 1 people for 30 min in · 1 people for 20 min out. Elapsed game time, including staging.

### Build montage

| min | Scene cue |
|---|---|
| 0–10 | Show the packed load at the reserved pitch. |
| 10–25 | Unload and reveal bench or cargo-gate rear deck, canopy, tow anchor. |
| 25–30 | Set the open state and reveal headlamps and a roof-mounted beacon. |

### Strike montage

| min | Scene cue |
|---|---|
| 0–5 | Stop arrivals and clear the frontage. |
| 5–18 | Pack away bench or cargo-gate rear deck, canopy, tow anchor. |
| 18–20 | Show an empty pitch with only surface marks. |

### Placement

Reserve a serviced pitch with a firm frontage and a separate backstage access strip. On approved grass, draw broad support pads, local ground impressions and a level floor independent of the terrain mesh. On hardstand, add rubber shadows and scuff decals. Ground approval is an external scene flag. If absent, show the transport state. No assumed soil capacity or slope tolerance.

[Site and power](../SITE.md) · [Evidence and assumptions](../SOURCES.md) · [Back to midway](../../README.md)
