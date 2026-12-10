// onefile: ONE FILE. Where the atlas's data lives: src/data/technologyGraph.ts (733 lines),
// drawn as a page with its five exports bracketed at their real line ranges (9 to 23, 25 to
// 36, 64 to 234, 253 to 660, 662 to 733), each led out to what it holds: 13 domains (with
// their node counts), 10 eras (start and end years), 150 nodes (impact and confidence
// tallies), 402 links in six kinds (bars to scale), 10 story tours. Below the page, the
// build: the file compiles into the page's one script (index.js, 420 KB live, 10 Dec 2026).
// Keyed groups (drawn by the scene on their words): page, dom, era, kinds.
//
//   node assets/plates/src/onefile.mjs

import { W, H, line, circle, rect, path_, P, dimLine, hatch, ticks, file, writing, arrow, register, mono, note, display, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const K = { page: [], dom: [], era: [], kinds: [] };
const txt = (x, y, s, { size = 12, ls = 1, anchor = "start", rot = 0 } = {}) =>
  // Rotated labels are parallel diagonals: their upright bounding boxes overlap while the
  // glyphs do not (checked on the rendered frame), so each one carries the layout audit's
  // own waiver, data-layout-allow-overlap.
  `<text x="${x}" y="${y}"${rot ? ` transform="rotate(${rot} ${x} ${y})" data-layout-allow-overlap=""` : ""} text-anchor="${anchor}" font-size="${size}" letter-spacing="${ls}" class="mono" font-family="JetBrains Mono, monospace" fill="currentColor">${String(s).replace(/&/g, "&amp;")}</text>`;

// ---------------------------------------------------------------- the file (left)
const FX = 80, FY = 130, FW = 300, FH = 430;
main.push(file(FX, FY, FW, FH, 0.18));
lbl.push(mono(FX, FY - 20, "src/data/technologyGraph.ts", { size: 19, ls: 1 }));
lbl.push(mono(FX, FY + FH + 30, "733 LINES · TYPESCRIPT", { size: 15, ls: 3 }));
// a line ruler down the page: line n sits at ly(n)
const LY0 = FY + 26, LY1 = FY + FH - 20;
const ly = (n) => LY0 + ((n - 1) / 732) * (LY1 - LY0);
con.push(line(FX + 22, LY0, FX + 22, LY1));
con.push(ticks(FX + 22, LY0, FX + 22, LY1, 36, 5, 6, -1));
for (const n of [1, 200, 400, 600, 733]) lbl.push(mono(FX + 34, ly(n) + 5, String(n), { size: 11, ls: 1 }));
det.push(writing(FX + 90, ly(42), 150, 2, 8, 2));
det.push(writing(FX + 90, ly(238), 170, 2, 8, 5));

// the five exports, bracketed at their real line ranges and led out to their blocks
const AX = 560; // block column
const EX = [
  { id: "domainDefinitions", a: 9, b: 23, n: "13", y: 120 },
  { id: "eraDefinitions", a: 25, b: 36, n: "10", y: 360 },
  { id: "technologyNodes", a: 64, b: 234, n: "150", y: 498 },
  { id: "technologyEdges", a: 253, b: 660, n: "402", y: 640 },
  { id: "storyTours", a: 662, b: 733, n: "10", y: 834 },
];
const BX = FX + FW + 14;
for (const e of EX) {
  const y0 = ly(e.a), y1 = Math.max(ly(e.b), y0 + 4), ym = (y0 + y1) / 2;
  main.push(path_(`M${P(BX - 6, y0)}L${P(BX, y0)}L${P(BX, y1)}L${P(BX - 6, y1)}`));
  det.push(hatch(FX + 80, y0, FW - 120, Math.max(3, y1 - y0), 6, -30));
  det.push(path_(`M${P(BX, ym)}L${P(BX + 36, ym)}L${P(AX - 22, e.y - 6)}L${P(AX - 8, e.y - 6)}`));
  det.push(circle(BX, ym, 3.5));
  lbl.push(mono(AX, e.y, e.id, { size: 19, ls: 1 }));
  lbl.push(display(1530, e.y + 10, e.n, { anchor: "end", size: 46 }));
}

// ---------------------------------------------------------------- domains: 13 (keyed: dom)
// in the file's order, each circle sized by its node count
const DOM = [
  ["Materials & Making", 18], ["Energy", 12], ["Food & Agriculture", 8], ["Medicine & Public Health", 15],
  ["Cities & Infrastructure", 7], ["Transport & Navigation", 13], ["Knowledge & Media", 21], ["Communication", 14],
  ["Industry & Production", 6], ["Computing & AI", 24], ["Biology & Biotechnology", 6], ["Space", 4], ["Climate & Environment", 2],
];
lbl.push(mono(AX, 142, "id · name · color · icon · description", { size: 14, ls: 1 }));
{
  const x0 = AX + 18, dx = 70, cy = 292;
  K.dom.push(line(x0 - 14, cy, x0 + dx * 12 + 14, cy));
  DOM.forEach(([name, n], i) => {
    const x = x0 + i * dx;
    K.dom.push(circle(x, cy, 4 + n * 0.42));
    K.dom.push(txt(x + 4, cy - 22, name.toUpperCase(), { size: 12, ls: 0.5, rot: -38 }));
    K.dom.push(txt(x, cy + 32, n, { size: 14, anchor: "middle" }));
  });
}

// ---------------------------------------------------------------- eras: 10 (keyed: era)
lbl.push(mono(AX, 382, "id · name · startYear · endYear · color · description", { size: 14, ls: 1 }));
{
  const x0 = AX, x1 = 1530, y = 408, n = 10, w = (x1 - x0) / n;
  for (let i = 0; i < n; i++) K.era.push(rect(x0 + i * w + 2, y - 9, w - 4, 18, 3));
  K.era.push(dimLine(x0, y + 26, x1, y + 26));
  K.era.push(txt(x0, y + 50, "-3,300,000", { size: 14 }));
  K.era.push(txt(x1, y + 50, "2025", { size: 14, anchor: "end" }));
  K.era.push(txt((x0 + x1) / 2, y + 50, "TEN SPANS OF YEARS, END TO END", { size: 13, ls: 2, anchor: "middle" }));
}

// ---------------------------------------------------------------- nodes: 150
lbl.push(mono(AX, 520, "id · title · year · yearLabel · era · domain · impact · confidence · people · sources", { size: 14, ls: 0.3 }));
{
  const x0 = AX + 6, y0 = 542, cols = 50, gx = 19.3, gy = 13;
  for (let i = 0; i < 150; i++) det.push(circle(x0 + (i % cols) * gx, y0 + Math.floor(i / cols) * gy, 2.6));
  lbl.push(mono(AX, 596, "IMPACT 5: 108 · 4: 37 · 3: 5", { size: 14, ls: 1 }));
  lbl.push(mono(1530, 596, "CONFIDENCE HIGH 136 · MEDIUM 13 · LOW 1", { size: 14, ls: 1, anchor: "end" }));
}

// ---------------------------------------------------------------- edges: 402 in six kinds (keyed: kinds)
lbl.push(mono(AX, 662, "source · target · type · label · description", { size: 14, ls: 1 }));
{
  const KINDS = [["enabled", 177], ["inspired", 68], ["combined-with", 60], ["scaled", 53], ["improved", 38], ["replaced", 6]];
  const x0 = AX + 150, unit = 3.4, y0 = 690, gy = 20;
  KINDS.forEach(([k, n], i) => {
    const y = y0 + i * gy;
    K.kinds.push(rect(x0, y - 6, n * unit, 11, 2));
    if (n > 8) K.kinds.push(hatch(x0 + 2, y - 4, n * unit - 4, 7, 5, -45));
    K.kinds.push(txt(x0 - 14, y + 5, k, { size: 15, ls: 0.5, anchor: "end" }));
    K.kinds.push(txt(x0 + n * unit + 12, y + 5, n, { size: 15 }));
  });
  K.kinds.push(note(1530, 786, "a seventh type, depends-on, is declared but never used", { size: 18, anchor: "end" }));
}

// ---------------------------------------------------------------- the build, under the page (keyed: page)
{
  const cx = FX + FW / 2;
  K.page.push(arrow(cx, 604, cx, 652, 10));
  K.page.push(txt(cx + 16, 634, "VITE BUILD", { size: 13, ls: 3 }));
  K.page.push(rect(FX + 30, 660, FW - 60, 48, 8));
  K.page.push(txt(cx, 690, "index.js · 420 KB", { size: 16, anchor: "middle" }));
  K.page.push(arrow(cx, 714, cx, 756, 10));
  K.page.push(note(cx, 790, "the page's one script:", { size: 22, anchor: "middle" }));
  K.page.push(note(cx, 820, "no API, no database", { size: 22, anchor: "middle" }));
}

// ---------------------------------------------------------------- construction
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));
for (const y of [334, 476, 618, 804]) con.push(line(AX, y, 1530, y));
con.push(line(FX, 586, FX + FW, 586));

writePlate("onefile", "One file: src/data/technologyGraph.ts and what it holds", { con, main, det, acc, lbl });
appendKeyed("onefile", {
  page: { w: 2.2, items: K.page },
  dom: { w: 2.0, items: K.dom },
  era: { w: 2.0, items: K.era },
  kinds: { w: 1.6, items: K.kinds },
});
