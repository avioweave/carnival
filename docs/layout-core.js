// ---------------------------------------------------------------------
// Shared midway-topology placement core, factored out of layout.html so
// every page that needs a real carnival grounds layout (layout.html
// itself, and grounds-view.html's carnival-size + day/night view)
// solves from the exact same code, not a copy-pasted fork. Same seed +
// same catalog subset => same layout on every page that imports this
// module.
//
// Topology (redesigned 2026-12-31 from Lewis's complaint that the old
// ring-of-scattered-dots read as "floating"/"odd"/"not a typical
// layout"), sourced from:
//  - portablecarnivals.com's zone table: Entrance -> Ticketing -> Anchor
//    Ride -> Family Ride -> Thrill Ride zones, a Game Booth Lane BETWEEN
//    the rides and food, a Food/Rest zone, a Support/backstage zone
//    behind the ride line, and a clear emergency route.
//  - carnivalwarehouse.com quoting ride-layout veteran Ricky Reithoffer:
//    midway rides form "a string... look down the midway and all the
//    rides are lined up", shorter rides on the outer edges progressing
//    to the tallest for a varied skyline, kept pedestrian traffic
//    flowing ("Line Eaters" placed to keep people moving).
// This module lays the whole midway out along one lane (x axis): an
// entrance gateway, then a ride row-pair flanking a central walkway,
// then a game-booth row-pair, then a food/rest row-pair, with the
// grounds-utility backstage band set behind the ride line across a
// service/emergency gap, and a paved midway surface running the length
// of the ride+game+food lane.
// ---------------------------------------------------------------------

