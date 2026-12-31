// ---------------------------------------------------------------------
// Shared zoned-placement core, factored out of layout.html so every page
// that needs "rides outer ring / games+food interior / utility backstage"
// placement (layout.html itself, and grounds-view.html's carnival-size +
// day/night view) solves from the exact same code, not a copy-pasted
// fork. Same seed + same catalog subset => same layout on every page
// that imports this module.
// ---------------------------------------------------------------------

// Measured real footprints (meters), read from the landed GLBs in
// docs/models/ with glTF-Transform's getBounds() over the actual scene
// graph (world-space AABB, not a guess). Mapping from catalog id -> the
// specific model file was done by hand where the catalog id or its
// "alias" text names the same prop the model's filename/label describes.
export const MEASURED = {"sky-stitch":{"x":17.44,"z":8.4,"model":"sky-stitch"},"grand-bobbin":{"x":32.44,"z":11.56,"model":"grand-bobbin"},"egg":{"x":59.61,"z":49.51,"model":"egg-whisk"},"wheel":{"x":21.56,"z":11.56,"model":"bobbin-gondola"},"floss":{"x":2.63,"z":1.99,"model":"cart-cotton-candy"},"pop":{"x":1.66,"z":0.91,"model":"cart-popcorn"},"lemon":{"x":7.22,"z":2.96,"model":"lemonade"},"cream":{"x":7.22,"z":2.96,"model":"soft-serve"},"ice":{"x":5.53,"z":2.96,"model":"snow-cones"},"pretzel":{"x":1.65,"z":0.91,"model":"cart-soft-pretzels"},"ear":{"x":7.22,"z":2.96,"model":"elephant-ears"},"griddle":{"x":2.64,"z":1.99,"model":"cart-hot-dogs"},"nuts":{"x":2.62,"z":1.99,"model":"cart-roasted-nuts"},"peanuts":{"x":1.79,"z":1.68,"model":"cart-boiled-peanuts"},"barrel":{"x":1.02,"z":1.1,"model":"cart-pickle-barrel"},"dill":{"x":1.61,"z":1.68,"model":"cart-pickle-stand"},"darts":{"x":7.85,"z":5.45,"model":"game-darts"},"ducks":{"x":4.93,"z":4.93,"model":"game-ducks"},"rings":{"x":4.93,"z":4.93,"model":"game-rings"},"hoops":{"x":7.85,"z":5.45,"model":"game-hoops"},"bottles":{"x":6.58,"z":3.64,"model":"game-bottles"},"moles":{"x":7.85,"z":5.45,"model":"game-moles"},"roll":{"x":7.85,"z":5.45,"model":"game-roll"},"fishtoss":{"x":4.93,"z":4.93,"model":"game-fish"},"aid":{"x":5.36,"z":4.69,"model":"aid"},"arch":{"x":9.85,"z":1.16,"model":"arch"},"bunk":{"x":11.9,"z":3.83,"model":"bunk"},"crossing":{"x":7.77,"z":0.95,"model":"crossing"},"diesel":{"x":7.82,"z":2.2,"model":"diesel"},"dining":{"x":8.44,"z":6.37,"model":"dining"},"distro":{"x":2.31,"z":2.13,"model":"distro"},"lights":{"x":3.84,"z":2.75,"model":"lights"},"operator":{"x":2.5,"z":2.28,"model":"operator"},"rails":{"x":4.27,"z":6.43,"model":"rails"},"shop":{"x":8.28,"z":5.07,"model":"shop"},"stock":{"x":9.15,"z":5.39,"model":"stock"},"tickets":{"x":7.39,"z":4.39,"model":"tickets"},"toilets":{"x":7.04,"z":2.93,"model":"toilets"},"trash":{"x":1.62,"z":0.92,"model":"trash"},"water-tank":{"x":6.43,"z":3.72,"model":"water-tank"}};

// Catalog ids that also appear verbatim as a viewer.html <option value>.
export const VIEWER_IDS = new Set(["sky-stitch","grand-bobbin","egg-whisk","bobbin-gondola","cart-cotton-candy","cart-popcorn","lemonade","soft-serve","snow-cones","cart-soft-pretzels","elephant-ears","cart-hot-dogs","cart-roasted-nuts","cart-boiled-peanuts","cart-pickle-barrel","cart-pickle-stand","game-darts","game-ducks","game-rings","game-hoops","game-bottles","game-moles","game-roll","game-fish","aid","arch","bunk","crossing","diesel","dining","distro","lights","operator","rails","shop","stock","tickets","toilets","trash","water-tank"]);

// Grounds utility/service subset that must stay screened behind the ride
// ring, off the public guest route.
export const GROUNDS_BACKSTAGE = new Set(["diesel","distro","lights","water-tank","haul","bunk","shop","stock","operator","chain-cart","trash"]);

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

