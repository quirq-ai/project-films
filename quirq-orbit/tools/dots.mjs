// Counts the dots on each globe of the live quirq orbit site the way the site makes them, and
// exports what the globe plate draws. It loads the live page in headless Chrome, imports the
// site's own js/icons.js and runs a copy of sampleDots() from js/scene.js:71-110 (the function
// is private to its module, so it cannot be called from outside). Reads only; changes nothing.
//
//   node tools/dots.mjs            counts per globe
//   node tools/dots.mjs --export   also writes assets/plates/src/data/dots.json (the Work
//                                  globe's mask, rings and kept dots, seen head-on)

import { createRequire } from "node:module";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const film = process.cwd();
const URL = "https://quirq-orbit-xo-y24ube8.dev.apps.hello-xo.nl/";
const puppeteer = (await import(pathToFileURL(createRequire(path.join(film, "package.json")).resolve("puppeteer-core")).href)).default;
const { chrome } = await import(path.join(film, "scripts/chrome.mjs"));
const browser = await puppeteer.launch({
  executablePath: chrome(),
  headless: true,
  userDataDir: fs.mkdtempSync(path.join(os.tmpdir(), "qorbit-dots-")),
  args: ["--hide-scrollbars", "--ignore-gpu-blocklist", "--enable-gpu-rasterization", "--use-angle=metal"],
});
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1600, height: 1000 });
  await page.goto(URL, { waitUntil: "domcontentloaded", timeout: 90000 });
  await new Promise((r) => setTimeout(r, 4000));
  const out = await page.evaluate(async () => {
    const { drawIcon } = await import("/js/icons.js");
    const { SECTIONS } = await import("/js/content.js");
    // js/scene.js:71-110, returning plain numbers instead of THREE.Vector3s
    function sampleDots(iconId) {
      const S = 256;
      const cv = document.createElement("canvas");
      cv.width = cv.height = S;
      const ctx = cv.getContext("2d");
      drawIcon(ctx, iconId, S);
      const px = ctx.getImageData(0, 0, S, S).data;
      const alphaAt = (x, y) => {
        const ix = Math.floor(x), iy = Math.floor(y);
        if (ix < 0 || iy < 0 || ix >= S || iy >= S) return 0;
        return px[(iy * S + ix) * 4 + 3];
      };
      const step = 0.043;
      const span = 0.66;
      const centers = [0, Math.PI];
      const out = [];
      const rings = [];
      let candidates = 0;
      for (let lat = -1.3; lat <= 1.3; lat += step) {
        const ring = Math.cos(lat);
        const count = Math.max(1, Math.floor((Math.PI * 2 * ring) / step));
        rings.push({ lat, count });
        candidates += count;
        const off = (Math.round(lat / step) % 2) * 0.5;
        for (let k = 0; k < count; k++) {
          const lon = ((k + off) / count) * Math.PI * 2;
          for (const c of centers) {
            const dl = lon - c;
            const z = ring * Math.cos(dl);
            if (z < 0.25) continue;
            const x = ring * Math.sin(dl);
            const y = Math.sin(lat);
            const u = (x / span) * 0.5 + 0.5;
            const v = 0.5 - (y / span) * 0.5;
            if (alphaAt(u * S, v * S) > 110) {
              out.push({ x: ring * Math.sin(lon), y, z: ring * Math.cos(lon), c });
              break;
            }
          }
        }
      }
      // the mask itself, as a coarse 64 x 64 grid of covered cells (for the plate)
      const grid = [];
      for (let gy = 0; gy < 64; gy++) {
        let row = "";
        for (let gx = 0; gx < 64; gx++) row += alphaAt(gx * 4 + 2, gy * 4 + 2) > 110 ? "#" : ".";
        grid.push(row);
      }
      return { dots: out, rings, candidates, grid };
    }
    const res = {};
    for (const s of SECTIONS) {
      const r = sampleDots(s.icon);
      res[s.id] = {
        label: s.label, icon: s.icon, size: s.size, color: s.color,
        dots: r.dots.length,
        front: r.dots.filter((d) => d.c === 0).length,
        back: r.dots.filter((d) => d.c !== 0).length,
        rings: r.rings.length, candidates: r.candidates,
        maxRing: Math.max(...r.rings.map((q) => q.count)),
        data: r,
      };
    }
    return res;
  });
  let total = 0;
  for (const [id, r] of Object.entries(out)) {
    total += r.dots;
    console.log(`${id.padEnd(9)} icon ${r.icon.padEnd(9)} size ${r.size}  dots ${r.dots} (front ${r.front}, back ${r.back})  rings ${r.rings}  candidates ${r.candidates}  widest ring ${r.maxRing}`);
  }
  console.log(`total dots ${total}`);
  if (process.argv.includes("--export")) {
    const w = out.work.data;
    const file = path.join(film, "assets/plates/src/data/dots.json");
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(
      file,
      JSON.stringify({
        source: URL + " js/scene.js:71-110 and js/icons.js:29-41 (icon 'code'), run on 10 Dec 2026",
        icon: "code",
        rings: w.rings.map((r) => ({ lat: +r.lat.toFixed(4), count: r.count })),
        candidates: w.candidates,
        // kept dots facing longitude 0, seen head-on: x, y on the unit sphere
        dots: w.dots.filter((d) => d.c === 0).map((d) => [+d.x.toFixed(4), +d.y.toFixed(4)]),
        dotsTotal: w.dots.length,
        grid: w.grid,
      }),
    );
    console.log("wrote", path.relative(film, file));
  }
} finally {
  await browser.close();
}