// Measured real footprints (meters), read from the landed GLBs in
// docs/models/ with glTF-Transform's getBounds() over the actual scene
// graph (world-space AABB, not a guess). Mapping from catalog id -> the
// specific model file was done by hand where the catalog id or its
// "alias" text names the same prop the model's filename/label describes.
export const MEASURED = {"sky-stitch":{"x":17.44,"z":8.4,"model":"sky-stitch"},"grand-bobbin":{"x":32.44,"z":11.56,"model":"grand-bobbin"},"egg":{"x":59.61,"z":49.51,"model":"egg-whisk"},"wheel":{"x":21.56,"z":11.56,"model":"bobbin-gondola"},"floss":{"x":2.63,"z":1.99,"model":"cart-cotton-candy"},"pop":{"x":1.66,"z":0.91,"model":"cart-popcorn"},"lemon":{"x":7.22,"z":2.96,"model":"lemonade"},"cream":{"x":7.22,"z":2.96,"model":"soft-serve"},"ice":{"x":5.53,"z":2.96,"model":"snow-cones"},"pretzel":{"x":1.65,"z":0.91,"model":"cart-soft-pretzels"},"ear":{"x":7.22,"z":2.96,"model":"elephant-ears"},"griddle":{"x":2.64,"z":1.99,"model":"cart-hot-dogs"},"nuts":{"x":2.62,"z":1.99,"model":"cart-roasted-nuts"},"peanuts":{"x":1.79,"z":1.68,"model":"cart-boiled-peanuts"},"barrel":{"x":1.02,"z":1.1,"model":"cart-pickle-barrel"},"dill":{"x":1.61,"z":1.68,"model":"cart-pickle-stand"},"darts":{"x":7.85,"z":5.45,"model":"game-darts"},"ducks":{"x":4.93,"z":4.93,"model":"game-ducks"},"rings":{"x":4.93,"z":4.93,"model":"game-rings"},"hoops":{"x":7.85,"z":5.45,"model":"game-hoops"},"bottles":{"x":6.58,"z":3.64,"model":"game-bottles"},"moles":{"x":7.85,"z":5.45,"model":"game-moles"},"roll":{"x":7.85,"z":5.45,"model":"game-roll"},"bowls":{"x":4.93,"z":4.93,"model":"game-fish"},"fortune":{"x":6.57,"z":3.64,"model":"game-wheel"},"basket":{"x":6.57,"z":3.64,"model":"game-bucket"},"water":{"x":7.84,"z":5.44,"model":"game-clown"},"aid":{"x":5.36,"z":4.69,"model":"aid"},"arch":{"x":9.85,"z":1.16,"model":"arch"},"bunk":{"x":11.9,"z":3.83,"model":"bunk"},"crossing":{"x":7.77,"z":0.95,"model":"crossing"},"diesel":{"x":7.82,"z":2.2,"model":"diesel"},"dining":{"x":8.44,"z":6.37,"model":"dining"},"distro":{"x":2.31,"z":2.13,"model":"distro"},"lights":{"x":3.84,"z":2.75,"model":"lights"},"operator":{"x":2.5,"z":2.28,"model":"operator"},"rails":{"x":4.27,"z":6.43,"model":"rails"},"shop":{"x":8.28,"z":5.07,"model":"shop"},"stock":{"x":9.15,"z":5.39,"model":"stock"},"tickets":{"x":7.39,"z":4.39,"model":"tickets"},"toilets":{"x":7.04,"z":2.93,"model":"toilets"},"trash":{"x":1.62,"z":0.92,"model":"trash"},"water-tank":{"x":6.43,"z":3.72,"model":"water-tank"},"ticket-single":{"x":1.85,"z":2.91,"model":"ticket-single"},"atm":{"x":0.54,"z":0.61,"model":"atm"},"atm-hood":{"x":1.34,"z":1.63,"model":"atm-hood"},"atm-duo":{"x":5.17,"z":2.68,"model":"atm-duo"},"waypost":{"x":2.37,"z":1.25,"model":"waypost"},"restock":{"x":1.4,"z":0.74,"model":"restock"},"pa":{"x":1.91,"z":1.42,"model":"pa"},"hammer":{"x":2.9,"z":2.05,"model":"game-hammer"},"ladder":{"x":3.4,"z":5.95,"model":"game-ladder"},"cats":{"x":4.79,"z":4.15,"model":"game-cats"},"dunk":{"x":3.93,"z":3.46,"model":"game-dunk"},"claw":{"x":1.54,"z":1.44,"model":"game-claw"},"fish":{"x":4.33,"z":4.11,"model":"game-magnet"},"face":{"x":4.62,"z":4.3,"model":"game-face"},"ridge":{"x":6.57,"z":3.64,"model":"game-rails"},"horse":{"x":7.84,"z":5.44,"model":"game-horse"},"star":{"x":7.84,"z":5.44,"model":"game-star"},"milk":{"x":6.58,"z":3.64,"model":"game-milk"},"dice":{"x":4.93,"z":4.93,"model":"game-dice"},"derby":{"x":7.84,"z":5.44,"model":"game-derby"},"cans":{"x":6.57,"z":3.64,"model":"game-cans"},"lobster":{"x":4.93,"z":4.93,"model":"game-lobster"},"bowling":{"x":6.57,"z":3.64,"model":"game-bowling"},"gold":{"x":4.93,"z":4.93,"model":"game-gold"},"frog":{"x":4.93,"z":4.93,"model":"game-frog"},"tubes":{"x":4.93,"z":4.93,"model":"game-tubes"},"goblet":{"x":4.93,"z":4.93,"model":"game-goblet"},"pegs":{"x":7.84,"z":5.44,"model":"game-pegs"},"mallard":{"x":7.84,"z":5.44,"model":"game-mallard"},"football":{"x":6.57,"z":3.64,"model":"game-football"},"soccer":{"x":6.57,"z":5.3,"model":"game-soccer"},"baseball":{"x":6.57,"z":3.64,"model":"game-baseball"},"bank":{"x":6.57,"z":3.64,"model":"game-bank"},"blocks":{"x":6.57,"z":3.64,"model":"game-blocks"},"pitch":{"x":4.93,"z":4.93,"model":"game-pitch"},"poles":{"x":4.93,"z":4.93,"model":"game-poles"},"bingo":{"x":4.93,"z":4.93,"model":"game-bingo"},"pick":{"x":6.57,"z":3.64,"model":"game-pick"},"ballrace":{"x":7.84,"z":5.44,"model":"game-ballrace"},"funnel":{"x":6.52,"z":4.68,"model":"food-funnel"},"dogs":{"x":4.69,"z":3.18,"model":"food-dogs"},"apples":{"x":3.15,"z":1.72,"model":"food-apples"},"pizza":{"x":6.52,"z":4.75,"model":"food-pizza"},"grill":{"x":4.09,"z":3.1,"model":"food-grill"},"fries":{"x":6.52,"z":4.75,"model":"food-fries"},"kettle":{"x":4.94,"z":3.94,"model":"food-kettle"},"smoke":{"x":7.45,"z":3.74,"model":"food-smoke"},"skewers":{"x":4.24,"z":3.11,"model":"food-skewers"},"corn":{"x":5.36,"z":2.92,"model":"food-corn"},"fudge":{"x":4.94,"z":3.94,"model":"food-fudge"},"token":{"x":1.11,"z":1.06,"model":"token"},"ticket-board":{"x":0.75,"z":0.61,"model":"ticket-board"},"gate-sign":{"x":1.05,"z":0.06,"model":"gate-sign"},"waiver":{"x":0.73,"z":0.06,"model":"waiver"},"warning":{"x":0.73,"z":0.06,"model":"warning"},"staff":{"x":0.73,"z":0.06,"model":"staff"},"golf-cart":{"x":5.67,"z":1.27,"model":"golf-cart"},"utility-trailer":{"x":2.41,"z":1.27,"model":"utility-trailer"},"game-trailer":{"x":6.79,"z":4.05,"model":"game-trailer"},"pa-pole":{"x":1.57,"z":1.57,"model":"pa-pole"},"height-check":{"x":0.84,"z":0.56,"model":"height-check"},"condiments":{"x":2.19,"z":0.8,"model":"condiments"},"register":{"x":0.39,"z":0.38,"model":"register"},"bunting":{"x":4.83,"z":0.24,"model":"bunting"},"balloon-cart":{"x":1.79,"z":1.2,"model":"balloon-cart"},"twist":{"x":4.62,"z":4.3,"model":"twist"},"carousel":{"x":16.12,"z":20.93,"model":"carousel"},"organ":{"x":9.9,"z":4.44,"model":"organ"},"busker":{"x":1.72,"z":0.87,"model":"busker"},"roulette":{"x":17.56,"z":23.05,"model":"roulette"},"coil":{"x":22.86,"z":28.16,"model":"coil"},"loop":{"x":20.92,"z":15.14,"model":"loop"},"ship":{"x":22.41,"z":14.94,"model":"ship"},"dragon":{"x":30.65,"z":27.12,"model":"dragon"},"funhouse":{"x":21.5,"z":18.23,"model":"funhouse"},"boats":{"x":16.55,"z":21.68,"model":"boats"},"planes":{"x":21.02,"z":26.5,"model":"planes"},"dodgems":{"x":23.11,"z":21.39,"model":"dodgems"},"tilt":{"x":18.54,"z":23.73,"model":"tilt"},"cups":{"x":15.36,"z":20.27,"model":"cups"},"train":{"x":33.19,"z":23.88,"model":"train"},"slide":{"x":12.43,"z":30.82,"model":"slide"},"saucer":{"x":13.75,"z":19.49,"model":"saucer"},"rotor":{"x":13.73,"z":19.6,"model":"rotor"},"drop":{"x":12.43,"z":13.55,"model":"drop"},"music":{"x":19.73,"z":26.14,"model":"music"},"carpet":{"x":22.01,"z":14.39,"model":"carpet"},"pendulum":{"x":27.27,"z":20.74,"model":"pendulum"},"ghost":{"x":26.65,"z":27.4,"model":"ghost"},"maze":{"x":13.45,"z":17.09,"model":"maze"},"bounce":{"x":13.69,"z":17.69,"model":"bounce"},"convoy":{"x":17.04,"z":22.53,"model":"convoy"},"chutes":{"x":20.92,"z":26.42,"model":"chutes"},"octopus":{"x":22.85,"z":28.11,"model":"octopus"},"double":{"x":26.92,"z":15.14,"model":"double"},"tower":{"x":25.69,"z":31.03,"model":"tower"},"hammers":{"x":24.25,"z":15.46,"model":"hammers"},"rock":{"x":17.34,"z":15.14,"model":"rock"},"ring":{"x":21.11,"z":13.62,"model":"ring"},"mouse":{"x":35.18,"z":32.87,"model":"mouse"},"flume":{"x":42.29,"z":27.93,"model":"flume"}};

