// watch: ONE STOPWATCH FOR THREE RUNS. Once round the dial is 600 billionths of a second. The hand,
// the arcs and the marks of earlier runs are drawn by the scenes; the watch itself never changes,
// and its hand turns at the same speed in all three frames.
//
//   node assets/plates/src/watch.mjs

import { circle, hatchCircle, line, rect, path_, centreLine, mono, display, writePlate, P } from "./lib.mjs";
import { WATCH, onDial } from "./watch-geo.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const { cx, cy, r: R, dial: D } = WATCH;
const arc = (r, a, b) => { const A = onDial(a, r), B = onDial(b, r); return `M${P(...A)}A${r} ${r} 0 ${b - a > 300 ? 1 : 0} 1 ${P(...B)}`; };

con.push(centreLine(cx - R - 34, cy, cx - R - 4, cy), centreLine(cx + R + 18, cy, cx + R + 40, cy), centreLine(cx, cy + R + 4, cx, cy + R + 24));

// the case: rim, inner rim, its shadow on the lower right
main.push(circle(cx, cy, R), circle(cx, cy, R - 12));
det.push(path_(arc(R + 5, 110, 290)), path_(arc(R + 9, 130, 270)), path_(arc(R + 13, 150, 250)));
for (let i = 0; i < 46; i++) { const a = 112 + i * 4, p = onDial(a, R - 2), q = onDial(a + 5, R - 10); det.push(line(...p, ...q)); }
// the neck, the crown and the bow
main.push(path_(`M${P(cx - 24, cy - R + 1)}L${P(cx - 20, cy - R - 22)}L${P(cx + 20, cy - R - 22)}L${P(cx + 24, cy - R + 1)}`), rect(cx - 34, cy - R - 50, 68, 28, 5));
for (let i = -5; i <= 5; i++) det.push(line(cx + i * 5.6, cy - R - 47, cx + i * 5.6, cy - R - 25));
main.push(path_(`M${P(cx - 22, cy - R - 50)}C${P(cx - 64, cy - R - 98)} ${P(cx + 64, cy - R - 98)} ${P(cx + 22, cy - R - 50)}`), path_(`M${P(cx - 13, cy - R - 50)}C${P(cx - 44, cy - R - 84)} ${P(cx + 44, cy - R - 84)} ${P(cx + 13, cy - R - 50)}`));
// two pushers
for (const s of [-1, 1]) {
  const a = (s * 38 * Math.PI) / 180, u = [Math.sin(a), -Math.cos(a)], v = [u[1], -u[0]];
  const p = (d, w) => P(cx + u[0] * d + v[0] * w, cy + u[1] * d + v[1] * w);
  main.push(path_(`M${p(R, 9)}L${p(R + 18, 9)}M${p(R, -9)}L${p(R + 18, -9)}`), path_(`M${p(R + 18, 17)}L${p(R + 18, -17)}L${p(R + 32, -17)}L${p(R + 32, 17)}Z`));
  det.push(path_(`M${p(R + 22, 13)}L${p(R + 22, -13)}M${p(R + 27, 13)}L${p(R + 27, -13)}`));
}
// the dial: 60 ticks of 10 ns, six of 100
for (let i = 0; i < 60; i++) {
  const big = i % 10 === 0, mid = i % 5 === 0, a = onDial(i * 10, R - 18), b = onDial(i * 10, big ? R - 46 : mid ? R - 36 : R - 29);
  (big ? main : det).push(line(...a, ...b));
}
for (let i = 1; i <= 6; i++) { const [x, y] = onDial(i * 100, R - (i % 3 ? 82 : 72)); lbl.push(display(x, y + 13, String(i * 100), { anchor: "middle", size: 40 })); }
lbl.push(mono(cx, cy + 78, "BILLIONTHS", { anchor: "middle", size: 17, ls: 2 }), mono(cx, cy + 100, "OF A SECOND", { anchor: "middle", size: 17, ls: 2 }));
det.push(circle(cx, cy, 16));

writePlate("watch", "One stopwatch for three runs", { con, main, det, acc, lbl });
