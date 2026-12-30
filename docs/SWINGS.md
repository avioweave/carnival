# Sky Stitch · from rack to running

[Ride card](pages/sky-stitch.md) · [Chain staging](pages/chain-cart.md) · [Midway](../README.md) · [Build notes and recollections](SKY-STITCH-WHITE-ROOM.md) · [Sources and revisions](SKY-STITCH-SOURCES.md)

![Chain swing storyboard with six representative chairs](svg/swing.svg)

Six chairs keep the drawing legible. The scene has 32. The blue mast and amber head share a pivot. The teal floor represents two long hinged leaves on either side of the fixed bed. These are animation poses reconstructed for the game, with no claim that every trailer folds this way.

## Preserve identity across the whole move

For chair index i from 0 through 31, keep a permanent ID. Even indices use the left locker, odd indices the right. Slot = floor(i/2). Map that slot to its own deck marker and two crown sockets. The transit spline goes through a carry pose at the open locker and a set-down pose before the chair takes its place around the center. A worker's hand can own the handle during the carry. Hand off to the floor anchor before the worker lets go.

| Prop | At rest | Lift and run | Strike |
|---|---|---|---|
| Mast | Horizontal in the road cradle | Slow pivot followed by telescoping motion. Aim a sleeve and rod at their opposing pins | Hold long enough to show ram movement, then settle in the cradle |
| Floor | Fixed spine with two closed leaves | Hinge each leaf from its long edge. Outer walk appears as separate infill | Remove infill and show both side profiles folded |
| Chair | Under-bed slot, then deck mark | Blend two suspension points to a hanging yoke and retain a little yaw | Contact the floor before removing simulated tension |
| Chain | Compact bundle then two long runs | Constant-length strands with a small lag at the crown | Sag into two irregular coils beside the bucket and return as one carried bundle |
| Gate | Side rack | Queue entry on one side and separate return on the other | Close the route graph, then show nested fence panels |
| Lamps | Dark travel trim | Steady loading lamps, colored wedge chase, trailing glow | White work lights and finally a dark transport bed |

## Timing the motion

Use the minute markers in [the scene record](data/sky-stitch.json). Scrub the assembly and strike tracks independently. Do not reverse rider actions to simulate packing. Use a fixed random seed for each pile, three uneven shrinking loops and a short loose tail. Preserve strand length by resampling the curve by distance. Near camera, orient alternating links a quarter turn apart. At medium range use a narrow segmented strip. A dark curved line is enough across the midway.

For the show, ease the crown up with a smooth start and finish. Give each chair a small phase lag behind its attachment, then blend outward with the rotation envelope. Use the actual chain length as the radial constraint. As the tilt decays, bring the seat swing back toward vertical with residual motion. Allow rider feet to approach the deck only at the parked pose. The booth actor shifts attention from the last returning chair to the entry line. The eight-sector light chase continues across the crown independently of physical rotation.
