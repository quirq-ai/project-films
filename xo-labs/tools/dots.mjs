// Counts the dots on each globe of the live XO Labs site, the way the site makes them: it
// loads the live page in headless Chrome (GPU on), imports the site's own js/icons.js and
// runs a verbatim copy of sampleDots() from js/scene.js:71-110 (the function is private to
// the module, so it cannot be called directly). Prints the count per icon and the rings.
//
//   node tools/dots.mjs            counts
//   node tools/dots.mjs --export   also writes the front dots of each icon (x, y on the unit
//                                  sphere, seen head-on) to assets/plates/src/data/dots.json

import { createRequire } from "node:module";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const film = process.cwd();
const URL = "https://exp-xo-orbit-xo-gs1yjdo.dev.apps.hello-xo.nl/";
const puppeteer = (await import(pathToFileURL(createRequire(path.join(film, "package.json")).resolve("puppeteer-core")).href)).default;
const { chrome } = await import(path.join(film, "scripts/chrome.mjs"));
const browser = await puppeteer.launch({
  executablePath: chrome(),
  headless: true,
  userDataDir: fs.mkdtempSync(path.join(os.tmpdir(), "xolabs-dots-")),
  args: ["--hide-scrollbars", "--ignore-gpu-blocklist", "--enable-gpu-rasterization", "--use-angle=metal"],
});
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1600, height: 1000, deviceScaleFactor: 2 });
  await page.goto(URL, { waitUntil: "networkidle0", timeout: 90000 });
  const out = await page.evaluate(async () => {
    const { drawIcon } = await import("/js/icons.js");
    // verbatim from js/scene.js sampleDots(), returning counts instead of THREE.Vector3s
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
      let kept = 0, candidates = 0, rings = 0, front = 0, back = 0, maxRing = 0;
      const pts = [];
      for (let lat = -1.3; lat <= 1.3; lat += step) {
        rings++;
        const ring = Math.cos(lat);
        const count = Math.max(1, Math.floor((Math.PI * 2 * ring) / step));
        maxRing = Math.max(maxRing, count);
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
              kept++;
              if (c === 0) front++; else back++;
              if (c === 0) pts.push([+x.toFixed(5), +y.toFixed(5), rings - 1]);
              break;
            }
          }
        }
      }
      return { kept, front, back, candidates, rings, maxRing, pts };
    }
    const res = {};
    for (const id of ["code", "xo", "spark", "doc", "play"]) res[id] = sampleDots(id);
    res.ua = navigator.userAgent;
    return res;
  });
  const counts = Object.fromEntries(Object.entries(out).map(([k, v]) => [k, typeof v === "object" ? { ...v, pts: v.pts.length } : v]));
  console.log(JSON.stringify(counts, null, 2));
  if (process.argv.includes("--export")) {
    const f = path.join(film, "assets/plates/src/data/dots.json");
    fs.mkdirSync(path.dirname(f), { recursive: true });
    const data = { source: URL + "js/scene.js sampleDots(), run in " + out.ua.match(/HeadlessChrome\/[\d.]+/)[0], taken: new Date().toISOString(), icons: {} };
    for (const id of ["code", "xo", "spark", "doc", "play"]) data.icons[id] = { kept: out[id].kept, front: out[id].front, back: out[id].back, pts: out[id].pts };
    fs.writeFileSync(f, JSON.stringify(data));
    console.log("wrote " + f);
  }
} finally {
  await browser.close();
}
