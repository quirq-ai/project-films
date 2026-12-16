// clock: THE WHOLE RUN, 98 MILLISECONDS WIDE. One lane for each of the five programs and one for
// process 92942, every end of every bar at the time the lab measured (lab/out.txt, section 2).
// Under them, the lane of the new computer, which is empty, and the bar of the one that was
// there all along: it comes in from far off the left of the sheet.
//
//   node assets/plates/src/clock.mjs

import { line, circle, path_, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { dashed, roundRect } from "./dashes.mjs";
import { X0, xAt, LANE } from "./clock-geo.mjs";

const con = [], main = [], det = [], H = 30, END = 1500;
const L = (pts, close) => path_(`M${pts.map((p) => P(...p)).join("L")}${close ? "Z" : ""}`);

// ---------------------------------------------------------------- the ruler: 0 to 100 ms
main.push(line(X0, 206, END, 206));
for (let i = 0; i < 4; i++) {
  let d = "";
  for (let ms = i * 27; ms < Math.min(i * 27 + 27, 108); ms++) { const x = xAt(ms); d += `M${P(x, 206)}L${P(x, ms % 10 === 0 ? 190 : ms % 5 === 0 ? 196 : 200)}`; }
  det.push(path_(d));
}
for (let ms = 0; ms <= 100; ms += 10) con.push(line(xAt(ms), 214, xAt(ms), 604));

writePlate("clock", "The whole run, 98 milliseconds wide", { con, main, det });

// ---------------------------------------------------------------- the bars
// One run of strokes at 45 degrees from a to b, clipped to the bar (hatch() is made for one box,
// so a long bar built from several of them shows its seams).
const strokes = (a, b, y, gap) => {
  const out = [], step = gap * Math.SQRT2;
  let d = "", n = 0;
  for (let x = a - H; x < b; x += step) {
    const x0 = Math.max(x, a), x1 = Math.min(x + H, b);
    if (x1 <= x0) continue;
    d += `M${P(x0, y + H / 2 - (x0 - x))}L${P(x1, y + H / 2 - (x1 - x))}`;
    if (++n % 16 === 0) { out.push(path_(d)); d = ""; }
  }
  if (d) out.push(path_(d));
  return out;
};
// A bar from a to b on lane y. open: which ends run on (already there, or still there).
const bar = (y, a, b, { openL, openR, gap = 9 } = {}) => {
  const t = y - H / 2, u = y + H / 2, o = [];
  o.push(`<path class="solid" d="M${P(a, t)}L${P(b, t)}L${P(b, u)}L${P(a, u)}Z"/>`);
  o.push(line(a, t, b, t), line(a, u, b, u));
  if (!openL) o.push(line(a, t, a, u));
  if (!openR) o.push(line(b, t, b, u));
  return [...o, `<g stroke-width="1">${strokes(a, b, y, gap).join("")}</g>`];
};
const link = (x, y0, y1) => [line(x, y0 + H / 2, x, y1 - H / 2), circle(x, y0 + H / 2, 4)];
const g = {};
g.docker = [...bar(LANE.docker, xAt(0), END, { openR: true, gap: 14 })];
g.dockerd = [...bar(LANE.dockerd, X0 - 60, END, { openL: true, openR: true, gap: 14 })];
g.containerd = [...bar(LANE.containerd, X0 - 60, END, { openL: true, openR: true, gap: 14 })];
g.helper = [...link(xAt(44.6), LANE.containerd, LANE.helper), ...bar(LANE.helper, xAt(44.6), END, { openR: true, gap: 14 })];
g.runc1 = [...link(xAt(48.2), LANE.helper, LANE.runc), ...bar(LANE.runc, xAt(48.2), xAt(77.9), { gap: 8 })];
g.runc2 = [...link(xAt(95.1), LANE.helper, LANE.runc), ...bar(LANE.runc, xAt(95.1), xAt(97.4), { gap: 8 })];
g.copy = [...link(xAt(70), LANE.runc, LANE.shell), ...bar(LANE.shell, xAt(70), xAt(97.5), { openR: true, gap: 8 })];
// from 97.5 ms the same bar is ruled: sh
let r = "";
for (let y = LANE.shell - H / 2 + 5; y < LANE.shell + H / 2; y += 5) r += `M${P(xAt(97.5), y)}L${P(END, y)}`;
g.shell = [line(xAt(97.5), LANE.shell - H / 2, END, LANE.shell - H / 2), line(xAt(97.5), LANE.shell + H / 2, END, LANE.shell + H / 2), `<g stroke-width="1">${path_(r)}</g>`];
g.none = dashed(roundRect(X0, LANE.none - H / 2 - 13, END - X0, H + 26, 8, 3), 12, 9);
g.under = [...bar(LANE.under, -330, END, { openL: true, openR: true, gap: 8 })];
appendKeyed("clock", Object.fromEntries(Object.entries(g).map(([k, items]) => [k, { w: 2.4, items }])));