// Catalog ids that also appear verbatim as a viewer.html <option value>.
export const VIEWER_IDS = new Set(["sky-stitch","grand-bobbin","egg-whisk","bobbin-gondola","cart-cotton-candy","cart-popcorn","lemonade","soft-serve","snow-cones","cart-soft-pretzels","elephant-ears","cart-hot-dogs","cart-roasted-nuts","cart-boiled-peanuts","cart-pickle-barrel","cart-pickle-stand","game-darts","game-ducks","game-rings","game-hoops","game-bottles","game-moles","game-roll","game-fish","aid","arch","bunk","crossing","diesel","dining","distro","lights","operator","rails","shop","stock","tickets","toilets","trash","water-tank","roulette","coil","loop","ship","carousel","dragon","funhouse","boats","planes","dodgems","tilt","cups","train","slide","saucer","rotor","drop","music","carpet","pendulum","ghost","maze","bounce","convoy","chutes","octopus","double","tower","hammers","rock","ring","mouse","flume","game-clown","game-bucket","game-wheel","game-rails","game-horse","game-star","game-milk","game-dice","game-derby","game-cans","game-lobster","game-bowling","game-gold","game-frog","game-tubes","game-goblet","game-pegs","game-mallard","game-football","game-soccer","game-baseball","game-bank","game-blocks","game-pitch","game-poles","game-bingo","game-pick","game-ballrace","ticket-single","atm","atm-hood","atm-duo","waypost","restock","pa","game-hammer","game-ladder","game-cats","game-dunk","game-claw","game-magnet","game-face","food-funnel","food-dogs","food-apples","food-pizza","food-grill","food-fries","food-kettle","food-smoke","food-skewers","food-corn","food-fudge","token","ticket-board","gate-sign","waiver","warning","staff","golf-cart","utility-trailer","game-trailer","pa-pole","height-check","condiments","register","bunting","balloon-cart","twist","organ","busker"]);

