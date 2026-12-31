# Midway Booth

![configurable concession trailer](../art/midway-booth.webp)

**configurable concession trailer** · Food · [Scene data](../data/midway-booth.json) · [3D model](../viewer.html?model=hot-dogs)

> Fictional game profile. Timings, staffing, loads and controls are authored presets unless a source is explicitly named. Never use these scenes to operate, erect or approve equipment.

One parametric trailer platform serves nine food concessions. Each is its own baked, animated GLB sharing the same body, awning, flag and skirt system — only the palette, body length (bays) and counter equipment change per food. **3 on shift** · roughly 3 kW show allowance including lights · one continuous 40 s `Road_to_service_and_back` clip per model.

## Nine configurations, one trailer

| Food | Body | Bays | Equipment | 3D model |
|---|---|---|---|---|
| Lemonade | Standard | 3 | Drink dispensers and fresh fruit | [viewer](../viewer.html?model=lemonade) |
| Popcorn | Long | 4 | Heated popcorn displays | [viewer](../viewer.html?model=popcorn) |
| Cotton Candy | Short | 2 | Spinning bowl and finished cones | [viewer](../viewer.html?model=cotton-candy) |
| Pretzels | Standard | 3 | Trays of twisted pretzels, condiment tray | [viewer](../viewer.html?model=pretzels) |
| Elephant Ears | Standard | 3 | Racks of fried dough | [viewer](../viewer.html?model=elephant-ears) |
| Hot Dogs | Standard | 3 | Roller grill, soda fountain and cups, condiment tray | [viewer](../viewer.html?model=hot-dogs) |
| Steak & Cheese | Long | 4 | Griddle, fries and servings, condiment tray | [viewer](../viewer.html?model=cheesesteaks) |
| Soft Serve | Standard | 3 | Three-handle dispenser and cones | [viewer](../viewer.html?model=soft-serve) |
| Snow Cones | Short | 2 | Syrup bottles and shaved ice | [viewer](../viewer.html?model=snow-cones) |

Body length in model meters is **0.52 + 1.68 per bay** — Short (2 bays), Standard (3 bays) and Long (4 bays). The pretzel, hot dog and cheesesteak booths have a sliding condiment tray (ketchup, mustard, relish, chopped onions, napkins); the rest offer cups and napkins. Every layout includes a cash drawer, customer total display and operator keypad.

## Build and surfaces

A low floor runs between perimeter counters; the entry interrupts the rear counter and skirt. One shutter and one upward-closing shelf per serving side (shorter rear pair beside the entry). The pleated lower skirt reaches the ground and splits at the tow tongue. One continuous marquee folds onto the front of the roof, two end signs fold above it, and both flag poles hinge inward after the fabric wraps around them. A fixed AC housing sits aft.

Seven material families dress the trailer — **stainless, enamel, rubber, polymer, canvas, skirt vinyl and tread plate** — plus asphalt as separate scenery (eight families, 24 reusable PBR PNGs total, generated procedurally). Metal edges are beveled, the vinyl shows physical wrinkles and fasteners, and lamp globes have sockets. Food, flat graphics, register screens and small props stay stylized.

### Flags

Two pole-mounted panels (nominal 0.61 × 1.524 m) use authored morph-target cloth, not a physics simulation — unfurling after the poles rise and gathering before they fold, included in the 40 s clip. Styles draw on National Supply's and Amusement Line's carnival concession flag ranges; art, pole spacing and the packing sequence are original approximations, not a single standard roof layout. Sources: [concession flags](https://nationalsupplyonline.com/Carnival_Concession_flags.html), [striped attention flags](https://nationalsupplyonline.com/flags-vertical-stripe.html), [printed food flags](https://www.nationalsupplyonline.com/Carnival_Concession_Flag.html), [pole sleeves and double-sided printing](https://www.amusementline.com/flags/concession-flags.html).

### Show timeline

| Seconds | Action |
|---|---|
| 0–2 | Road position, jack feet lower |
| 2–5.3 | End signs rise, skirt extends, steps slide out and door opens |
| 4.3–7.2 | Main sign lifts |
| 7.3–11.5 | Flag poles, fabric, shutters and shelf supports open |
| 11.6–16.8 | Shelves lower, side tray slides out |
| 16.8–23.2 | Service and chasing lights |
| 23.2–40 | Reverse sequence |

This is a game asset. Moving steps, brackets, flag mounts, the folded sign stack and the accordion skirt are visual approximations. Appliances, food and the till stay on the counter in transit. The register, equipment and AC are props — there is no walking navigation, and structural detailing, collision analysis and construction specs are outside this model.

### Placement

Reserve a serviced pitch with a firm frontage and a separate backstage access strip. On approved grass, draw broad support pads, local ground impressions and a level floor independent of the terrain mesh. On hardstand, add rubber shadows and scuff decals. Ground approval is an external scene flag. If absent, show the transport state. No assumed soil capacity or slope tolerance.

## One trailer platform, not nine separate carts

Seven of these nine foods already had standalone single-operator catalog profiles from before this asset existed: [Candy Floss](floss.md) (cotton candy), [Velvet Fold](ear.md) (elephant ears), [Lemon Loop](lemon.md) (lemonade), [Poplin Pops](pop.md) (popcorn), [Salt Knot](pretzel.md) (pretzels), [Frost Fringe](ice.md) (snow cones) and [Soft Spiral](cream.md) (soft serve). Those describe a *different, smaller* format — single-operator carts, kiosks and vans with their own staffing and LPG numbers — and are left as-is; they are not the same delivered asset as this trailer, so there is nothing in their numbers to correct against the Midway Booth model. The real delivered GLBs are instead a bigger, shared, multi-bay **trailer** platform (2–4 equipment bays, flags, folding marquee, pleated skirt) that happens to cover much of the same food list. Each of those seven pages links back here as an alternative, fuller 3D asset; Hot Dogs and Steak & Cheese have no prior standalone profile at all.

[Site and power](../SITE.md) · [Evidence and assumptions](../SOURCES.md) · [Back to midway](../../README.md)
