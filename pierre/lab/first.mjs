// How long until the first code is on the screen, for a change of two files and for a change of
// 76,872? Opens each on diffshub.com in turn, signed out, with a new empty profile every time,
// and stops as soon as code is drawn, so the big change is not downloaded here.
//
//   node lab/first.mjs [runs]
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import puppeteer from "puppeteer-core";
import { chrome, chromeFlags } from "../scripts/chrome.mjs";
const runs = Number(process.argv[2] ?? 5);
const bin = chrome();
const pages = { "2 files (pierre #1188)": "pierrecomputer/pierre/pull/1188", "76,872 files (Linux v6.0 to v7.0)": "torvalds/linux/compare/v6.0...v7.0" };
const got = Object.fromEntries(Object.keys(pages).map((k) => [k, []]));
let version;
async function once(where) {
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), "first-"));
  const b = await puppeteer.launch({ executablePath: bin, headless: true, userDataDir: prof, args: chromeFlags(bin) });
  version = await b.version();
  try {
    const p = await b.newPage();
    await p.setViewport({ width: 1600, height: 1000 });
    await p.evaluateOnNewDocument(() => {
      const look = () => { if (document.querySelector("diffs-container")?.shadowRoot?.querySelector("[data-line]")) requestAnimationFrame(() => { window.__first = performance.now(); }); else requestAnimationFrame(look); };
      requestAnimationFrame(look);
    });
    await p.goto(`https://diffshub.com/${where}`, { waitUntil: "commit" }).catch(() => p.goto(`https://diffshub.com/${where}`, { waitUntil: "domcontentloaded" }));
    await p.waitForFunction(() => window.__first, { timeout: 60000, polling: 50 });
    return await p.evaluate(() => {
      const el = [...document.querySelectorAll("div")].find((x) => x.children.length === 0 && x.textContent.trim() === "Files");
      let total = 0; const walk = (r) => { for (const e of r.querySelectorAll("*")) { total++; if (e.shadowRoot) walk(e.shadowRoot); } }; walk(document);
      const patch = performance.getEntriesByType("resource").find((r) => r.name.includes("/api/diff"));
      return { s: window.__first / 1000, files: el?.parentElement.textContent.replace("Files", ""), elements: total, asked: patch ? patch.startTime / 1000 : null };
    });
  } finally { await b.close(); fs.rmSync(prof, { recursive: true, force: true }); }
}
for (let i = 0; i < runs; i++) for (const [k, where] of Object.entries(pages)) { try { got[k].push(await once(where)); } catch (e) { console.log(`${k}: run ${i + 1} failed, ${String(e.message).slice(0, 80)}`); } }
console.log(`${new Date().toISOString().slice(0, 10)}, diffshub.com, signed out, empty cache, 1600 x 1000, ${version}, load ${os.loadavg()[0].toFixed(0)}`);
for (const [k, a] of Object.entries(got)) {
  const s = a.map((x) => x.s).sort((x, y) => x - y);
  console.log(`${k.padEnd(36)} first code on screen: median ${s[s.length >> 1].toFixed(2)} s of ${s.length} runs (${s.map((x) => x.toFixed(2)).join(", ")}); files counted by then ${[...new Set(a.map((x) => x.files))].join(" or ")}; elements on the page ${[...new Set(a.map((x) => x.elements))].join(" or ")}`);
}
