// The film's evidence: one click on a page of 1,000 cards, followed from the script to the dots.
// Runs the Google Chrome that is already on this Mac, without a window, with a scratch home
// folder and no network. Writes out.txt, out.json and the pictures beside this file.
//
//   node lab/run.mjs            everything (about two minutes)
//   node lab/run.mjs click list one or more parts by name
import puppeteer from "puppeteer-core";
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const scratch = path.resolve(here, "../.hyperframes/lab-homes");
fs.mkdirSync(scratch, { recursive: true });
const only = process.argv.slice(2);
const on = (name) => !only.length || only.includes(name);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const median = (a) => [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)];
const range = (a, d = 2) => `${Math.min(...a).toFixed(d)} to ${Math.max(...a).toFixed(d)}`;
const n = (x) => x.toLocaleString("en-US");
const lines = [];
const say = (s = "") => { lines.push(s); console.log(s); };
const kept = {};

// ---------------------------------------------------------------- the page
const QUESTION = "How does a page become a picture?";
const ANSWER = "Step by step, always in the same order, and each step uses only finished work from the steps before it.";
const CARDS = 1000;
const css = (gap = 20) => `
  body         { font: 20px/1.5 Georgia; width: 640px; margin: 40px auto; }
  .card        { border: 1px solid #bbb; padding: 16px 24px; margin-bottom: 16px; }
  .card p      { display: none; margin: ${gap}px 0; }
  .card.open p { display: block; }
  .card.warm   { background: #ffe9c7; }
`;
const page = ({ open = false, script = true, gap } = {}) => `<!doctype html>
<meta charset="utf-8">
<title>Questions</title>
<style>${css(gap)}</style>
<div class="card${open ? " open" : ""}" id="first"><b>${QUESTION}</b><p>${ANSWER}</p></div>
${Array.from({ length: CARDS - 1 }, (_, i) => `<div class="card"><b>Question ${i + 2}</b><p>Answer ${i + 2}</p></div>`).join("\n")}
${script ? `<script>
  first.onclick = () => { first.className = "card open"; };
</script>
` : ""}`;
fs.writeFileSync(path.join(here, "page.html"), page());
fs.writeFileSync(path.join(here, "expected.html"), page({ open: true, script: false }));
const url = (f) => "file://" + path.join(here, f);

// ---------------------------------------------------------------- Chrome
const home = fs.mkdtempSync(path.join(scratch, "home-"));
const browser = await puppeteer.launch({
  executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
  userDataDir: path.join(home, "profile"),
  env: { PATH: "/usr/bin:/bin", HOME: home, CFFIXED_USER_HOME: home, TMPDIR: os.tmpdir(), LANG: "en_US.UTF-8" },
  protocolTimeout: 600000,
  args: ["--no-first-run", "--disable-background-networking", "--disable-component-update", "--disable-sync",
    "--lang=en-US", "--hide-scrollbars", "--use-angle=metal", "--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1"],
});

// A step is one of these trace events. UpdateLayoutTree is Chrome's name for the style step.
const NAMES = { UpdateLayoutTree: "style", Layout: "layout", PrePaint: "pre-paint", Paint: "paint", Layerize: "layerize", Commit: "commit", RasterTask: "raster" };
const RANK = { style: 1, layout: 2, "pre-paint": 3, paint: 4, layerize: 5, commit: 6, raster: 7, draw: 8 };
const LIGHT = ["devtools.timeline", "disabled-by-default-devtools.timeline"];
const FULL = [...LIGHT, "viz", "cc"];
async function traced(p, cats, fn) {
  await p.tracing.start({ categories: cats });
  await sleep(250);
  await fn();
  return JSON.parse(Buffer.from(await p.tracing.stop()).toString()).traceEvents.sort((a, b) => a.ts - b.ts);
}
const whole = (e) => e.ph === "X" || e.ph === "I" || e.ph === "i" || e.ph === "B";
/** The steps that did something. A pre-paint under 15 millionths of a second found nothing to do. */
const steps = (ev, from = 0, to = Infinity) => ev
  .filter((e) => e.ts >= from && e.ts < to && NAMES[e.name] && whole(e))
  .filter((e) => !(e.name === "UpdateLayoutTree" && !e.args.elementCount) && !(e.name === "PrePaint" && e.dur < 15))
  .map((e) => ({ step: NAMES[e.name], ts: e.ts, dur: e.dur ?? 0, args: e.args }));
