// Cross-checks tools/dots.mjs against the live page itself: wraps WebGL's instanced draw
// calls before the site's scripts run and records the instance counts the scene really
// draws (one InstancedMesh of dots per globe, js/scene.js:137).
//
//   node tools/draws.mjs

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
  userDataDir: fs.mkdtempSync(path.join(os.tmpdir(), "xolabs-draws-")),
  args: ["--hide-scrollbars", "--ignore-gpu-blocklist", "--enable-gpu-rasterization", "--use-angle=metal"],
});
try {
  const page = await browser.newPage();
  await page.evaluateOnNewDocument(() => {
    window.__inst = {};
    window.__frames = 0;
    for (const C of [window.WebGL2RenderingContext]) {
      if (!C) continue;
      const de = C.prototype.drawElementsInstanced;
      C.prototype.drawElementsInstanced = function (mode, count, type, offset, n) {
        window.__inst["elements:" + count + "x" + n] = (window.__inst["elements:" + count + "x" + n] || 0) + 1;
        return de.apply(this, arguments);
      };
      const da = C.prototype.drawArraysInstanced;
      C.prototype.drawArraysInstanced = function (mode, first, count, n) {
        window.__inst["arrays:" + count + "x" + n] = (window.__inst["arrays:" + count + "x" + n] || 0) + 1;
        return da.apply(this, arguments);
      };
      const gc = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (kind, ...rest) {
        if (kind === "webgl2" || kind === "webgl") window.__ctxKind = kind;
        return gc.call(this, kind, ...rest);
      };
    }
  });
  await page.setViewport({ width: 1600, height: 1000, deviceScaleFactor: 2 });
  await page.goto(URL, { waitUntil: "networkidle0", timeout: 90000 });
  await new Promise((r) => setTimeout(r, 3000));
  const out = await page.evaluate(() => ({ ctx: window.__ctxKind, inst: window.__inst, labels: [...document.querySelectorAll(".globe-label")].map((l) => l.textContent) }));
  console.log(JSON.stringify(out, null, 2));
} finally {
  await browser.close();
}
