# Pocket Pleat

![hand-cranked roll organ built into a cart/trailer](../art/busker.webp)

**hand-cranked roll organ built into a cart/trailer** · Grounds · [Scene data](../data/busker.json) · [3D model](../viewer.html?model=busker)

> Fictional game profile. Timings, staffing, loads and controls are authored presets unless a source is explicitly named. Never use these scenes to operate, erect or approve equipment.

Pocket Pleat is the smaller, cart-mounted band organ alongside [Selvage Serenade](organ.md)'s trailer-mounted mechanism. It was held out of the Midway Expansion v9 drop by Lewis's explicit request while still in progress; the Midway Organs v13 drop is the finished, tested system and this attraction is now live.

## Cabinet, paint and wings

The standard busker GLB has the wings open, cover fitted and red rose paint. `OpenWingLeft` and `OpenWingRight` each run from closed to open in one second; `StowCover` runs from installed to stored in two seconds (use `LoopOnce` + `clampWhenFinished` and reverse playback as needed). The painted wings and frieze share the same four-design enamel set as Selvage Serenade — base color, tangent-space normal and ORM maps on `wings.png` and `frieze.png` — selected by `seed` modulo four (or an explicit scheme). This `wings.png`/`frieze.png` atlas is a **separate texture family from the Satin Carousel's shared `paintings.png`/`scenes.png`/`brocade.png` atlas**; see [docs/textures/README.md](../textures/README.md) for the measured comparison that rules out reuse.

Rear shows the installed cover; `Linkage` moves it to the underside and `Sling` shows the tray. The panel lifts clear of its retaining clips, turns face down and slides in from the side below the cart.

## Front rank

17 front pipes are arranged with the longest in the middle, nine widths (18–42 mm) and nine front-to-back depths (21.2–50 mm). The speaking faces sit 212 mm from the cart centerline; case posts reach 259 mm. The feeder hinge line is 726 mm above ground. The rear-right handle turns clockwise at 60 rpm at normal speed; each revolution advances 125 mm of perforated paper and turns the take-up through half a revolution — a compact interpretation, not a full working 20-note instrument.

## Paper and tracker bar

The tracker bar has two staggered rows of ten holes (20 ports total); the first three bores are larger. Nineteen diagonal dividers make twenty chambers below the smooth tracker face. The six-inch paper travels under two polished rods, each perforation lane passing over its own port.

## Verification

The drop's own `tracker-check.js` casts rays through the face and chambers and samples paper coverage at 100 times across the 2.5-second pattern, checking that every one of the 20 ports is exposed and covered (confirmed on this build: 20/20 exposed, 20/20 covered). `case-check.js` verifies the front-rank pipe/stopper pairing, front clearance, cover endpoint under the deck, wing-open rotation and that the `frieze`/`wings` materials carry base color, normal, roughness and metalness maps. `verify.js` additionally checks the shared wind-supply geometry (rod ends, clearances, opposed throws, drive ratio) against the trailer organ; neither inspection certifies clearance for every intermediate pose, and no air pressure, acoustic tuning or roll-buildup is simulated.

## From cart to midway

**Scene budget** · 1 person for 25 min in · 1 person for 20 min out. Elapsed game time, including staging.

### Build montage

| min | Scene cue |
|---|---|
| 0–8 | Show the packed cart load at the reserved pitch. |
| 8–18 | Run `OpenWingLeft` and `OpenWingRight` to swing both painted wings out toward the audience. |
| 18–25 | Set the open facade and expose the front pipe rank. |

### Strike montage

| min | Scene cue |
|---|---|
| 0–7 | Stop the crank drive and pause admissions. |
| 7–15 | Run `StowCover` and close both painted wings. |
| 15–20 | Show the closed cart load at the pitch. |

### Placement

Reserve a serviced pitch with a firm frontage and a separate backstage access strip. On approved grass, draw broad support pads, local ground impressions and a level floor independent of the terrain mesh. On hardstand, add rubber shadows and scuff decals. Ground approval is an external scene flag. If absent, show the transport state. No assumed soil capacity or slope tolerance.

[Site and power](../SITE.md) · [Evidence and assumptions](../SOURCES.md) · [Back to midway](../../README.md)
