# AvioWeave Ticket Booth

Open **Midway-Ticket-Booth-v2.html** offline or serve this directory and use **index.html**. The page runs locally with no build or network requests. For the carnival repo, copy this folder as a unit or import only the assets and modules below.

## Carnival repo integration notes (AvioWeave-specific, not part of the original drop)

This replaces the admissions ticket-press tool landed in commit `6dce013` (the old flat `svg/block-*.svg`/`svg/star-*.svg` set and `paper/`/`ink/` PNG folders are gone; everything here is the v2 drop's real 48-design catalog). Three fixes for Lewis's verbatim feedback, made in `src/tickets.js`/`src/booth.js` on top of the stock drop:
- **Distinct block backs**: the original `add()` loop gave every `block-*` roll ticket the same `back-c` reverse and every `block-*` pass the same blank reverse (also true of `star-*`, fixed along with it). Each of the 7 named ids (`block-admit-one`→`back-c`, `block-carousel`→`back-d`, `block-ride`→`back-a`, `block-game`→`back-b`, `block-day`→`dates`, `block-week`→`terms`, `block-weekend`→new `punch` gate-check back) now gets its own reverse; `tools/check_ticket_booth_v2.py` hashes all 7 back SVGs and fails if any two match.
- **Raffle contact field**: the `contact` reverse (NAME/PHONE lines) was already in `tickets.js` as `raffle-a`'s default and in `booth.js`'s reverse-select list for roll/double tickets — it just needed surfacing/confirming; no code change was required here, only verification (see the UI's Reverse dropdown under Double rolls).
- **Bigger end-read serial**: `column()`'s edge/torn-end serial font-size was bumped from 39 to 68 (width 208→252) so the number read off a rolled/stacked stub or the torn edge is prominent, matching the draw stub and the customer coupon (same shared sequence, both halves render the same enlarged edge number).

**Crew shirts / Paper for Three.js**: folded into this tool rather than a new `docs/shirts/` page, since `booth.js`'s existing "Crew shirts" tab already had the full 2D feature set (3½" chest + 12" back print, disableable lettering, transparent ride-silhouette download). The only missing piece was the real stock/cloth+logo *3D* system from `src/stock.mjs` — added as `src/lab3d.js`, a small three.js scene mounted under the Materials tab (`#stage3d`) that calls `makeStock()` live for whichever substrate (including `cloth`/`edge`) is selected, reusing the site's existing `docs/vendor/three.module.min.js` via an import map. This keeps the tool self-contained under `docs/admissions/` and gives the crew-shirt ask a real lit 3D material, not just another flat swatch.

## Try the counter

- Start on the red Midway strip. Tear one and compare its broken ties with the connected perforations. Turn over flips the stock. The proof below shows the most recently issued piece on both sides. Refill rewinds the current batch. This is a design sandbox, with no persistent sales ledger.
- Double rolls share one sequence between halves. Separate pair shows the draw stub and the matching customer coupon. Pick a reverse for handwriting or leave the stock unprinted. The lucky draw includes a wheel engraving on the keeper.
- Booklets have ten leaves, a short bound stub and a long coupon. Issuing separates the two. Sheets use a 3 × 4 grid. After the last ticket, load the next batch to continue numbering. Turn over before saving a sheet, strip or ten leaves to export the reverse layout. For duplex printing flip on the vertical axis, use actual size and proof alignment. Ten leaves occupy 12 × 10 inches. These are artwork files without printer trim allowances.
- Passes are 3½ × 2 inches. The employee preset has a blue year and space for handwriting. Clear Print serials to omit numbers. Select a child, adult or senior design for each duration. Week passes avoid a fixed day count. Event dates on the back can be filled in by hand. Text uses live system fonts, so outline a copy in your vector editor for press work.
- Crew shirts preview a 3½ inch left chest print and 12 inch back print in one ink. Disable lettering to supply your own, or download the transparent ride silhouette. White ink may be invisible against a white viewer.
- The controls are live, including for the last proof. Changing artwork or entering a new start resets the batch. Use the seed to vary fiber breaks. Preview grain stays out of the scalable vector exports.

- Wristbands come in 10 × 1 inch sheets of four bands with diagonal security cuts and a simulated adhesive liner at the end. Choose an admission class separately. The four-up export starts at the next available number.
- The Materials tab opens the current stock. Select another surface or layer, zoom and pan with the pointer. The viewer uses compressed 448 px crops, with a simulated light pass for relief. The full maps are in the ZIP. SVG downloads contain vectors only.
- Roll SVG projects adjacent designs onto an elliptical roll in narrow vector sections. For editing type, use the flat templates. The exported roll uses SVG 2 use references and nested viewports. Use a modern browser as the reference renderer.
- The previous winchester asset ID is now midway.

## Files and integration

- catalog.json lists 48 designs, file paths, default reverse, dimensions and stock. Coordinates use 300 units per inch. Torn exports add 8 units of transparent room on each side for projecting fibers.
- svg/front and svg/back contain unnumbered white stock. Unprinted backs intentionally contain just the paper silhouette. svg/ink has transparent printing layers, with knockouts. The employee year keeps its blue accent. svg/parts splits paired layouts. svg/alternates contains four interchangeable backs. svg/rides contains eight one-color designs.
- examples includes a historical interpretation, a paired raffle, strips and torn samples. The pass has no copied signature. The historical serial range is retained on a generic redraw. Unseen historical backs, paper weights and exact dimensions are artistic choices.
- Load src/art.js then src/tickets.js as classic browser scripts, or use CommonJS. src/paper.js and src/booth.js are only needed for the UI.

```js
const P = require('./src/tickets.js')
const d = P.byId['raffle-a']
const o = {company:'County Fair', n:412, seed:27, paper:'#ffc954', ink:'#141414', reverse:'contact'}
const entryBack = P.save(d, o, true, 'stub', true)
const claimFront = P.save(d, o, false, 'keep', true)
```

Pass null for n to omit serials. The remaining arguments are reverse, part (all, stub, keep), torn and inkOnly. Use trusted CSS hex colors. For separate stock and print, use the same SVG viewBox. A blank ink file is transparent.

## Paper for Three.js

Serve the repo over HTTP when importing the ES module. The demo HTML itself works offline. Bring your own Three.js instance.

```js
import * as THREE from 'three'
import {makeStock} from './src/stock.mjs'
const stock = await makeStock(THREE, 'cloth', {tint:0x254984, repeat:[4,4]})
shirt.material = stock.material
const fringe = await makeStock(THREE, 'edge', {repeat:[1,2]})
rightEdge.material = fringe.material
// Call stock.dispose() and fringe.dispose() after removing the meshes.
```

The 1024² PNG sets are pulp (roll), coupon (book and sheet), card (pass), band (wristband), cloth (procedural jersey) and edge (exposed paper fibers). Paper maps use a generated paper study with added fibers. The edge is a narrow strip with opacity falling off toward the right. Map it to UV 0–1 along the outside of a ticket with solid paper ending before the fringe. It repeats vertically only. Use left:true for the opposite side. Rotate the strip geometry for a horizontal tear. For a simpler flat torn shape use the booth SVGs. No opacity map is required for their vector contour.

Color is sRGB, normal is tangent-space OpenGL, roughness and height are linear. The loader returns height separately so the normal and bump are not doubled. For glTF UVs try flipY:false. Stock tint multiplies color. Use the matching transparent ink as a decal or composite in UV space. For simulation try 0.13, 0.17 and 0.32 mm thickness for roll, coupon and card respectively. The material sets approximate appearance and are not measured scans.

Run npm run build from this directory with Node 20+ to regenerate assets and the offline page. npm test checks all layouts. Only rebuilding textures requires npm install followed by npm run materials and npm run build.

## Visual references

- [Lewis Moten's July 1996 photographs and keepsakes](https://lewismoten.com/1996/07/21/winchester-amusement-company-amusement-ride-technician/) informed the strip, employee card and crew shirt. The default company is fictional.
- [Fun Carnival](https://www.funcarnival.com/products/roll-tickets-admit-one-red-2000-roll) informed the 1 × 2 inch sequential roll.
- [US Ticket](https://us-ticket.com/product/bristol-double-roll-raffle-tickets/) and [EHP](https://www.ehptickets.com/category/dbl-roll-tickets) informed matched draw and keep halves with contact fields.
- [J Forms](https://www.jforms.com/sheet_tickets/sheet_tickets.htm) and [Laser Sharp](https://lasersharp.ca/raffle-tickets/) informed perforated sheets and bound raffle stubs.

No vendor images are bundled.
