# Water Warp

![water gun race](../art/water.webp)

**water gun race** · Games · [Scene data](../data/water.json)

> Fictional game profile. Timings, staffing, loads and controls are authored presets unless a source is explicitly named. Never use these scenes to operate, erect or approve equipment.

Hold the stream on a target until its marker reaches the finish. First across wins.

**3 tickets** · 1 attempt(s) in a 35 s turn · 2 host(s). Allow another 15 s for turnover. Scores and tickets are relative game values.

### What makes it tricky

Aiming at the moving score figure wastes time. The host braces the nozzle and watches the fixed target. The demonstration uses the same equipment and rules as a guest. Show the winning condition before collecting tickets.

### Interaction

Queue at left, claim a free position and start the turn at the play line. At timeout, resolve the last action before the next round. Show the result, hand off any award to the right and restore the play surface. The host faces the line with stock behind. The target area is closed to guests between rounds.

## Art and service notes

- **Inventory** · six seated stations and a rising marker track.
- **Palette** · blue yellow. Show a two-step border chase, steady play light and a three-second result pulse.
- **Surface story** · mineral spots on acrylic. Atmosphere cue — no combustion plume.
- **Sim demand** · 1.5 kW electric · 2 assigned during use. Controls below describe the simulation overlay even on unpowered props.

![Guest and crew layout](../svg/water-map.svg)

![Fictional interface](../svg/water-panel.svg)


## From truck to midway

**Scene budget** · 3 people for 85 min in · 3 people for 55 min out. Elapsed game time, including staging. Each row is a visual transition between modeled states. Engineering work, safety checks and release to service take place off screen.

### Build montage

| min | Scene cue |
|---|---|
| 0–13 | Show the packed load at the reserved pitch. |
| 13–48 | Open the frontage and show six seated stations and a rising marker track. |
| 48–72 | Reveal the dressed counter, crew and waiting marks. |
| 72–85 | Set the open state and reveal a two-step border chase, steady play light and a three-second result pulse. |

### Strike montage

| min | Scene cue |
|---|---|
| 0–8 | Stop arrivals and clear the frontage. |
| 8–28 | Clear the last round and return loose props and stock to bins. |
| 28–47 | Transition to packed inventory for six seated stations and a rising marker track. |
| 47–55 | Show an empty pitch with only surface marks. |

### Placement

Reserve a serviced pitch with a firm frontage and a separate backstage access strip. On approved grass, draw broad support pads, local ground impressions and a level floor independent of the terrain mesh. On hardstand, add rubber shadows and scuff decals. Ground approval is an external scene flag. If absent, show the transport state. No assumed soil capacity or slope tolerance.

A full 3D model of this game now exists as part of the [Midway Games](midway-games.md) drop (there as Clown Splash — a clown-mouth-target water-gun race: "Hold the stream on a clown mouth. First light column to the top wins," same core mechanic as this profile's water-gun race) — see the [3D viewer](../viewer.html?model=game-clown).

**Variant** · The clown-mouth targets are a reskin, not a different game: a common real-world carnival variant of this exact water-gun-race mechanic swaps the clown-mouth target for a floating duck target instead, racing a colored marker the same way. No duck-targeted 3D model exists yet — this is a documented reskin pattern, not a claim that one has been built.

## Staff access

The host's working position is the space behind the counter, opposite the guest queue line — stock, ticket box and the prize shelf stay on that side, screened from guests between rounds. The landed 3D model for this game is a single front-open booth shell with no separately modeled rear door or gate (confirmed by inspecting the GLB's node graph — there is no `door`/`gate`-named node); staff step in and out through the open back of the canopy rather than through a built feature, so siting this game needs to leave that rear approach clear of other booths, ropes or crowd flow.

[Site and power](../SITE.md) · [Evidence and assumptions](../SOURCES.md) · [Back to midway](../../README.md)
