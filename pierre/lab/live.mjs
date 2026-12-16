// Opens one public change on diffshub.com, signed out, in the headless Chrome already on this
// Mac, and writes down what the page has counted and what it has drawn while it loads. Then it
// scrolls: a wheel step, jumps to parts of the list, and a sweep past the slide-back point.
//
//   node lab/live.mjs <path on diffshub.com> <label> [--max 400] [--size 1600x1000] [--shots]
//
// Counts (files, drawn files, drawn rows, heights) repeat from run to run. Times do not: they
// belong to this Mac, this network and whatever else was running.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import puppeteer from "puppeteer-core";
import { chrome, chromeFlags } from "../scripts/chrome.mjs";

const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args.splice(i, 2)[1] : d; };
const flag = (n) => { const i = args.indexOf(`--${n}`); return i >= 0 && !!args.splice(i, 1); };
const max = Number(opt("max", "400")) * 1000;
const [w, h] = opt("size", "1600x1000").split("x").map(Number);
const scale = Number(opt("scale", "1"));
const shots = flag("shots");
const tour = flag("tour");
const [where, label] = args;
const url = `https://diffshub.com/${where}`;
const out = (s) => console.log(s);
const dir = path.resolve(".hyperframes/live");
fs.mkdirSync(dir, { recursive: true });

const bin = chrome();
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "live-")); // a new, empty profile: no sign-in
const browser = await puppeteer.launch({ executablePath: bin, headless: true, userDataDir: profile, protocolTimeout: 600000, args: [...chromeFlags(bin), "--enable-precise-memory-info"] });
const page = await browser.newPage();
await page.setViewport({ width: w, height: h, deviceScaleFactor: scale });
const cdp = await page.createCDPSession();
await cdp.send("Network.enable");
await cdp.send("Performance.enable");

const patch = { id: null, first: null, done: null, bytes: 0, wire: 0, status: null, url: null };
let t0 = 0;
const at = () => ((Date.now() - t0) / 1000).toFixed(2);
cdp.on("Network.responseReceived", (e) => {
  const u = e.response.url;
  if (/\/api\/diff\b|pierrecdn|\.diff(\?|$)|\.patch(\?|$)/.test(u)) {
    Object.assign(patch, { id: e.requestId, first: at(), status: e.response.status, url: u.slice(0, 160) });
    const H = Object.fromEntries(Object.entries(e.response.headers).map(([k, v]) => [k.toLowerCase(), v]));
    out(`[${at()} s] patch response ${e.response.status} from ${new URL(u).host}${new URL(u).pathname}`);
    out(`          content-type ${H["content-type"]}; encoding ${H["content-encoding"]}; length ${H["content-length"]}; last-modified ${H["last-modified"]}`);
  }
});
cdp.on("Network.dataReceived", (e) => { if (e.requestId === patch.id) { patch.bytes += e.dataLength; patch.wire += e.encodedDataLength; } });
cdp.on("Network.loadingFinished", (e) => { if (e.requestId === patch.id) { patch.done = at(); out(`[${at()} s] patch fully received: ${patch.bytes} bytes (${e.encodedDataLength} on the wire)`); } });
page.on("pageerror", (e) => out(`page exception: ${String(e.message).slice(0, 160)}`));

