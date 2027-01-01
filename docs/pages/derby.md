# Rolling Derby

![ball roll horse race](../art/derby.webp)

**ball roll horse race** · Games · [Scene data](../data/derby.json) · [3D model](../viewer.html?model=game-derby)

> Fictional game profile. Timings, staffing, loads and controls are authored presets unless a source is explicitly named. Never use these scenes to operate, erect or approve equipment.

Roll balls into scoring holes. Better holes advance your horse farther.

**4 tickets** · 1 attempt(s) in a 30 s turn · 1 host(s). Allow another 15 s for turnover. Scores and tickets are relative game values.

### What makes it tricky

Rolling into the smaller scoring holes advances a flat horse-and-jockey cutout. The mounted board shows six separate tracks. Lane choice starts an animated demonstration, with no input-based scoring. The demonstration uses the same equipment and rules as a guest. Show the winning condition before collecting tickets.

### Interaction

Queue at left, claim a free position and start the turn at the play line. At timeout, resolve the last action before the next round. Show the result, hand off any award to the right and restore the play surface. The host faces the line with stock behind. The target area is closed to guests between rounds.

## Art and service notes

- **Inventory** · a scoring-hole board and six-track derby display.
- **Palette** · maroon brass. Show a two-step border chase, steady play light and a three-second result pulse.
- **Surface story** · worn hole rims from rolled balls. Atmosphere cue — no combustion plume.
- **Sim demand** · 0.4 kW electric · 1 assigned during use. Controls below describe the simulation overlay even on unpowered props.

![Guest and crew layout](../svg/derby-map.svg)

![Fictional interface](../svg/derby-panel.svg)


## From truck to midway

**Scene budget** · 2 people for 40 min in · 2 people for 25 min out. Elapsed game time, including staging. Each row is a visual transition between modeled states. Engineering work, safety checks and release to service take place off screen.

### Build montage

| min | Scene cue |
|---|---|
| 0–6 | Show the packed load at the reserved pitch. |
| 6–23 | Open the frontage and show a scoring-hole board and six-track derby display. |
| 23–34 | Reveal the dressed counter, crew and waiting marks. |
| 34–40 | Set the open state and reveal a two-step border chase, steady play light and a three-second result pulse. |

### Strike montage

| min | Scene cue |
|---|---|
| 0–4 | Stop arrivals and clear the frontage. |
| 4–12 | Clear the last round and return loose props and stock to bins. |
| 12–21 | Transition to packed inventory for a scoring-hole board and six-track derby display. |
| 21–25 | Show an empty pitch with only surface marks. |

### Placement

Reserve a serviced pitch with a firm frontage and a separate backstage access strip. On approved grass, draw broad support pads, local ground impressions and a level floor independent of the terrain mesh. On hardstand, add rubber shadows and scuff decals. Ground approval is an external scene flag. If absent, show the transport state. No assumed soil capacity or slope tolerance.

A full 3D model of this game is part of the [Midway Games](midway-games.md) drop — see the [3D viewer](../viewer.html?model=game-derby).

## Staff access

The host's working position is the space behind the counter, opposite the guest queue line — stock, ticket box and the prize shelf stay on that side, screened from guests between rounds. The landed 3D model for this game is a single front-open booth shell with no separately modeled rear door or gate (confirmed by inspecting the GLB's node graph — there is no `door`/`gate`-named node); staff step in and out through the open back of the canopy rather than through a built feature, so siting this game needs to leave that rear approach clear of other booths, ropes or crowd flow.

[Site and power](../SITE.md) · [Evidence and assumptions](../SOURCES.md) · [Back to midway](../../README.md)
