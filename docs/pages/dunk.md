# Splash Stitch

![dunk tank](../art/dunk.webp)

**dunk tank** · Games · [Scene data](../data/dunk.json) · [3D model](../viewer.html?model=game-dunk-far)

> Fictional game profile. Timings, staffing, loads and controls are authored presets unless a source is explicitly named. Never use these scenes to operate, erect or approve equipment.

Hit the round target to trigger a seated volunteer splash animation. Stop after the first hit.

**3 tickets** · 3 attempt(s) in a 60 s turn · 2 host(s). Allow another 30 s for turnover. Scores and tickets are relative game values.

### What makes it tricky

A side hit can glance off. The host demonstrates on an empty seat and points to the scoring center. The demonstration uses the same equipment and rules as a guest. Show the winning condition before collecting tickets.

### Interaction

Queue at left, claim a free position and start the turn at the play line. At timeout, resolve the last action before the next round. Show the result, hand off any award to the right and restore the play surface. The host faces the line with stock behind. The target area is closed to guests between rounds.

## Art and service notes

- **Inventory** · clear tank and screened seat.
- **Palette** · cyan yellow. Show a two-step border chase, steady play light and a three-second result pulse.
- **Surface story** · water spots and worn target center. Atmosphere cue — no combustion plume.
- **Sim demand** · 0.4 kW electric · 2 assigned during use. Controls below describe the simulation overlay even on unpowered props.

![Guest and crew layout](../svg/dunk-map.svg)

![Fictional interface](../svg/dunk-panel.svg)


## From truck to midway

**Scene budget** · 3 people for 85 min in · 3 people for 55 min out. Elapsed game time, including staging. Each row is a visual transition between modeled states. Engineering work, safety checks and release to service take place off screen.

### Build montage

| min | Scene cue |
|---|---|
| 0–13 | Show the packed load at the reserved pitch. |
| 13–48 | Open the frontage and show clear tank and screened seat. |
| 48–72 | Reveal the dressed counter, crew and waiting marks. |
| 72–85 | Set the open state and reveal a two-step border chase, steady play light and a three-second result pulse. |

### Strike montage

| min | Scene cue |
|---|---|
| 0–8 | Stop arrivals and clear the frontage. |
| 8–28 | Clear the last round and return loose props and stock to bins. |
| 28–47 | Transition to packed inventory for clear tank and screened seat. |
| 47–55 | Show an empty pitch with only surface marks. |

### Placement

Reserve a serviced pitch with a firm frontage and a separate backstage access strip. On approved grass, draw broad support pads, local ground impressions and a level floor independent of the terrain mesh. On hardstand, add rubber shadows and scuff decals. Ground approval is an external scene flag. If absent, show the transport state. No assumed soil capacity or slope tolerance.

## Staff access

The host's working position is the space behind the counter, opposite the guest queue line — stock, ticket box and the prize shelf stay on that side, screened from guests between rounds. The landed 3D model for this game is a single front-open booth shell with no separately modeled rear door or gate (confirmed by inspecting the GLB's node graph — there is no `door`/`gate`-named node); staff step in and out through the open back of the canopy rather than through a built feature, so siting this game needs to leave that rear approach clear of other booths, ropes or crowd flow.

[Site and power](../SITE.md) · [Evidence and assumptions](../SOURCES.md) · [Back to midway](../../README.md)