// Grounds utility/service subset that must stay screened behind the ride
// line, off the public guest route.
export const GROUNDS_BACKSTAGE = new Set(["diesel","distro","lights","water-tank","haul","bunk","shop","stock","operator","chain-cart","trash","restock"]);

// Midway Games category ids use the '-far' LOD tier for this scattered
// top-down/overview scene.
export function modelUrlFor(item, m) {
  const suffix = item.category === 'Games' ? '-far' : '';
  return `models/${m.model}${suffix}.glb`;
}

// Fallback footprint rule for any catalog item with no landed GLB yet.
export function fallbackFootprint(item) {
  if (item.category === 'Rides') {
    const cap = item.capacity || item.units || 8;
    const side = 8 + 1.6 * Math.sqrt(cap);
    return { x: side, z: side * 0.7 };
  }
  if (item.category === 'Games') return { x: 6.2, z: 5.0 };
  if (item.category === 'Food') return { x: 3.2, z: 2.4 };
  const a = (item.alias || '').toLowerCase();
  if (/trailer|tanker|tower|generator|wagon/.test(a)) return { x: 6.5, z: 3.2 };
  if (/tent|kiosk|booth|van|arch|canopy/.test(a)) return { x: 4.0, z: 3.0 };
  return { x: 2.4, z: 2.2 };
}

export function footprintOf(item) {
  const m = MEASURED[item.id];
  if (m) return { x: m.x, z: m.z, measured: true, model: m.model };
  return { ...fallbackFootprint(item), measured: false };
}

export function linkFor(item) {
  const m = MEASURED[item.id];
  if (m && VIEWER_IDS.has(m.model)) return 'viewer.html?model=' + m.model;
  return 'index.html#pages/' + item.id;
}