// Zoned, non-overlapping placement by rejection sampling.
export function place(items, zoneFn, growFn, rng, maxAttempts = 2000) {
  const placed = [];
  for (const it of items) {
    let ok = false;
    let tries = 0;
    while (!ok) {
      tries++;
      const cand = zoneFn(it, rng);
      let clash = false;
      for (const p of placed) {
        const dx = cand.x - p.x, dz = cand.z - p.z;
        const minD = cand.r + p.r + 1.1;
        if (dx * dx + dz * dz < minD * minD) { clash = true; break; }
      }
      if (!clash) { placed.push({ ...it, x: cand.x, z: cand.z, r: cand.r }); ok = true; }
      else if (tries > maxAttempts) { growFn(); tries = 0; }
    }
  }
  return placed;
}

export function solve(seed, catalog) {
  const rng = makeRng(seed);
  const all = catalog.map((c) => {
    const fp = footprintOf(c);
    return { ...c, fp, r: Math.max(fp.x, fp.z) / 2 };
  });

  const rides = all.filter((c) => c.category === 'Rides');
  const groundsBack = all.filter((c) => c.category === 'Grounds' && GROUNDS_BACKSTAGE.has(c.id));
  const interior = all.filter((c) => !(c.category === 'Rides') && !(c.category === 'Grounds' && GROUNDS_BACKSTAGE.has(c.id)));

  const interiorArea = interior.reduce((s, c) => s + Math.PI * c.r * c.r, 0);
  let Rin = Math.max(18, Math.sqrt((interiorArea * 2.3) / Math.PI));
  const growIn = () => { Rin *= 1.15; };
  const shuffledInterior = [...interior].sort(() => rng() - 0.5);
  const interiorPlaced = place(
    shuffledInterior,
    (it, r) => {
      const rad = Math.sqrt(r()) * (Rin - it.r);
      const ang = r() * Math.PI * 2;
      return { x: rad * Math.cos(ang), z: rad * Math.sin(ang), r: it.r };
    },
    growIn,
    rng
  );
  Rin = Math.max(Rin, ...interiorPlaced.map((p) => Math.hypot(p.x, p.z) + p.r), 18);

  const GAP1 = 6;
  const ringInner = Rin + GAP1;
  const ringAreaNeeded = rides.reduce((s, c) => s + Math.PI * c.r * c.r, 0);
  let ringDepth = Math.max(
    20,
    (ringAreaNeeded * 2.4) / (2 * Math.PI * ringInner) + (rides.length ? Math.max(...rides.map((c) => c.r)) * 2 : 0)
  );
  const growRing = () => { ringDepth *= 1.2; };
  const shuffledRides = [...rides].sort(() => rng() - 0.5);
  const ridesPlaced = place(
    shuffledRides,
    (it, r) => {
      const rMin = ringInner + it.r;
      const rMax = ringInner + ringDepth - it.r;
      const rad = rMin + r() * Math.max(0, rMax - rMin);
      const ang = r() * Math.PI * 2;
      return { x: rad * Math.cos(ang), z: rad * Math.sin(ang), r: it.r };
    },
    growRing,
    rng
  );
  const ringOuter = ringInner + ringDepth;
  const actualRingOuter = Math.max(ringOuter, ...ridesPlaced.map((p) => Math.hypot(p.x, p.z) + p.r), ringOuter);

  const GAP2 = 5;
  const backInner = actualRingOuter + GAP2;
  const backAreaNeeded = groundsBack.reduce((s, c) => s + Math.PI * c.r * c.r, 0);
  let backDepth = Math.max(12, (backAreaNeeded * 2.4) / (2 * Math.PI * backInner) + 6);
  const growBack = () => { backDepth *= 1.2; };
  const shuffledBack = [...groundsBack].sort(() => rng() - 0.5);
  const backPlaced = place(
    shuffledBack,
    (it, r) => {
      const rMin = backInner + it.r;
      const rMax = backInner + backDepth - it.r;
      const rad = rMin + r() * Math.max(0, rMax - rMin);
      const ang = r() * Math.PI * 2;
      return { x: rad * Math.cos(ang), z: rad * Math.sin(ang), r: it.r };
    },
    growBack,
    rng
  );

  return {
    interior: interiorPlaced, rides: ridesPlaced, back: backPlaced,
    Rin, ringInner, ringOuter: actualRingOuter, backInner, backOuter: backInner + backDepth,
  };
}

// Verification: re-check every placed item's real coordinates against
// its zone rule, plus a global pairwise overlap pass.
export function verify(sol) {
  const lines = [];
  let pass = 0, fail = 0;
  const checkZone = (list, label, test) => {
    for (const p of list) {
      const d = Math.hypot(p.x, p.z);
      const ok = test(d, p);
      if (ok) pass++; else { fail++; lines.push(`FAIL ${label} ${p.id} r=${d.toFixed(1)}`); }
    }
  };
  checkZone(sol.rides, 'ride-in-ring', (d, p) => d - p.r >= sol.ringInner - 0.05 && d + p.r <= sol.ringOuter + 0.05);
  checkZone(sol.interior, 'interior-inside', (d, p) => d + p.r <= sol.Rin + 0.05);
  checkZone(sol.back, 'backstage-behind-ring', (d) => d >= sol.ringOuter - 0.05);

  const everything = [...sol.interior, ...sol.rides, ...sol.back];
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