const mark = (ev, text) => ev.find((e) => e.name === "TimeStamp" && e.args?.data?.message === text)?.ts;
/** The page's main thread: the one our own time stamps came from. */
const clickTid = (ev) => ev.find((e) => e.name === "TimeStamp" && e.args?.data?.message === "go");
const clickOf = (ev) => ev.find((e) => e.name === "EventDispatch" && e.args.data.type === "click");

const fresh = async (file = "page.html") => {
  const p = await browser.newPage();
  await p.setViewport({ width: 800, height: 600, deviceScaleFactor: 2 });
  await p.goto(url(file));
  await sleep(500);
  return p;
};
const shot = (p, name) => p.screenshot({ path: path.join(here, name) });
/** Compare two pictures dot by dot, in a page of this same browser. */
async function compare(a, b) {
  const p = await browser.newPage();
  const uri = (f) => "data:image/png;base64," + fs.readFileSync(path.join(here, f)).toString("base64");
  const r = await p.evaluate(async (x, y) => {
    const read = async (u) => {
      const img = await createImageBitmap(await (await fetch(u)).blob());
      const c = new OffscreenCanvas(img.width, img.height).getContext("2d");
      c.drawImage(img, 0, 0);
      return c.getImageData(0, 0, img.width, img.height);
    };
    const [A, B] = [await read(x), await read(y)];
    let dots = 0, top = 1e9, bottom = -1;
    for (let i = 0; i < A.data.length; i += 4) {
      if (A.data[i] === B.data[i] && A.data[i + 1] === B.data[i + 1] && A.data[i + 2] === B.data[i + 2]) continue;
      dots++;
      const row = Math.floor(i / 4 / A.width);
      top = Math.min(top, row); bottom = Math.max(bottom, row);
    }
    return { dots, all: A.width * A.height, width: A.width, height: A.height, top, bottom };
  }, uri(a), uri(b));
  await p.close();
  return r;
}