// Seeded PRNG (SplitMix32) — same seed + same catalog => same layout.
export function makeRng(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x9e3779b9) | 0;
    let t = a ^ (a >>> 16);
    t = Math.imul(t, 0x21f0aaad);
    t ^= t >>> 15;
    t = Math.imul(t, 0x735a2d97);
    t ^= t >>> 15;
    return (t >>> 0) / 4294967296;
  };
}

// ---------------------------------------------------------------------
// Midway lane builders
// ---------------------------------------------------------------------

const GAP = 2.4;      // walk-around/service gap between adjacent midway neighbours
const LANE_GAP = 7;   // gap between successive lane zones along the midway
const WALK_W = 10;    // central pedestrian walkway width
const ROW_PAD = 1.6;  // gap from the walkway edge to a row's near edge
const BACK_GAP = 6;   // service/emergency lane between the ride line and backstage

// Split a size-sorted list into two side-by-side rows (alternating, so
// each row keeps an ascending-by-size subsequence of the whole), then
// arrange each row "outside-in": smallest at both ends, largest in the
// middle. That's the varied-skyline progression Ricky Reithoffer
// describes — shorter rides on the outer edges of the string, building
// up to the tallest in the center — applied here to any row of items by
// footprint size (the catalog carries no explicit height, so footprint
// scale is used as the size proxy).
function twoRows(items) {
  const sorted = [...items].sort((a, b) => a.r - b.r);
  const rowA = [], rowB = [];
  sorted.forEach((it, i) => (i % 2 === 0 ? rowA : rowB).push(it));
  const arrange = (row) => {
    const n = row.length, order = new Array(n);
    let lo = 0, hi = n - 1;
    row.forEach((it, i) => { if (i % 2 === 0) order[lo++] = it; else order[hi--] = it; });
    return order;
  };
  return { rowA: arrange(rowA), rowB: arrange(rowB) };
}

// Lay one row left-to-right from xStart with real adjacency: a tight
// GAP between neighbours (walk-around/service access), not an isolated
// random scatter. Returns the placed items plus the row's reach.
function layRow(row, xStart, z) {
  const placed = [];
  let x = xStart;
  for (const it of row) {
    x += it.r;
    placed.push({ ...it, x, z, r: it.r });
    x += it.r + GAP;
  }
  const maxR = row.reduce((m, it) => Math.max(m, it.r), 0);
  return { placed, xEnd: row.length ? x - GAP : xStart, maxR };
}

// Build one lane segment (ride row-pair, game-booth row-pair, or
// food/rest row-pair) as two rows flanking the central pedestrian
// walkway — row A on the north (-z) side, row B on the south (+z) side,
// both starting at the same xStart so the segment reads as one length
// of the midway string rather than a scattered interior.
function buildZone(items, xStart) {
  const { rowA, rowB } = twoRows(items);
  const rA = layRow(rowA, xStart, 0);
  const rB = layRow(rowB, xStart, 0);
  const zA = -(WALK_W / 2 + ROW_PAD + rA.maxR);
  const zB = (WALK_W / 2 + ROW_PAD + rB.maxR);
  const placed = [
    ...rA.placed.map((p) => ({ ...p, z: zA })),
    ...rB.placed.map((p) => ({ ...p, z: zB })),
  ];
  const xEnd = Math.max(rA.xEnd, rB.xEnd, xStart + 0.01);
  const outerA = WALK_W / 2 + ROW_PAD + 2 * rA.maxR;
  const outerB = WALK_W / 2 + ROW_PAD + 2 * rB.maxR;
  return { placed, xStart, xEnd, outerA, outerB, rowBOuterZ: zB + rB.maxR };
}

