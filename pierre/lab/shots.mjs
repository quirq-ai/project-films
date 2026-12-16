// The real screens the film shows, taken again for it (same Chrome, window and empty profile as
// the other programs here):
//   node lab/shots.mjs race [runs]   both pages from the moment they are opened until the first
//                                    code is drawn, every frame the browser paints, with its time
//   node lab/shots.mjs tall          the code around the halfway point, in a taller window, so
//                                    the film can scroll over real lines
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import puppeteer from "puppeteer-core";
import { chrome, chromeFlags } from "../scripts/chrome.mjs";

const [what, n] = process.argv.slice(2);
const bin = chrome();
const dir = path.resolve(".hyperframes/shots");
fs.mkdirSync(dir, { recursive: true });
const open = async (w, h) => {
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), "shots-"));
  const b = await puppeteer.launch({ executablePath: bin, headless: true, userDataDir: prof, protocolTimeout: 600000, args: chromeFlags(bin) });
  const p = await b.newPage();
  await p.setViewport({ width: w, height: h, deviceScaleFactor: 2 });
  return { p, end: async () => { await b.close(); fs.rmSync(prof, { recursive: true, force: true }); } };
};

if (what === "race") {
  const pages = { small: "pierrecomputer/pierre/pull/1188", linux: "torvalds/linux/compare/v6.0...v7.0" };
  for (let i = 1; i <= Number(n ?? 1); i++) for (const [k, where] of Object.entries(pages)) {
    const { p, end } = await open(1600, 1000);
    try {
      const cdp = await p.createCDPSession();
      const frames = [];
      cdp.on("Page.screencastFrame", (e) => { frames.push({ t: e.metadata.timestamp, data: e.data }); cdp.send("Page.screencastFrameAck", { sessionId: e.sessionId }).catch(() => {}); });
      await p.evaluateOnNewDocument(() => {
        const look = () => { if (document.querySelector("diffs-container")?.shadowRoot?.querySelector("[data-line]")) requestAnimationFrame(() => { window.__first = performance.now(); }); else requestAnimationFrame(look); };
        requestAnimationFrame(look);
      });
      await cdp.send("Page.startScreencast", { format: "png", maxWidth: 3200, maxHeight: 2000, everyNthFrame: 1 });
      await p.goto(`https://diffshub.com/${where}`, { waitUntil: "commit" }).catch(() => p.goto(`https://diffshub.com/${where}`, { waitUntil: "domcontentloaded" }));
      await p.waitForFunction(() => window.__first, { timeout: 60000, polling: 50 });
      await new Promise((r) => setTimeout(r, 400));
      const { first, origin } = await p.evaluate(() => ({ first: window.__first, origin: performance.timeOrigin }));
      await cdp.send("Page.stopScreencast");
      const run = path.join(dir, `${k}-${i}`);
      fs.rmSync(run, { recursive: true, force: true }); fs.mkdirSync(run);
      const at = frames.map((f) => Math.round(f.t * 1000 - origin));
      frames.forEach((f, j) => fs.writeFileSync(path.join(run, `${String(j).padStart(3, "0")}-${at[j]}.png`), Buffer.from(f.data, "base64")));
      console.log(`${k} run ${i}: first code ${(first / 1000).toFixed(2)} s; ${frames.length} frames at ${at.join(", ")} ms`);
    } finally { await end(); }
  }
}

if (what === "tall") {
  const { p, end } = await open(1600, 2600);
  try {
    await p.goto("https://diffshub.com/torvalds/linux/compare/v6.0...v7.0", { waitUntil: "domcontentloaded", timeout: 120000 });
    const t0 = Date.now();
    for (;;) {
      const s = await p.evaluate(() => {
        const box = document.querySelector(".cv-scrollbar");
        if (box && !window.__cv) {
          const key = Object.keys(box).find((k) => k.startsWith("__reactFiber$"));
          const isCV = (o) => o && typeof o === "object" && typeof o.getScrollHeight === "function";
          for (let f = key && box[key], i = 0; f && i < 60 && !window.__cv; f = f.return, i++)
            for (let s = f.memoizedState, j = 0; s && j < 80 && !window.__cv; s = s.next, j++)
              for (const v of [s.memoizedState?.current?.instance]) if (isCV(v)) window.__cv = v;
        }
        return { items: window.__cv?.items?.length ?? 0, streaming: [...document.querySelectorAll("*")].some((x) => x.children.length === 0 && /^streaming$/i.test(x.textContent.trim())) };
      });
      if (s.items >= 76872 && !s.streaming) break;
      if (Date.now() - t0 > 240000) throw new Error(`only ${s.items} files after four minutes`);
      await new Promise((r) => setTimeout(r, 500));
    }
    console.log(`whole change counted after ${((Date.now() - t0) / 1000).toFixed(0)} s`);
    for (const [name, y] of [["tall-mid", 195_658_355 - 800]]) {
      await p.evaluate((v) => window.__cv.scrollTo({ type: "position", position: v }), y);
      await new Promise((r) => setTimeout(r, 2500));
      console.log(name, JSON.stringify(await p.evaluate(() => ({ top: window.__cv.getScrollTop(), lines: [...document.querySelectorAll("diffs-container")].reduce((a, c) => a + (c.shadowRoot?.querySelectorAll("[data-line]").length ?? 0), 0) }))));
      await p.screenshot({ path: path.join(dir, `${name}.png`) });
    }
  } finally { await end(); }
}
