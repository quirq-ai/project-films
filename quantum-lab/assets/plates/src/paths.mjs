// paths: TWO WAVES A CELL. Each texel of the state texture holds two complex fields, RG and
// BA (src/engines/wave2d.js:3 to :4, RGBA32F at :168). Unwatched, only wave 1 is driven and
// its mask opens both slits (src/stations/double-slit.js:61, :125 returns [a, 0]): one wave
// crosses both slits and its current at the screen carries the stripes. Watched, both waves
// are driven at a/√2 and each mask opens one slit (double-slit.js:61, :125); the screen adds
// the two currents, both = a + b (double-slit.js:454), with no cross term, so no stripes. The
// README: "the two paths become two fields that are added as probabilities instead of
// amplitudes" (README.md:52). The wave crests are illustrative; the curves are the shapes
// the bench draws (stripes, then one smooth hump). The accent is the summed hump.
//
//   node assets/plates/src/paths.mjs

import { line, rect, path_, polyline, mono, note, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const cell = { tone: "main", items: [], texts: [] };
const watched = { tone: "main", items: [], texts: [] };
const own = { tone: "det", items: [], texts: [] };
const adds = { tone: "det", items: [], texts: [] };

// ---- one texel: four floats, two complex waves
const TX = 100, TY = 150, CW = 92, CH = 80;
["R", "G", "B", "A"].forEach((c, i) => {
  cell.items.push(rect(TX + i * CW, TY, CW, CH, 4));
  cell.texts.push(mono(TX + i * CW + CW / 2, TY + CH / 2 + 10, c, { anchor: "middle", size: 30, ls: 0 }));
  cell.texts.push(mono(TX + i * CW + CW / 2, TY + CH + 28, i % 2 ? "im" : "re", { anchor: "middle", size: 16, ls: 2 }));
});
for (const [i, name] of [[0, "WAVE 1"], [2, "WAVE 2"]]) {
  const x1 = TX + i * CW + 8, x2 = TX + (i + 2) * CW - 8, y = TY - 16;
  cell.items.push(path_(`M${P(x1, y + 8)}L${P(x1, y)}L${P(x2, y)}L${P(x2, y + 8)}`));
  cell.texts.push(mono((x1 + x2) / 2, y - 14, name, { anchor: "middle", size: 19, ls: 3 }));
}
cell.texts.push(mono(TX + 4 * CW + 40, TY + 30, "ONE CELL · RGBA32F", { size: 20, ls: 3 }));
cell.texts.push(note(TX + 4 * CW + 40, TY + 68, "two complex waves, side by side", { size: 27 }));

// ---- a small bench: wall with two slits, the screen, the curve at the screen
const YC = 640, SLIT = 60, SW = 22, HALF = 190;
function bench(x0, { group, arcsA, arcsB, dashedB }) {
  const wx = x0 + 150, sx = x0 + 430;
  const g = group;
  const segs = [[YC - HALF, YC - SLIT - SW / 2], [YC - SLIT + SW / 2, YC + SLIT - SW / 2], [YC + SLIT + SW / 2, YC + HALF]];
  for (const [a, b] of segs) g.push(rect(wx, a, 7, b - a));
  g.push(line(sx, YC - HALF, sx, YC + HALF));
  const arcs = (cy, n, dashed, out) => {
    for (let k = 1; k <= n; k++) {
      const R = k * 23;
      if (wx + 7 + R > sx - 6) break;
      const lim = Math.min(1.0, Math.asin(Math.min(1, (HALF - SLIT - 12) / R)));
      if (!dashed) {
        const xa = wx + 7 + R * Math.cos(lim);
        out.push(path_(`M${P(xa, cy - R * Math.sin(lim))}A${R} ${R} 0 0 1 ${P(xa, cy + R * Math.sin(lim))}`));
      } else {
        let d = "";
        for (let t = -lim; t < lim; t += 0.16) {
          const t2 = Math.min(lim, t + 0.09);
          d += `M${P(wx + 7 + R * Math.cos(t), cy + R * Math.sin(t))}A${R} ${R} 0 0 1 ${P(wx + 7 + R * Math.cos(t2), cy + R * Math.sin(t2))}`;
        }
        out.push(path_(d));
      }
    }
  };
  if (arcsA) arcs(YC - SLIT, 12, false, arcsA);
  if (arcsB) arcs(YC + SLIT, 12, dashedB, arcsB);
  return { wx, sx };
}

// unwatched (base layers): one wave through both slits, stripes at the screen
const U = bench(100, { group: main, arcsA: con, arcsB: con, dashedB: false });
const fr = [];
for (let y = YC - HALF + 6; y <= YC + HALF - 6; y += 2) {
  const u = (y - YC) / 46, env = Math.exp(-(((y - YC) / 150) ** 2));
  fr.push([U.sx + 10 + 120 * env * Math.cos(Math.PI * u) ** 2, y]);
}
main.push(polyline(fr));
lbl.push(mono(100, 400, "UNWATCHED", { size: 21, ls: 4 }));
lbl.push(note(100, 436, "wave 1 alone, both slits open", { size: 26 }));
lbl.push(mono(U.sx + 72, YC - HALF - 12, "STRIPES", { anchor: "middle", size: 18, ls: 3 }));

// watched (keyed): one wave per slit, the currents added
const Wb = bench(880, { group: watched.items, arcsA: own.items, arcsB: own.items, dashedB: true });
watched.texts.push(mono(880, 400, "WATCHED", { size: 21, ls: 4 }));
watched.texts.push(note(880, 436, "one wave per slit", { size: 26 }));
own.texts.push(mono(Wb.wx - 22, YC - SLIT + 7, "A · WAVE 1", { anchor: "end", size: 18, ls: 2 }));
own.texts.push(mono(Wb.wx - 22, YC + SLIT + 7, "B · WAVE 2", { anchor: "end", size: 18, ls: 2 }));
const hump = [];
for (let y = YC - HALF + 6; y <= YC + HALF - 6; y += 2) hump.push([Wb.sx + 10 + 92 * Math.exp(-(((y - YC) / 140) ** 2)), y]);
acc.push(polyline(hump));
adds.texts.push(mono(Wb.sx + 64, YC - HALF - 12, "NO STRIPES", { anchor: "middle", size: 18, ls: 3 }));
adds.texts.push(mono(880, 880, "SCREEN: J1 + J2", { size: 22, ls: 3 }));
adds.texts.push(note(880, 916, "the odds add, the waves never interfere", { size: 26 }));
lbl.push(mono(100, 880, "SCREEN: ONE WAVE'S CURRENT", { size: 22, ls: 3 }));
lbl.push(note(100, 916, "the wave interferes with itself", { size: 26 }));
det.push(line(760, 380, 760, 900));

writePlate("paths", "Two waves a cell: unwatched, one wave through both slits; watched, one wave per slit, currents added", { con, main, det, acc, lbl });
appendKeyed("paths", { cell, watched, own, adds });
