// Cross-checks tools/dots.mjs against what the live page really draws: wraps WebGL's instanced
// draw calls before the site's scripts run and records their instance counts (one
// InstancedMesh of dots per globe, js/scene.js:134-137). GPU on. Reads only.
//
//   node tools/draws.mjs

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
  userDataDir: fs.mkdtempSync(path.join(os.tmpdir(), "qorbit-draws-")),
  args: ["--hide-scrollbars", "--ignore-gpu-blocklist", "--enable-gpu-rasterization", "--use-angle=metal"],
});
try {
  const page = await browser.newPage();
  await page.evaluateOnNewDocument(() => {
    window.__inst = {};
    const C = window.WebGL2RenderingContext;
    const de = C.prototype.drawElementsInstanced;
    C.prototype.drawElementsInstanced = function (mode, count, type, offset, n) {
      const k = `elements ${count} x ${n}`;
      window.__inst[k] = (window.__inst[k] || 0) + 1;
      return de.apply(this, arguments);
    };
    const da = C.prototype.drawArraysInstanced;
    C.prototype.drawArraysInstanced = function (mode, first, count, n) {
      const k = `arrays ${count} x ${n}`;
      window.__inst[k] = (window.__inst[k] || 0) + 1;
      return da.apply(this, arguments);
    };
  });
  await page.setViewport({ width: 1600, height: 1000, deviceScaleFactor: 1 });
  await page.goto(URL, { waitUntil: "domcontentloaded", timeout: 90000 });
  await new Promise((r) => setTimeout(r, 6000));
  const out = await page.evaluate(() => ({
    instanced: window.__inst,
    labels: [...document.querySelectorAll(".globe-label")].map((l) => l.textContent),
    three: [...document.querySelectorAll('script[type="importmap"]')].map((s) => s.textContent.trim()),
  }));
  console.log(JSON.stringify(out, null, 2));
} finally {
  await browser.close();
}