// Greedy shelf bin-packing for the backstage utility yard: fill shelves
// along x up to the ride-lane's own width, starting a new shelf deeper
// in z (away from the ride line) when a shelf is full. This keeps the
// screened utility band a real rectangle behind the ride line rather
// than another scattered ring.
function shelfPack(items, xStart, laneWidth, zStart) {
  if (!items.length) return { placed: [], zReach: zStart, xMax: xStart + laneWidth };
  const sorted = [...items].sort((a, b) => b.r - a.r);
  let x = xStart, z = zStart, shelfMaxR = 0;
  let xLimit = xStart + Math.max(laneWidth, sorted[0].r * 2 + GAP);
  const placed = [];
  for (const it of sorted) {
    if (x + it.r * 2 + GAP > xLimit && x > xStart) {
      // Next shelf starts a full shelfMaxR diameter deeper: the previous
      // shelf's items are centered shelfMaxR into the shelf, so their
      // own far edge reaches a further shelfMaxR beyond that center.
      z += 2 * shelfMaxR + GAP;
      x = xStart; shelfMaxR = 0;
    }
    x += it.r;
    placed.push({ ...it, x, z: z + it.r, r: it.r });
    shelfMaxR = Math.max(shelfMaxR, it.r);
    x += it.r + GAP;
  }
  return { placed, zReach: z + 2 * shelfMaxR, xMax: Math.max(xLimit, ...placed.map((p) => p.x + p.r)) };
}

export function solve(seed, catalog) {
  const rng = makeRng(seed);
  const all = catalog.map((c) => {
    const fp = footprintOf(c);
    return { ...c, fp, r: Math.max(fp.x, fp.z) / 2 };
  });

  const rides = all.filter((c) => c.category === 'Rides');
  const games = all.filter((c) => c.category === 'Games');
  const food = all.filter((c) => c.category === 'Food');
  const groundsBack = all.filter((c) => c.category === 'Grounds' && GROUNDS_BACKSTAGE.has(c.id));
  const groundsPublic = all.filter((c) => c.category === 'Grounds' && !GROUNDS_BACKSTAGE.has(c.id));

  // Entrance gateway: the arch, if the catalog has it, plus a ticketing
  // booth just inside it. Any other public Grounds item (first aid,
  // toilets, dining, trash, crossing, rails...) joins the Food/Rest
  // zone at the far end, next to seating, per the zone-table guidance.
  const archI = groundsPublic.findIndex((c) => c.id === 'arch');
  const arch = archI >= 0 ? groundsPublic.splice(archI, 1)[0] : null;
  const ticketsI = groundsPublic.findIndex((c) => c.id === 'tickets');
  const tickets = ticketsI >= 0 ? groundsPublic.splice(ticketsI, 1)[0] : null;
  const restPublic = groundsPublic;

  // Seeded, non-functional variety: mirror the whole midway's left/right
  // sense so two seeds don't always put row A on the exact same side
  // (purely a presentation flip — footprint sizing/ordering below is
  // still a deterministic function of catalog contents only).
  const mirrorZ = rng() < 0.5 ? -1 : 1;

  let xCursor = 0;
  const entrance = [];
  if (arch) {
    // Rotated 90°: the arch's long dimension (its MEASURED x) crosses
    // the walkway like a real gate instead of running along the lane.
    const halfAlong = arch.fp.z / 2;
    const x = xCursor + halfAlong;
    entrance.push({ ...arch, x, z: 0, r: arch.r, rotY: Math.PI / 2 });
    // Advance by the arch's full disc radius (not just its rotated
    // physical depth) so the next entrance item stays clear under the
    // same circular overlap approximation verify() uses everywhere else.
    xCursor = x + arch.r + GAP;
  }
  if (tickets) {
    const x = xCursor + tickets.r;
    entrance.push({ ...tickets, x, z: mirrorZ * (WALK_W / 2 - Math.min(tickets.r, WALK_W / 2 - 0.5)), r: tickets.r, rotY: 0 });
    xCursor = x + tickets.r + LANE_GAP * 0.6;
  }
  xCursor += LANE_GAP * 0.4;

  // Ride lane: the "string" of rides flanking the walkway.
  const rideZone = buildZone(rides, xCursor);
  xCursor = rideZone.xEnd + LANE_GAP;

  // Game Booth Lane: between the rides and the food/rest zone.
  const gameZone = buildZone(games, xCursor);
  xCursor = gameZone.xEnd + LANE_GAP;

  // Food/Rest zone: food trailers/carts plus guest-amenity Grounds items,
  // clustered together at the far end of the midway.
  const foodZone = buildZone([...food, ...restPublic], xCursor);
  xCursor = foodZone.xEnd;

  const applyMirror = (p) => ({ ...p, z: p.z * mirrorZ });
  const rideItems = rideZone.placed.map(applyMirror);
  const gameItems = gameZone.placed.map(applyMirror);
  const foodItems = foodZone.placed.map(applyMirror);

  // Backstage utility yard: screened behind the ride line specifically
  // (row B / the south side before mirroring), across a service/
  // emergency lane gap, spanning the ride lane's own x-footprint.
  const backInner = rideZone.rowBOuterZ + BACK_GAP;
  const laneWidth = Math.max(rideZone.xEnd - rideZone.xStart, 1);
  const back = shelfPack(groundsBack, rideZone.xStart, laneWidth, backInner);
  const backItems = back.placed.map(applyMirror);

  const laneOuterNeg = Math.max(rideZone.outerA, gameZone.outerA, foodZone.outerA);
  const laneOuterPos = Math.max(rideZone.outerB, gameZone.outerB, foodZone.outerB);

  // Paved/gravel midway surface running the length of the ride+game+
  // food lane only — this is the "keeps all rides on pavement" answer.
  // The backstage utility yard behind it stays ungraded ground.
  const midwaySurface = {
    xMin: -3,
    xMax: foodZone.xEnd + 3,
    zMin: -Math.max(laneOuterNeg, laneOuterPos) - 1.5,
    zMax: Math.max(laneOuterNeg, laneOuterPos) + 1.5,
  };

  const reachAll = Math.max(laneOuterNeg, laneOuterPos, back.zReach);
  const bounds = {
    xMin: -8,
    xMax: foodZone.xEnd + 8,
    zMin: -(reachAll + 8),
    zMax: (reachAll + 8),
  };

  return {
    entrance,
    rides: rideItems,
    games: gameItems,
    food: foodItems,
    back: backItems,
    zones: {
      walkWidth: WALK_W,
      midwayXStart: 0,
      midwayXEnd: foodZone.xEnd,
      midwaySurface,
      rideZone: { xStart: rideZone.xStart, xEnd: rideZone.xEnd },
      gameZone: { xStart: gameZone.xStart, xEnd: gameZone.xEnd },
      foodZone: { xStart: foodZone.xStart, xEnd: foodZone.xEnd },
      backZone: { xStart: rideZone.xStart, xEnd: rideZone.xEnd, zNear: backInner * mirrorZ, zFar: back.zReach * mirrorZ },
      bounds,
    },
  };
}