// What is on the page right now, shadow roots included.
const probe = () => page.evaluate(() => {
  const all = (root, sel, acc = []) => { for (const el of root.querySelectorAll("*")) { if (el.matches(sel)) acc.push(el); if (el.shadowRoot) all(el.shadowRoot, sel, acc); } return acc; };
  const n = (sel) => all(document, sel).length;
  let total = 0; const walk = (r) => { for (const el of r.querySelectorAll("*")) { total++; if (el.shadowRoot) walk(el.shadowRoot); } }; walk(document);
  const stat = {};
  for (const name of ["Files", "Additions", "Deletions", "Lines"]) {
    const el = [...document.querySelectorAll("div")].find((x) => x.children.length === 0 && x.textContent.trim() === name);
    const row = el?.parentElement;
    stat[name] = row ? row.textContent.replace(name, "").trim() : null;
  }
  // The page's own viewer object, found through React's handle on the scroll box. Only read.
  const box = document.querySelector(".cv-scrollbar");
  if (box && !window.__cv) {
    const key = Object.keys(box).find((k) => k.startsWith("__reactFiber$"));
    const isCV = (o) => o && typeof o === "object" && typeof o.getScrollHeight === "function";
    for (let f = key && box[key], i = 0; f && i < 60 && !window.__cv; f = f.return, i++)
      for (let s = f.memoizedState, j = 0; s && j < 80 && !window.__cv; s = s.next, j++)
        for (const v of [s.memoizedState?.current?.instance]) if (isCV(v)) window.__cv = v;
    if (!window.__cv && key) { // the viewer may hang below the box
      const st = [box[key]]; let n = 0;
      while (st.length && n++ < 4000 && !window.__cv) { const f = st.pop(); for (let s = f.memoizedState, j = 0; s && j < 80; s = s.next, j++) for (const v of [s.memoizedState?.current?.instance]) if (isCV(v)) window.__cv = v; if (f.child) st.push(f.child); if (f.sibling) st.push(f.sibling); }
    }
  }
  const I = window.__cv;
  const m = performance.memory;
  return {
    containers: n("diffs-container"), treeRows: n("[data-type='item'],[data-item-path]"), lines: n("[data-line]"), elements: total, stat,
    streaming: /streaming/i.test(document.body.innerText) && [...document.querySelectorAll("*")].some((x) => x.children.length === 0 && /^streaming$/i.test(x.textContent.trim())),
    heapMB: m ? Math.round(m.usedJSHeapSize / 1e6) : null,
    inst: I ? { scrollHeight: I.getScrollHeight?.(), items: I.items?.length, first: I.renderState?.firstIndex, last: I.renderState?.lastIndex, container: I.containerHeight, offset: I.scrollPageOffset, physical: I.root?.scrollTop, logical: I.getScrollTop?.() } : null,
    box: box ? { height: box.firstElementChild?.style.height, client: box.clientHeight, top: box.scrollTop } : null,
  };
});
const line = (p) => `files ${p.stat.Files} | +${p.stat.Additions} -${p.stat.Deletions} | Lines ${p.stat.Lines} | drawn: ${p.containers} files, ${p.lines} code lines, ${p.treeRows} list rows, ${p.elements} elements in all | heap ${p.heapMB} MB${p.inst ? ` | height ${p.inst.scrollHeight} px, box ${p.inst.container} px, rendered ${p.inst.first} to ${p.inst.last}` : ""}`;

out(`${label}: ${url}`);
out(`${new Date().toISOString().slice(0, 10)}, ${w} x ${h}, ${(await browser.version())}, signed out, empty profile`);
t0 = Date.now();
await page.goto(url, { waitUntil: "domcontentloaded", timeout: 120000 });
out(`[${at()} s] page loaded`);

let firstDiff = null, lastKey = "", stable = 0, nextLog = 0, shotN = 0;
const most = { containers: 0, lines: 0, treeRows: 0, elements: 0, heapMB: 0 };
const keep = (p) => { for (const k of Object.keys(most)) most[k] = Math.max(most[k], p[k] ?? 0); return p; };
while (Date.now() - t0 < max) {
  let p;
  try { p = keep(await probe()); } catch (e) { out(`[${at()} s] probe failed: ${String(e.message).slice(0, 120)}`); break; }
  if (!firstDiff && p.lines > 0) {
    firstDiff = at();
    out(`[${firstDiff} s] FIRST DIFF ON SCREEN | ${line(p)}`);
    if (shots) await page.screenshot({ path: path.join(dir, `${label}-first.png`) });
  } else if (Date.now() - t0 > nextLog) {
    out(`[${at()} s] ${line(p)}${p.streaming ? " | streaming" : ""}`);
    nextLog = Date.now() - t0 + (Date.now() - t0 < 10000 ? 1000 : 3000);
    if (shots && p.stat.Files) await page.screenshot({ path: path.join(dir, `${label}-load-${String(++shotN).padStart(2, "0")}-${p.stat.Files.replace(/\D/g, "")}.png`) });
  }
  const key = JSON.stringify(p.stat);
  if (firstDiff && patch.done && !p.streaming && key === lastKey) { if (++stable >= 6) break; } else stable = 0;
  lastKey = key;
  await new Promise((r) => setTimeout(r, firstDiff ? 250 : 40));
}
const end = keep(await probe());
out(`[${at()} s] FINISHED | ${line(end)}`);
if (shots) await page.screenshot({ path: path.join(dir, `${label}-done.png`) });
fs.writeFileSync(path.join(dir, `${label}-end.json`), JSON.stringify(end, null, 1));

