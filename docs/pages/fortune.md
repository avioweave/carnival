# Fortune Reel

![prize wheel](../art/fortune.webp)

**prize wheel** · Games · [Scene data](../data/fortune.json)

> Fictional game profile. Timings, staffing, loads and controls are authored presets unless a source is explicitly named. Never use these scenes to operate, erect or approve equipment.

Spin once and collect the tier under the pointer after it settles.

**2 tickets** · 1 attempt(s) in a 25 s turn · 1 host(s). Allow another 15 s for turnover. Scores and tickets are relative game values.

### What makes it tricky

A near stop can tick into the next wedge. The host shows which side of the pointer counts. Use equal visible wedges. The demonstration uses the same equipment and rules as a guest. Show the winning condition before collecting tickets.

### Interaction

Queue at left, claim a free position and start the turn at the play line. At timeout, resolve the last action before the next round. Show the result, hand off any award to the right and restore the play surface. The host faces the line with stock behind. The target area is closed to guests between rounds.

## Art and service notes

- **Inventory** · colored wood wheel and spring pointer.
- **Palette** · violet gold. Show a two-step border chase, steady play light and a three-second result pulse.
- **Surface story** · worn peg tips. Atmosphere cue — no combustion plume.
- **Sim demand** · 0.4 kW electric · 1 assigned during use. Controls below describe the simulation overlay even on unpowered props.

![Guest and crew layout](../svg/fortune-map.svg)

![Fictional interface](../svg/fortune-panel.svg)


## From truck to midway

**Scene budget** · 2 people for 40 min in · 2 people for 25 min out. Elapsed game time, including staging. Each row is a visual transition between modeled states. Engineering work, safety checks and release to service take place off screen.

### Build montage

| min | Scene cue |
|---|---|
| 0–6 | Show the packed load at the reserved pitch. |
| 6–23 | Open the frontage and show colored wood wheel and spring pointer. |
| 23–34 | Reveal the dressed counter, crew and waiting marks. |
| 34–40 | Set the open state and reveal a two-step border chase, steady play light and a three-second result pulse. |

### Strike montage

| min | Scene cue |
|---|---|
| 0–4 | Stop arrivals and clear the frontage. |
| 4–12 | Clear the last round and return loose props and stock to bins. |
| 12–21 | Transition to packed inventory for colored wood wheel and spring pointer. |
| 21–25 | Show an empty pitch with only surface marks. |

### Placement

Reserve a serviced pitch with a firm frontage and a separate backstage access strip. On approved grass, draw broad support pads, local ground impressions and a level floor independent of the terrain mesh. On hardstand, add rubber shadows and scuff decals. Ground approval is an external scene flag. If absent, show the transport state. No assumed soil capacity or slope tolerance.

A full 3D model of this game now exists as part of the [Midway Games](midway-games.md) drop (there as Prize Wheel, which shares this same choose-a-color-and-spin mechanic under a different name) — see the [3D viewer](../viewer.html?model=game-wheel).

## Staff access

The host's working position is the space behind the counter, opposite the guest queue line — stock, ticket box and the prize shelf stay on that side, screened from guests between rounds. The landed 3D model for this game is a single front-open booth shell with no separately modeled rear door or gate (confirmed by inspecting the GLB's node graph — there is no `door`/`gate`-named node); staff step in and out through the open back of the canopy rather than through a built feature, so siting this game needs to leave that rear approach clear of other booths, ropes or crowd flow.

[Site and power](../SITE.md) · [Evidence and assumptions](../SOURCES.md) · [Back to midway](../../README.md)