// Verification: re-check every placed item against its zone rule (clear
// of the central walkway, backstage kept behind the ride line), plus a
// global pairwise overlap pass.
export function verify(sol) {
  const lines = [];
  let pass = 0, fail = 0;
  const everything = [...sol.entrance, ...sol.rides, ...sol.games, ...sol.food, ...sol.back];

  const checkWalkClear = (list, label) => {
    for (const p of list) {
      const ok = Math.abs(p.z) - p.r >= sol.zones.walkWidth / 2 - 0.05;
      if (ok) pass++; else { fail++; lines.push(`FAIL ${label}-clear-of-walkway ${p.id} z=${p.z.toFixed(1)} r=${p.r.toFixed(1)}`); }
    }
  };
  checkWalkClear(sol.rides, 'ride');
  checkWalkClear(sol.games, 'game');
  checkWalkClear(sol.food, 'food');

  for (const p of sol.back) {
    const d = Math.abs(p.z);
    const backInnerAbs = Math.abs(sol.zones.backZone.zNear);
    const ok = d - p.r >= backInnerAbs - 0.05;
    if (ok) pass++; else { fail++; lines.push(`FAIL backstage-behind-ride-line ${p.id} z=${p.z.toFixed(1)}`); }
  }

  let overlaps = 0;
  for (let i = 0; i < everything.length; i++) {
    for (let j = i + 1; j < everything.length; j++) {
      const a = everything[i], b = everything[j];
      const dx = a.x - b.x, dz = a.z - b.z;
      const minD = a.r + b.r;
      if (dx * dx + dz * dz < minD * minD - 0.01) overlaps++;
    }
  }
  return { pass, fail, lines, overlaps, total: everything.length };
}
