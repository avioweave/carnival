# Midway Carts

![hot dog pushcart](../art/griddle.webp)

**eight small portable food pushcarts and stands** · Food · [3D models](../viewer.html?model=cart-hot-dogs)

> Fictional game profile. Timings, staffing, loads and controls are authored presets unless a source is explicitly named. Never use these scenes to operate, erect or approve equipment.

Eight small, self-contained concessions meant to be scattered individually throughout a midway — not one large trailer. Each is its own baked, animated GLB: a 28 s clip (mobile units roll in from 0–3.8 s, parasols deploy or hinged lids open 4–10 s, service equipment runs 10–18 s, lids/umbrellas close 18–24 s, mobile units roll out 24.2–28 s). Fixed units skip the roll but share the same deploy/service/stow beats. Food, flags and small props are display geometry — there is no staff, simulated fluids, cooking physics, route planning or customer transaction modeling.

## Eight concessions

| Preview | Model | Default | Catalog profile | 3D viewer |
|---|---|---|---|---|
| ![Hot dogs](../art/griddle.webp) | Hot dogs | Mobile | [Griddle Seam](griddle.md) (new) | [viewer](../viewer.html?model=cart-hot-dogs) |
| ![Cotton candy](../art/floss.webp) | Cotton candy | Mobile | [Candy Floss](floss.md) (existing cart entry) | [viewer](../viewer.html?model=cart-cotton-candy) |
| ![Roasted nuts](../art/nuts.webp) | Roasted nuts | Mobile | [Copper Spool](nuts.md) (new) | [viewer](../viewer.html?model=cart-roasted-nuts) |
| ![Boiled peanuts](../art/peanuts.webp) | Boiled peanuts | Fixed | [Shell Knot](peanuts.md) (new) | [viewer](../viewer.html?model=cart-boiled-peanuts) |
| ![Pickle barrel](../art/barrel.webp) | Dill pickle barrel | Fixed | [Brine Fold](barrel.md) (new) | [viewer](../viewer.html?model=cart-pickle-barrel) |
| ![Pickle stand](../art/dill.webp) | Pickle stand | Fixed | [Dill Loop](dill.md) (new) | [viewer](../viewer.html?model=cart-pickle-stand) |
| ![Soft pretzels](../art/pretzel.webp) | Soft pretzels | Mobile | [Salt Knot](pretzel.md) (existing cart entry) | [viewer](../viewer.html?model=cart-soft-pretzels) |
| ![Popcorn](../art/pop.webp) | Popcorn | Mobile | [Poplin Pops](pop.md) (existing cart entry) | [viewer](../viewer.html?model=cart-popcorn) |

## Three link to existing cart profiles, five are new

[Candy Floss](floss.md) (cotton candy cart), [Poplin Pops](pop.md) (popcorn wagon) and [Salt Knot](pretzel.md) (pretzel cart) already had standalone single-operator catalog profiles before this asset existed, created at the same small-cart scale as these new pushcarts — so those three models link straight to the existing entries rather than duplicating them. The other five concessions (plain hot dogs, roasted nuts, boiled peanuts, dill pickle barrel and the two-flavor pickle stand) had no prior standalone profile, so each gets a new catalog entry: [Griddle Seam](griddle.md), [Copper Spool](nuts.md), [Shell Knot](peanuts.md), [Brine Fold](barrel.md) and [Dill Loop](dill.md).

This is a *different, smaller* asset from the [Midway Booth](midway-booth.md) configurable trailer: eight independent small pushcart/stand GLBs meant to be placed individually around a midway, rather than one shared multi-bay trailer body with swappable equipment. Three foods (cotton candy, popcorn, pretzels) appear in both sets at different scales — the trailer configuration and this standalone pushcart are two separate 3D assets for the same food, not duplicates of each other.

## Build and surfaces

Pushcart models share a `pushcart` base (hot dogs, cotton candy, roasted nuts, soft pretzels, popcorn); boiled peanuts and the pickle stand use a `fixed` counter base; the pickle barrel always stands on its own with no cart base. Morph targets on the umbrella panels can be kept for optimization, or dropped for crowded midway scenes alongside simpler distance proxies.

### Show timeline

| Seconds | Action |
|---|---|
| 0–3.8 | Mobile units roll from X −1.65 m to the pitch at zero |
| 4–10 | Parasols deploy or hinged lids open where fitted |
| 10–18 | Service window with equipment motion specific to the menu |
| 18–24 | Lids and umbrellas close where fitted |
| 24.2–28 | Mobile units roll to X +1.65 m |

This is a game asset. Moving parasols, lids and service equipment are visual approximations. There is no walking navigation, and structural detailing, collision analysis and construction specs are outside this model.

### Placement

Reserve a serviced pitch with a firm frontage and a separate backstage access strip. On approved grass, draw broad support pads, local ground impressions and a level floor independent of the terrain mesh. On hardstand, add rubber shadows and scuff decals. Ground approval is an external scene flag. If absent, show the transport state. No assumed soil capacity or slope tolerance.

### Sources

These original generic models combine vendor equipment and fairground display ideas. Color, graphics, layouts and staging are original choices.

- [Hot dog cart](https://www.concessionaire.com/products/model-8080s) and [steamer cart](https://shop.gmpopcorn.com/products/hot-dog-steamer-cart-cart-only) informed the stainless serving station and mobile base.
- [Cotton candy cart specifications](https://www.webstaurantstore.com/documents/specsheets/382ccm21ct_specsheet.pdf) informed the cone storage. [Cotton candy equipment](https://www.eventsource.com/cotton-candy.html) informed the bowl.
- [Roasted nut cart](https://streetfoodcarts.com.au/new-york-roasted-nuts-cart/) informed the paired copper cooking pans and separate warmer.
- [Peanut Patch](https://peanutpatch.com/) and [Wisconsin State Fair](https://wistatefair.com/fair/locations/pickle-barrel/) provided menu context.
- [Display equipment catalog](https://assets.unilogcorp.com/187/ITEM/DOC/100020221_Catalog.pdf#page=107) informed the revolving pretzel presentation.
- [Popcorn machine manual](https://manuals.nostalgiaproducts.com/manuals/CCP510_DL_TRI_IM_BW.pdf) informed the kettle and cabinet arrangement.

[Site and power](../SITE.md) · [Evidence and assumptions](../SOURCES.md) · [Back to midway](../../README.md)