out(`most ever drawn while it loaded: ${most.containers} files, ${most.lines} code lines, ${most.treeRows} list rows, ${most.elements} elements; heap at most ${most.heapMB} MB`);
if (end.inst) { // what the page counted for each file: name, top, height, rows in this style, hunks
  const rows = await page.evaluate(() => window.__cv.items.map((i) => { const d = i.item.fileDiff ?? {}; let rows = 0; for (const h of d.hunks ?? []) rows += h.splitLineCount; return [d.name ?? i.item.id, i.top, i.height, rows, d.hunks?.length ?? 0, d.unifiedLineCount ?? 0]; }));
  fs.writeFileSync(path.join(dir, `${label}-counted.json`), JSON.stringify(rows));
  out(`counted list saved: ${rows.length} files, rows to lay out ${rows.reduce((a, r) => a + r[3], 0)}, "Lines" ${rows.reduce((a, r) => a + r[5], 0)}`);
}
const read = async (what) => {
    await new Promise((r) => setTimeout(r, 1200));
    const p = keep(await probe());
    out(`${what}: logical ${p.inst.logical}, physical ${p.inst.physical}, offset ${p.inst.offset}, sum ${p.inst.physical + p.inst.offset} | items ${p.inst.first} to ${p.inst.last} of ${p.inst.items} | drawn ${p.containers} files, ${p.lines} code lines, ${p.treeRows} list rows, ${p.elements} elements`);
    return p;
};
if (end.inst) {
  const I = end.inst;
  await read("top");
  if (I.container < I.scrollHeight) { // one wheel step across the slide-back point
    await page.mouse.move(Math.round(w * 0.65), Math.round(h * 0.5));
    await page.evaluate(() => window.__cv.scrollTo({ type: "position", position: 10_999_800 }));
    await read("just before the slide back");
    await page.mouse.wheel({ deltaY: 400 });
    await read("one wheel step of 400 later");
  }
  for (const f of [0.1, 0.25, 0.5, 0.75, 0.99, 1]) {
    await page.evaluate((y) => window.__cv.scrollTo({ type: "position", position: y }), Math.round(I.scrollHeight * f)).catch((e) => out(`scrollTo failed ${e.message.slice(0, 80)}`));
    await read(`${Math.round(f * 100)}%`);
    if (shots) await page.screenshot({ path: path.join(dir, `${label}-${Math.round(f * 100)}.png`) });
  }
}
if (tour && end.inst) {
  const pause = (ms) => new Promise((r) => setTimeout(r, ms));
  const shot = async (name) => { await pause(400); await page.screenshot({ path: path.join(dir, `${label}-${name}.png`) }); };
  const go = (y) => page.evaluate((v) => window.__cv.scrollTo({ type: "position", position: v }), Math.round(y));

  out("");
  out("the whole change, end to end: what is drawn at 3,000 places spread over it");
  const sweep = await page.evaluate(async (N) => {
    const H = window.__cv.getScrollHeight(); const frame = () => new Promise((r) => requestAnimationFrame(() => r()));
    const top = { files: 0, lines: 0, elements: 0 }; const where = {}; let sumE = 0, blank = 0;
    for (let k = 0; k <= N; k++) {
      window.__cv.scrollTo({ type: "position", position: Math.round((H * k) / N) });
      await frame(); await frame(); await frame();
      let lines = 0, elements = 0; const cs = document.querySelectorAll("diffs-container");
      for (const c of cs) { lines += c.shadowRoot?.querySelectorAll("[data-line]").length ?? 0; elements += 1 + (c.shadowRoot?.querySelectorAll("*").length ?? 0); }
      if (!cs.length) blank++;
      sumE += elements;
      for (const [k2, v] of [["files", cs.length], ["lines", lines], ["elements", elements]]) if (v > top[k2]) { top[k2] = v; where[k2] = Math.round((H * k) / N); }
    }
    return { top, where, mean: Math.round(sumE / (N + 1)), blank };
  }, 3000);
  out(`most files drawn at once ${sweep.top.files}, most code lines ${sweep.top.lines}, most elements in the code view ${sweep.top.elements} (mean ${sweep.mean}); places with nothing drawn: ${sweep.blank}; where: ${JSON.stringify(sweep.where)}`);
  for (const [name, y] of [["most crowded screen", 1_414_740], ["most crowded window", 70_908_663], ["middle of the longest file", 112_718_116 + 1_458_726]]) { await go(y); const p = await read(name); if (name.startsWith("middle")) await shot("longest"); if (name === "most crowded screen") await shot("crowded"); void p; }

  out("");
  out("the slide back");
  await page.mouse.move(Math.round(w * 0.65), Math.round(h * 0.5));
  await go(10_999_800); await read("before"); await shot("slide-before");
  await page.mouse.wheel({ deltaY: 400 }); await read("after one wheel step of 400"); await shot("slide-after");

  out("");
  out("the list of files");
  const tree = () => page.evaluate(() => { const r = document.querySelector("file-tree-container").shadowRoot; const s = r.querySelector("[data-file-tree-virtualized-scroll]"), l = r.querySelector("[data-file-tree-virtualized-list]"); return { height: l.offsetHeight, rows: l.offsetHeight / 24, scroll: s.scrollHeight, client: s.clientHeight, drawn: r.querySelectorAll("[data-item-path]").length, top: s.scrollTop }; });
  out(`folders open: ${JSON.stringify(await tree())}`);
  await page.evaluate((row) => { document.querySelector("file-tree-container").shadowRoot.querySelector("[data-file-tree-virtualized-scroll]").scrollTop = (row - 6) * 24; }, 26118);
  await pause(1500); await shot("list-open");
  const spot = await page.evaluate(() => { const r = document.querySelector("file-tree-container").shadowRoot; const e = [...r.querySelectorAll("[data-item-path]")].find((x) => /^drivers\/?$/.test(x.getAttribute("data-item-path"))); if (!e) return { seen: [...r.querySelectorAll("[data-item-path]")].map((x) => x.getAttribute("data-item-path")).slice(0, 12) }; const b = e.getBoundingClientRect(); return { x: b.x + 60, y: b.y + b.height / 2, path: e.getAttribute("data-item-path") }; });
  out(`row found where the count says it is: ${JSON.stringify(spot)}`);
  if (spot.x) { const t1 = Date.now(); await page.mouse.click(spot.x, spot.y); await pause(1500); out(`after closing drivers: ${JSON.stringify(await tree())}`); await shot("list-closed"); void t1; await page.mouse.click(spot.x, spot.y); await pause(1500); out(`after opening it again: ${JSON.stringify(await tree())}`); }
  // pick a file from the list: the one that sits halfway down the change
  await page.evaluate((row) => { document.querySelector("file-tree-container").shadowRoot.querySelector("[data-file-tree-virtualized-scroll]").scrollTop = (row - 8) * 24; }, 46700);
  await pause(1200);
  for (let tries = 0; tries < 14; tries++) {
    const f = await page.evaluate(() => { const r = document.querySelector("file-tree-container").shadowRoot; const e = [...r.querySelectorAll("[data-item-path]")].find((x) => x.getAttribute("data-item-path") === "drivers/net/ethernet/intel/ice/ice_common.c"); if (!e) { const s = r.querySelector("[data-file-tree-virtualized-scroll]"); const ps = [...r.querySelectorAll("[data-item-path]")].map((x) => x.getAttribute("data-item-path")); s.scrollTop += 24 * 30; return { seen: ps[ps.length >> 1] }; } const b = e.getBoundingClientRect(); return { x: b.x + 80, y: b.y + b.height / 2 }; });
    if (f.x) { await page.mouse.click(f.x, f.y); await read("picked ice_common.c from the list"); await shot("picked"); break; }
    await pause(500);
  }

  out("");
  out("finding a word that is in the change but not on the screen");
  await go(0); await read("back at the top");
  const native = await page.evaluate(() => { const t = (s) => { getSelection().removeAllRanges(); return window.find(s, true, false, true); }; return { onScreen: t("__for_each_thread"), offScreen: t("ice_aq_set_phy_rec_clk_out") }; });
  out(`the browser's own find, on the screen: ${native.onScreen}; lower down: ${native.offScreen}`);
  await page.mouse.click(Math.round(w * 0.6), Math.round(h * 0.45));
  await page.keyboard.down("Meta"); await page.keyboard.press("KeyF"); await page.keyboard.up("Meta"); await pause(800);
  await page.keyboard.type("ice_aq_set_phy_rec_clk_out", { delay: 12 });
  const f0 = Date.now(); let status = "";
  for (let k = 0; k < 120; k++) { await pause(500); status = await page.evaluate(() => { let t = ""; const walk = (r) => { for (const e of r.querySelectorAll("*")) { if (e.shadowRoot) walk(e.shadowRoot); if (!e.children.length && /^\d+\/\d+$|^Searching|\d+ results?$/.test(e.textContent.trim())) t = e.textContent.trim(); } }; walk(document); return t; }); if (/^\d+\/\d+$/.test(status) && status !== "0/0") break; }
  out(`the page's own find: "${status}" after ${((Date.now() - f0) / 1000).toFixed(1)} s`);
  await read("where the page's find went"); await shot("find");
}

out(`most ever drawn, scrolling included: ${most.containers} files, ${most.lines} code lines, ${most.treeRows} list rows, ${most.elements} elements; heap at most ${most.heapMB} MB`);
await browser.close();
fs.rmSync(profile, { recursive: true, force: true });
