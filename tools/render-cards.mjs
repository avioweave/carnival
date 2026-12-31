// render-cards.mjs — screenshot real GLB models through tools/capture.html (served from docs/),
// producing a faithful still FROM each actual model for docs/art/<catalog-id>.webp, replacing the
// old pre-model illustration stills.
//
// Usage:
//   1. cp tools/capture.html docs/_capture.html   (it must be served alongside docs/vendor + docs/models)
//   2. python3 -m http.server 18821 --directory docs &
//   3. node tools/render-cards.mjs tools/catalog-model-map.json /tmp/out
//   4. Convert the PNGs in /tmp/out to WebP (800x400, PIL quality 85) into docs/art/<id>.webp
//   5. rm docs/_capture.html; stop the http server
//
// catalog-model-map.json maps { "<catalog id>": "<models/*.glb id>" } — see the file for how it
// was derived (grep docs/pages/*.md for "A full 3D model ... now exists" + viewer.html?model=).
//
// Needs Playwright + a Chromium install; this repo doesn't vendor one, so point NODE_REQUIRE_FROM
// at any local node_modules/playwright (e.g. one of the assets-incoming/*/node_modules used to
// verify a model drop).
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync } from 'node:fs';

const playwrightFrom = process.env.PLAYWRIGHT_REQUIRE_FROM
  || new URL('../assets-incoming/egg-whisk/node_modules/playwright', import.meta.url).pathname;
const { chromium } = createRequire(import.meta.url)(playwrightFrom);

const mappingPath = process.argv[2];
const outdir = process.argv[3];
const serverUrl = process.env.CAPTURE_SERVER_URL || 'http://127.0.0.1:18821';
const mapping = JSON.parse(await (await import('node:fs/promises')).readFile(mappingPath, 'utf8'));
mkdirSync(outdir, { recursive: true });

const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 800, height: 400 }, deviceScaleFactor: 1 });

const results = [];
for (const [catalogId, modelId] of Object.entries(mapping)) {
  await page.goto(`${serverUrl}/_capture.html?model=${modelId}`, { waitUntil: 'load' });
  let status = 'loading';
  for (let i = 0; i < 100; i++) {
    status = await page.evaluate(() => window.__status);
    if (status !== 'loading') break;
    await page.waitForTimeout(150);
  }
  if (status !== 'rendered') {
    console.error('FAILED', catalogId, modelId, status);
    results.push({ catalogId, modelId, status, ok: false });
    continue;
  }
  const file = `${outdir}/${catalogId}.png`;
  await page.locator('#stage canvas').screenshot({ path: file });
  const metrics = await page.evaluate(() => window.__metrics);
  console.log('saved', catalogId, modelId, '->', file, JSON.stringify(metrics));
  results.push({ catalogId, modelId, status, ok: true, file, metrics });
}
await browser.close();
writeFileSync(`${outdir}/_results.json`, JSON.stringify(results, null, 2));