try {
  say(`${await browser.version()} (no window), macOS ${execFileSync("sw_vers", ["-productVersion"]).toString().trim()}, ${os.cpus()[0].model}. Run on 16 Dec 2026.`);
  say(`page.html: ${n(CARDS)} cards. View 800 by 600, two dots to a pixel.`);

  if (on("first")) {
    say("\n== 1. The first time: the whole page");
    const p = await browser.newPage();
    await p.setViewport({ width: 800, height: 600, deviceScaleFactor: 2 });
    const ev = await traced(p, LIGHT, async () => { await p.goto(url("page.html")); await sleep(600); });
    const all = steps(ev).filter((s) => s.step === "style" || s.step === "layout");
    const style = all.filter((s) => s.step === "style").reduce((a, s) => a + s.args.elementCount, 0);
    const big = all.filter((s) => s.step === "layout").sort((a, b) => b.args.beginData.dirtyObjects - a.args.beginData.dirtyObjects)[0];
    const els = await p.evaluate(() => document.querySelectorAll("*").length);
    say(`elements on the page ${n(els)}, given a style ${n(style)}`);
    say(`layout: ${n(big.args.beginData.dirtyObjects)} of ${n(big.args.beginData.totalObjects)} boxes to work out, ${(big.dur / 1000).toFixed(2)} ms`);
    kept.first = { elements: els, styled: style, boxes: big.args.beginData.dirtyObjects, of: big.args.beginData.totalObjects, ms: big.dur / 1000 };
    await p.close();
  }

  if (on("click")) {
    say("\n== 2. One click, followed. 31 runs; the run in the middle, in thousandths of a second after the click");
    const runs = [];
    for (let k = 0; k < 31; k++) {
      const p = await fresh();
      const ev = await traced(p, FULL, async () => { await p.mouse.click(400, 60); await sleep(350); });
      const t0 = clickOf(ev).ts;
      const got = steps(ev, t0);
      const commit = got.find((s) => s.step === "commit");
      const draw = ev.find((e) => e.name === "Display::DrawAndSwap" && e.ts > commit.ts);
      const raster = got.filter((s) => s.step === "raster" && s.ts < draw.ts);
      const one = (name) => got.find((s) => s.step === name);
      const at = (s) => (s.ts - t0) / 1000;
      runs.push({
        total: (draw.ts + draw.dur - t0) / 1000,
        order: got.filter((s) => s.ts < draw.ts).map((s) => s.step).filter((s, i, a) => s !== a[i - 1]).join(", "),
        rows: [["style", at(one("style")), `${one("style").args.elementCount} element given a new look`],
          ["layout", at(one("layout")), `${one("layout").args.beginData.dirtyObjects} of ${n(one("layout").args.beginData.totalObjects)} boxes marked to work out`],
          ["pre-paint", at(one("pre-paint")), ""], ["paint", at(one("paint")), "writes the list"], ["layerize", at(one("layerize")), ""],
          ["commit", at(commit), "hands the list over"], ["raster", at(raster[0]), `${raster.length} tiles turned into dots`],
          ["draw", (draw.ts - t0) / 1000, ""], ["picture ready", (draw.ts + draw.dur - t0) / 1000, ""]],
      });
      await p.close();
    }
    const mid = runs.find((r) => r.total === median(runs.map((x) => x.total)));
    for (const [name, t, what] of mid.rows) say(`${t.toFixed(3).padStart(7)}  ${name.padEnd(14)}${what}`);
    say(`click to picture, all 31 runs: ${range(runs.map((r) => r.total))} ms, middle ${mid.total.toFixed(2)} ms`);
    const orders = [...new Set(runs.map((r) => r.order))];
    say(`the order in all 31 runs: ${orders.join("  /  ")}`);
    kept.click = { mid: mid.rows, total: mid.total, all: runs.map((r) => +r.total.toFixed(3)), orders };
  }

  if (on("places")) {
    say("\n== 3. Where things are, before and after");
    const p = await fresh();
    const read = () => p.evaluate(() => [...document.querySelectorAll(".card")].map((c) => { const r = c.getBoundingClientRect(); return [r.top + scrollY, r.height]; }));
    await p.mouse.move(780, 590);
    const look = () => p.evaluate(() => { const c = getComputedStyle(document.querySelector("#first p")); return { display: c.display, font: c.fontFamily, size: c.fontSize, line: c.lineHeight, margin: c.marginTop }; });
    const before = await read(), was = await look();
    await shot(p, "before.png");
    await p.mouse.click(400, 60);
    await p.mouse.move(780, 590);
    await sleep(300);
    const after = await read();
    await shot(p, "after.png");
    const now = await look();
    const box = await p.evaluate(() => { const r = document.querySelector("#first p").getBoundingClientRect(); return [r.left, r.top, r.width, r.height]; });
    say(`the answer's style: display ${was.display}, then ${now.display}; ${now.font}, ${now.size} letters, ${now.line} lines, ${now.margin} above and below`);
    say(`the answer's box: ${box[2]} wide, ${box[3]} tall, at ${box[0]} across and ${box[1]} down`);
    const moved = after.map((a, i) => a[0] - before[i][0]);
    say(`first card: ${before[0][1]} pixels tall, then ${after[0][1]}`);
    say(`cards below it: ${n(moved.slice(1).filter((m) => m === after[0][1] - before[0][1]).length)} moved down by ${after[0][1] - before[0][1]} pixels, ${moved.slice(1).filter((m) => m === 0).length} stayed`);
    const d = await compare("before.png", "after.png");
    say(`dots that changed in view: ${n(d.dots)} of ${n(d.all)} (rows ${n(d.top)} to ${n(d.bottom)} of ${n(d.height)})`);
    const heights = await p.evaluate(() => { const seen = {}; for (let i = 0; i < 1000; i++) { first.classList.toggle("open"); seen[first.offsetHeight] = (seen[first.offsetHeight] ?? 0) + 1; } return seen; });
    say(`the card opened and closed 1,000 times, its height each time: ${Object.entries(heights).map(([h, k]) => `${h} pixels, ${k} times`).join("; ")}`);
    kept.places = { look: now, box, heights, before: before.slice(0, 6), after: after.slice(0, 6), moved: moved.slice(1).filter((m) => m === 100).length, diff: d };
    await p.close();
  }

  if (on("list")) {
    say("\n== 4. What paint writes: the list, read back from Chrome");
    const p = await fresh();
    const c = await p.createCDPSession();
    let layers = [];
    c.on("LayerTree.layerTreeDidChange", (e) => { if (e.layers) layers = e.layers; });
    await c.send("DOM.enable");
    await c.send("LayerTree.enable");
    const read = async () => {
      await sleep(500);
      const l = layers.filter((x) => x.drawsContent && x.height > 600)[0];
      const { snapshotId } = await c.send("LayerTree.makeSnapshot", { layerId: l.layerId });
      return (await c.send("LayerTree.snapshotCommandLog", { snapshotId })).commandLog;
    };
    const short = (x) => {
      const { rect, x: X, y: Y, paint } = x.params;
      if (x.method === "drawRect") return `drawRect     ${rect.left}, ${rect.top} to ${rect.right}, ${rect.bottom}  ${paint.styleName.toLowerCase()} ${paint.color}`;
      if (x.method === "drawTextBlob") return `drawTextBlob ${X}, ${Y}  ${paint.color}`;
      return x.method;
    };
    await p.mouse.move(780, 590);
    await p.evaluate(() => { document.body.style.color = "#111"; });
    const before = await read();
    await p.mouse.click(400, 60);
    const after = await read();
    const count = (a) => Object.entries(a.reduce((o, x) => ((o[x.method] = (o[x.method] ?? 0) + 1), o), {})).map(([k, v]) => `${k} ${v}`).join(", ");
    // The page first, then every border, then every line of words: back to front. Print the page,
    // our card's border and the first lines of words, each with its place in the list.
    const ours = (a, words) => {
      const t = a.map((x, i) => [i, x]).filter(([, x]) => x.method === "drawTextBlob").slice(0, words);
      return [[1, a[1]], [2, a[2]], ...t].map(([i, x]) => `   line ${String(i + 1).padStart(3)}  ${short(x)}`);
    };
    say(`before: ${before.length} lines (${count(before)}). The page, our card's border, its words:`);
    ours(before, 1).forEach((l) => say(l));
    say(`after:  ${after.length} lines (${count(after)}). The same, with two lines of words more:`);
    ours(after, 3).forEach((l) => say(l));
    const texts = after.filter((x) => x.method === "drawTextBlob");
    say(`the list stops at ${n(Math.max(...texts.map((x) => x.params.y)))} pixels down, ${texts.length - 2} cards of ${n(CARDS)}: the view and a stretch beyond it`);
    kept.list = { before: before.slice(0, 12), after: after.slice(0, 14), beforeLines: before.length, afterLines: after.length, cards: texts.length - 2 };
    await p.close();
  }

  if (on("kinds")) {
    say("\n== 5. Which steps run for three kinds of change");
    const kinds = {
      "open the answer": () => { first.className = "card open"; },
      "change a colour": () => { first.className = "card warm"; },
      "scroll 100 pixels": () => { scrollTo(0, 100); },
    };
    kept.kinds = {};
    for (const [name, fn] of Object.entries(kinds)) {
      const p = await fresh();
      const ev = await traced(p, LIGHT, async () => {
        await p.evaluate((f) => { console.timeStamp("go"); (0, eval)(`(${f})()`); }, fn.toString());
        await sleep(400);
      });
      const ran = new Set(steps(ev, mark(ev, "go")).map((s) => s.step));
      say(`${name.padEnd(18)} ${["style", "layout", "paint"].map((s) => `${s} ${ran.has(s) ? "ran" : "skipped"}`.padEnd(16)).join(" ")}`);
      kept.kinds[name] = ["style", "layout", "paint"].map((s) => ran.has(s));
      await p.close();
    }
  }

  if (on("thousand")) {
    say("\n== 6. A question in the middle: one answer, then all 1,000, each in one click");
    const ways = {
      "open the first, ask how tall it is": (cards) => { cards[0].className = "card open"; window.sum += cards[0].offsetHeight; },
      "open all 1,000": (cards) => { for (const c of cards) c.className = "card open"; },
      "open one, ask how tall it is, 1,000 times": (cards) => { for (const c of cards) { c.className = "card open"; window.sum += c.offsetHeight; } },
      "open all 1,000, then ask all 1,000": (cards) => { for (const c of cards) c.className = "card open"; for (const c of cards) window.sum += c.offsetHeight; },
    };
    kept.thousand = {};
    for (const [name, fn] of Object.entries(ways)) {
      const total = [], lay = [], sty = [], pai = [], sums = [];
      for (let k = 0; k < 9; k++) {
        const p = await fresh();
        await p.evaluate((f) => {
          window.sum = 0;
          const run = (0, eval)(`(${f})`), cards = [...document.querySelectorAll(".card")];
          first.onclick = () => run(cards);
        }, fn.toString());
        const ev = await traced(p, FULL, async () => { await p.mouse.click(400, 60); await sleep(900); });
        const t0 = clickOf(ev).ts, got = steps(ev, t0);
        lay.push(got.filter((s) => s.step === "layout").length);
        sty.push(got.filter((s) => s.step === "style").length);
        pai.push(got.filter((s, i) => s.step === "paint" && got[i - 1]?.step !== "paint").length);
        const commit = got.find((s) => s.step === "commit" && got.some((x) => x.step === "paint" && x.ts < s.ts));
        const draw = ev.find((e) => e.name === "Display::DrawAndSwap" && e.ts > commit.ts);
        total.push((draw.ts + draw.dur - t0) / 1000);
        sums.push(await p.evaluate(() => window.sum));
        await p.close();
      }
      const missed = Math.floor(median(total) / (1000 / 60));
      say(`${name.padEnd(43)} style ran ${[...new Set(sty)].join(" or ")}, layout ran ${[...new Set(lay)].join(" or ")}, paint ran ${[...new Set(pai)].join(" or ")}. Click to picture ${median(total).toFixed(1)} ms (${range(total, 1)})${missed ? `: ${missed} pictures missed at 60 a second` : ""}`);
      kept.thousand[name] = { style: sty, layout: lay, paint: pai, total: total.map((t) => +t.toFixed(2)), missed, sum: sums[0] };
    }
    // Without tracing, so that the recording itself costs nothing.
    const bare = { asked: [], batched: [] };
    for (let k = 0; k < 9; k++) for (const kind of ["asked", "batched"]) {
      const p = await fresh();
      bare[kind].push(await p.evaluate((asked) => {
        const cards = [...document.querySelectorAll(".card")];
        const t = performance.now(); let sum = 0;
        for (const c of cards) { c.className = "card open"; if (asked) sum += c.offsetHeight; }
        if (!asked) for (const c of cards) sum += c.offsetHeight;
        return performance.now() - t;
      }, kind === "asked"));
      await p.close();
    }
    say(`the script alone, not recorded: asking one by one ${median(bare.asked).toFixed(0)} ms (${range(bare.asked, 0)}), opening all and then asking ${median(bare.batched).toFixed(1)} ms (${range(bare.batched, 1)})`);
    kept.bare = bare;
    // The same two by Chrome's own clock, from a real click to the next picture on the screen
    // (Event Timing: steps of 8 ms, and nothing under 16 is reported). Nothing recorded here either.
    const late = { asked: [], batched: [] };
    for (let k = 0; k < 9; k++) for (const kind of ["asked", "batched"]) {
      const p = await fresh();
      await p.evaluate((asked) => {
        const cards = [...document.querySelectorAll(".card")];
        window.sum = 0;
        window.shown = new Promise((ok) => {
          new PerformanceObserver((l) => { for (const e of l.getEntries()) if (e.name === "click") ok(e.duration); }).observe({ type: "event", durationThreshold: 16 });
          setTimeout(() => ok(0), 1500);
        });
        first.onclick = () => {
          for (const c of cards) { c.className = "card open"; if (asked) sum += c.offsetHeight; }
          if (!asked) for (const c of cards) sum += c.offsetHeight;
        };
      }, kind === "asked");
      await p.mouse.click(400, 60);
      late[kind].push(await p.evaluate(() => window.shown));
      await p.close();
    }
    const ms = (a) => a.map((x) => x || "under 16").sort((x, y) => (+x || 0) - (+y || 0)).join(", ");
    say(`click to the picture on the screen, by Chrome's own clock, not recorded: asking one by one ${median(late.asked)} ms, opening all and then asking ${median(late.batched) || "under 16"} ms`);
    say(`  one by one: ${ms(late.asked)}`);
    say(`  all first:  ${ms(late.batched)}`);
    kept.late = late;
  }

  if (on("stuck")) {
    say("\n== 7. The answer is open. The script gets stuck for two seconds in the middle of a scroll. Nine runs");
    kept.stuck = [];
    for (let k = 0; k < 9; k++) {
      const p = await fresh();
      const c = await p.createCDPSession();
      await p.mouse.click(400, 60);
      await sleep(300);
      const ev = await traced(p, [...FULL, "disabled-by-default-devtools.screenshot"], async () => {
        const scroll = c.send("Input.synthesizeScrollGesture", { x: 400, y: 300, yDistance: -2400, speed: 600, gestureSourceType: "mouse" });
        await sleep(400);
        await p.evaluate(() => { setTimeout(() => {
          console.timeStamp("stuck");
          const t = performance.now();
          while (performance.now() - t < 2000);
          console.timeStamp("free");
        }, 0); });
        await scroll;
        await sleep(400);
      });
      const [a, b] = [mark(ev, "stuck"), mark(ev, "free")];
      const during = ev.filter((e) => e.ts > a && e.ts < b);
      const pictures = during.filter((e) => e.name === "Display::DrawAndSwap").length;
      const shots = during.filter((e) => e.name === "Screenshot").map((e) => e.args.snapshot);
      const different = new Set(shots.map((s) => crypto.createHash("sha1").update(s).digest("hex"))).size;
      const ran = steps(ev, a, b).filter((s) => RANK[s.step] <= 4).length;
      const tiles = steps(ev, a, b).filter((s) => s.step === "raster").length;
      kept.stuck.push({ ms: (b - a) / 1000, pictures, different, shots: shots.length, ran, tiles });
      if (pictures >= 120 && !kept.shown) {
        kept.shown = true;
        [0, 1 / 3, 2 / 3, 1].forEach((f, j) => fs.writeFileSync(path.join(here, `stuck-${j + 1}.jpg`), Buffer.from(shots[Math.round(f * (shots.length - 1))], "base64")));
      }
      await p.close();
    }
    const all = kept.stuck, pics = all.map((r) => r.pictures);
    say(`stuck for ${median(all.map((r) => r.ms)).toFixed(0)} ms: ${median(pics)} new pictures in the middle run (${range(pics, 0)})`);
    say(`no two recorded pictures alike in ${all.filter((r) => r.different === r.shots).length} of ${all.length} runs; style, layout, pre-paint and paint ran ${all.reduce((x, r) => x + r.ran, 0)} times in all ${all.length}`);
    say(`more tiles made from the list already written: ${[...new Set(all.map((r) => r.tiles))].sort().join(" or ")}`);
  }

  if (on("order")) {
    say("\n== 8. A thousand changes picked at random, at random moments: does the order ever break?");
    const p = await fresh();
    const ev = await traced(p, LIGHT, async () => {
      await p.evaluate(() => new Promise((done) => {
        let s = 20261216;
        const rnd = (k) => { s = (Math.imul(s ^ (s >>> 15), 2246822519) + 2654435769) >>> 0; return s % k; };
        const cards = [...document.querySelectorAll(".card")].slice(0, 12);
        const kinds = [
          (c) => c.classList.toggle("open"), (c) => c.classList.toggle("warm"),
          (c) => { c.style.transform = c.style.transform ? "" : "translateX(60px)"; },
          (c) => { c.firstChild.textContent = `Question ${rnd(1e6)}`; },
          (c) => { c.style.fontSize = `${16 + rnd(16)}px`; }, (c) => { c.style.width = `${300 + rnd(300)}px`; },
          (c) => { c.style.opacity = (1 + rnd(9)) / 10; }, () => scrollTo(0, rnd(400)),
          (c) => { const x = c.cloneNode(true); x.removeAttribute("id"); document.body.append(x); }, () => document.body.lastElementChild.remove(),
        ];
        console.timeStamp("go");
        let i = 0;
        const next = () => {
          if (i++ === 1000) return setTimeout(() => { console.timeStamp("end"); done(); }, 100);
          kinds[rnd(kinds.length)](cards[rnd(cards.length)]);
          setTimeout(next, rnd(30));
        };
        next();
      }));
    });
    // One run of the line is one task of the page's main thread. A script that asks for a size
    // (or scrolls) makes a run of its own, outside the frame; `early` counts those.
    const main = clickTid(ev);
    const tasks = ev.filter((e) => e.name === "RunTask" && e.ph === "X" && e.tid === main.tid && e.pid === main.pid && e.ts > mark(ev, "go") && e.ts < mark(ev, "end"));
    let broke = 0, pictures = 0, early = 0, total = 0;
    const seen = {};
    const all = steps(ev, mark(ev, "go"), mark(ev, "end")).filter((s) => RANK[s.step] <= 6);
    let at = 0;
    for (const t of tasks) {
      while (at < all.length && all[at].ts < t.ts) at++;
      const run = [];
      while (at < all.length && all[at].ts < t.ts + t.dur) run.push(all[at++].step);
      if (!run.length) continue;
      total += run.length;
      for (let i = 1; i < run.length; i++) if (RANK[run[i]] < RANK[run[i - 1]]) broke++;
      const k = run.filter((x, i) => x !== run[i - 1]).join(" ");
      seen[k] = (seen[k] ?? 0) + 1;
      if (run.includes("commit")) pictures++; else early++;
    }
    say(`1,000 changes, ${n(pictures)} pictures, ${n(total)} steps: ${broke} out of order. ${early} runs stopped early, where the script itself had asked`);
    for (const [k, v] of Object.entries(seen).sort((a, b) => b[1] - a[1])) say(`${String(v).padStart(5)}  ${k}`);
    kept.order = { pictures, steps: total, broke, early, seen };
    await p.close();
  }

  if (on("test")) {
    say("\n== 9. Our card as a test: the page after the click, beside a page written open from the start");
    const p = await fresh();
    await p.evaluate(() => first.click());
    await sleep(300);
    await shot(p, "test.png");
    const q = await fresh("expected.html");
    await shot(q, "expected.png");
    const same = await compare("test.png", "expected.png");
    say(`dots that differ: ${n(same.dots)} of ${n(same.all)}`);
    fs.writeFileSync(path.join(here, "broken.html"), page({ open: true, script: false, gap: 21 }));
    const r = await fresh("broken.html");
    await shot(r, "broken.png");
    const off = await compare("test.png", "broken.png");
    say(`the same with one pixel more space above and below the answer: ${n(off.dots)} of ${n(off.all)}`);
    kept.test = { same, off };
  }
} finally {
  await browser.close();
  // macOS marks the scratch home's Library folder; clear that mark, then delete the folder.
  try { execFileSync("/bin/chmod", ["-RN", home], { stdio: "ignore" }); } catch { /* a dangling link: harmless */ }
  fs.rmSync(home, { recursive: true, force: true });
}
if (!only.length) {
  fs.writeFileSync(path.join(here, "out.txt"), lines.join("\n") + "\n");
  fs.writeFileSync(path.join(here, "out.json"), JSON.stringify(kept, null, 1) + "\n");
}
