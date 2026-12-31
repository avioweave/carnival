# Griddle Seam

![hot dog pushcart](../art/griddle.webp)

**hot dog pushcart** · Food · [Scene data](../data/griddle.json) · [3D model](../viewer.html?model=cart-hot-dogs)

> Fictional game profile. Timings, staffing, loads and controls are authored presets unless a source is explicitly named. Never use these scenes to operate, erect or approve equipment.

**Service loop** · Lift the hinged sneeze-guard pans and lay a steamed bun with toppings from the condiment bottles.

Budget 25 s per order on a stocked line and 1 worker(s). Four orders ahead add about 100 s with a single service lane. Batch preparation can run behind the window. Mark an empty batch as waiting rather than serving an invisible item.

### Counter and supply

Orders enter left and pickup is on the right. The vendor pivots between the case and handoff. Stage deliveries behind the unit. Leave the wash point and closed waste props off the guest path.

**Fuel animation** · 0.0 kg/h LPG budget in game. No dedicated combustion source in this preset.

## Art and service notes

- **Inventory** · hinged steam pans, sneeze guard, condiment bottles and toppings.
- **Palette** · red gold. Show a warm counter strip and slow alternating perimeter bulbs.
- **Surface story** · stainless steam pans catching counter light. Atmosphere cue — rising steam.
- **Sim demand** · 1.6 kW electric · 1 assigned during use. Controls below describe the simulation overlay even on unpowered props.

## From pushcart to midway

This is a small, self-contained portable unit from the [Midway Carts](midway-carts.md) set — meant to be scattered individually throughout a midway rather than built as one large trailer. See the [3D viewer](../viewer.html?model=cart-hot-dogs) for the baked, animated GLB (roll-in, service, roll-out or open/close where fitted).

### Build montage

| min | Scene cue |
|---|---|
| 0–7 | Show the packed load at the reserved pitch. |
| 7–26 | Raise the umbrella and expose hinged steam pans, sneeze guard, condiment bottles. |
| 26–38 | Reveal the dressed counter, crew and waiting marks. |
| 38–45 | Set the open state and reveal a warm counter strip and slow alternating perimeter bulbs. |

### Strike montage

| min | Scene cue |
|---|---|
| 0–5 | Stop arrivals and clear the frontage. |
| 5–18 | Close the service window, clear displayed food and roll away supply bins. |
| 18–30 | Transition to packed inventory for hinged steam pans, sneeze guard, condiment bottles. |
| 30–35 | Show an empty pitch with only surface marks. |

### Placement

Reserve a serviced pitch with a firm frontage and a separate backstage access strip. On approved grass, draw broad support pads, local ground impressions and a level floor independent of the terrain mesh. On hardstand, add rubber shadows and scuff decals. Ground approval is an external scene flag. If absent, show the transport state. No assumed soil capacity or slope tolerance.

[Site and power](../SITE.md) · [Evidence and assumptions](../SOURCES.md) · [Back to midway](../../README.md)
