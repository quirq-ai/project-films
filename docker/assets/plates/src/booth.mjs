// booth: WHAT LINUX WILL SHOW IT. A booth seen from its open front, with one figure in it. Three
// windows on each wall look out on the machine; each is a view the copy asks for, and its
// shutter (K-sh-...) closes when the view becomes its own. On the back wall, left, the shelves
// of files (K-old, then K-new); right, the rack of 41 keys, one for each power Linux knows
// (K-key-keep, K-key-go). The gate across the front is exec.fifo; the cable is the veth pair.
//
//   node assets/plates/src/booth.mjs

import { line, circle, rect, path_, hatch, writePlate, P, r1 } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { pawn, crowdFig, smooth } from "./figures.mjs";
import { FR, BK, CX, BASE, FIG_H, GATE, side, WIN, VV, UU } from "./booth-geo.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const L = (pts, close) => path_(`M${pts.map((p) => P(...p)).join("L")}${close ? "Z" : ""}`);

// ---------------------------------------------------------------- the shell of the booth
const T = 16;
main.push(L([[FR.x0, FR.y0], [FR.x1, FR.y0], [FR.x1, FR.y1], [FR.x0, FR.y1]], true));
main.push(L([[FR.x0 - T, FR.y0 - T], [FR.x1 + T, FR.y0 - T], [FR.x1 + T, FR.y1 + T], [FR.x0 - T, FR.y1 + T]], true));
main.push(L([[BK.x0, BK.y0], [BK.x1, BK.y0], [BK.x1, BK.y1], [BK.x0, BK.y1]], true));
for (const [fx, bx] of [[FR.x0, BK.x0], [FR.x1, BK.x1]]) main.push(line(fx, FR.y0, bx, BK.y0), line(fx, FR.y1, bx, BK.y1));
// its walls, cut and hatched
for (let i = 0; i < 4; i++) {
  const w = (FR.x1 - FR.x0 + 2 * T) / 4;
  det.push(hatch(FR.x0 - T + i * w, FR.y0 - T, w, T, 8, -45), hatch(FR.x0 - T + i * w, FR.y1, w, T, 8, -45));
}
for (const x of [FR.x0 - T, FR.x1]) for (let i = 0; i < 3; i++) det.push(hatch(x, FR.y0 + (i * (FR.y1 - FR.y0)) / 3, T, (FR.y1 - FR.y0) / 3, 8, -45));
// the floor: boards that run to the back; the ceiling, a few
for (let i = 1; i < 12; i++) { const k = i / 12; con.push(L([[FR.x0 + (FR.x1 - FR.x0) * k, FR.y1], [BK.x0 + (BK.x1 - BK.x0) * k, BK.y1]])); }
for (const u of [0.22, 0.45, 0.68, 0.86]) con.push(L([side(-1, u, 1), side(1, u, 1)]));
for (let i = 1; i < 6; i++) { const k = i / 6; con.push(L([[FR.x0 + (FR.x1 - FR.x0) * k, FR.y0], [BK.x0 + (BK.x1 - BK.x0) * k, BK.y0]])); }

// ---------------------------------------------------------------- six windows
const groups = {};
for (const [k, [s, i]] of Object.entries(WIN)) {
  const [a, b] = VV[i], q = (u, v) => side(s, UU[0] + (UU[1] - UU[0]) * u, a + (b - a) * v);
  main.push(L([q(0, 0), q(1, 0), q(1, 1), q(0, 1)], true));
  det.push(L([q(-0.05, 1.06), q(1.05, 1.06)]));
  // what is outside: the hall, far off
  const view = [];
  for (const [u, h] of [[0.2, 0.54], [0.5, 0.6], [0.81, 0.54]]) {
    const [x, y] = q(u, 0.94), top = q(u, 0.94 - h);
    const f = crowdFig(x, y, y - top[1], u > 0.5);
    view.push(path_(f.body), path_(f.head), path_(f.hatch));
  }
  view.push(L([q(0, 0.2), q(1, 0.2)]), L([q(0.3, 0), q(0.3, 0.2)]), L([q(0.68, 0), q(0.68, 0.2)]));
  groups["view-" + k] = { w: 1.2, items: view };
  // its shutter: slats, from the top down
  const sl = [`<path class="back" d="M${P(...q(0.02, 0.02))}L${P(...q(0.98, 0.02))}L${P(...q(0.98, 0.98))}L${P(...q(0.02, 0.98))}Z"/>`];
  for (let j = 0; j < 12; j++) { const v = 0.06 + (j / 12) * 0.94, d = 0.052; sl.push(L([q(0.03, v), q(0.97, v), q(0.97, v + d), q(0.03, v + d)], true)); }
  groups["sh-" + k] = { w: 1.5, items: sl };
}

writePlate("booth", "What Linux will show it", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- the shelves: the machine's files, then yours
const SH = { x: 500, y: 226, w: 148, h: 396 };
const shelf = (rows, cols, fill) => {
  const o = [rect(SH.x, SH.y, SH.w, SH.h, 3)], d = [];
  for (let r = 1; r < rows; r++) o.push(line(SH.x, SH.y + (SH.h * r) / rows, SH.x + SH.w, SH.y + (SH.h * r) / rows));
  for (let r = 0; r < rows; r++) {
    let s = "";
    for (let c = 0; c < cols; c++) {
      if (!fill(r, c)) continue;
      const w = (SH.w - 16) / cols, x = SH.x + 8 + c * w, y = SH.y + (SH.h * (r + 1)) / rows - 3, h = (SH.h / rows) * 0.72;
      s += `M${P(x + 2, y)}L${P(x + 2, y - h)}L${P(x + w * 0.42, y - h)}L${P(x + w * 0.52, y - h + 5)}L${P(x + w - 3, y - h + 5)}L${P(x + w - 3, y)}Z`;
    }
    d.push(path_(s));
  }
  return [...o, `<g stroke-width="1.4">${d.join("")}</g>`];
};
groups.old = { w: 2, items: shelf(9, 7, (r, c) => (r * 5 + c * 3) % 11 !== 0) };
// Alpine's: 17 folders, as `ls /` lists them
groups.new = { w: 2.2, items: shelf(6, 3, (r, c) => r * 3 + c < 17) };

// ---------------------------------------------------------------- the rack: 41 keys, 14 stay
const KR = { x: 952, y: 226, w: 148, h: 396 }, KEEP = new Set([0, 1, 3, 4, 5, 6, 7, 8, 10, 13, 18, 27, 29, 31]); // their numbers in linux/capability.h
const key = (x, y) => `M${P(x - 4.6, y + 5)}a4.6,4.6 0 1 0 9.2,0a4.6,4.6 0 1 0 -9.2,0M${P(x, y + 9.6)}L${P(x, y + 29)}M${P(x, y + 22)}L${P(x + 5.5, y + 22)}M${P(x, y + 28)}L${P(x + 5.5, y + 28)}`;
groups.rack = { w: 2, items: [rect(KR.x, KR.y, KR.w, KR.h, 3), ...[0, 1, 2, 3, 4, 5].map((r) => line(KR.x + 7, KR.y + 24 + r * 62, KR.x + KR.w - 7, KR.y + 24 + r * 62))] };
const keep = [], go = [];
for (let n = 0; n < 41; n++) { const r = Math.floor(n / 7), c = n % 7; (KEEP.has(n) ? keep : go).push(path_(key(KR.x + 16 + c * 19.4, KR.y + 27 + r * 62))); }
if (keep.length !== 14 || keep.length + go.length !== 41) throw new Error("keys");
groups["key-go"] = { w: 1.7, items: go };
groups["key-keep"] = { w: 2, items: keep };

// ---------------------------------------------------------------- the base and the figure
const F = pawn(CX, BASE, FIG_H);
const H = 76;
const B = [`<path class="solid" d="M${P(CX - 136, BASE - 10)}L${P(CX + 136, BASE - 10)}L${P(CX + 150, BASE + 10)}L${P(CX + 150, BASE + H)}L${P(CX - 150, BASE + H)}L${P(CX - 150, BASE + 10)}Z"/>`,
  L([[CX - 136, BASE - 10], [CX + 136, BASE - 10], [CX + 150, BASE + 10], [CX - 150, BASE + 10]], true), L([[CX - 150, BASE + 10], [CX - 150, BASE + H], [CX + 150, BASE + H], [CX + 150, BASE + 10]])];
groups.base = { w: 2.6, items: B };
groups.body = { w: 2.8, items: [F.body.replace("<path", '<path class="solid"'), ...F.main, `<g stroke-width="1.2">${F.shade.join("")}</g>`] };
groups.runc = { w: 1.35, items: F.runc };
groups.sh = { w: 1.5, items: F.sh };

// ---------------------------------------------------------------- the gate across the front
// Two arms, one from each wall, meeting in front of the figure: a fifo opens only when both of
// its ends do.
const arm = (s) => {
  const x0 = s < 0 ? FR.x0 - 8 : FR.x1 + 8, x1 = CX + s * 3, y = GATE, t = (k) => x0 + (x1 - x0) * k;
  let st = "";
  for (let i = 0; i < 12; i++) { const a = t(0.06 + i * 0.077), b = t(0.06 + i * 0.077 + 0.038); st += `M${P(a, y + 9)}L${P(b, y - 9)}M${P(a + (b - a) * 0.6, y + 9)}L${P(b + (b - a) * 0.6, y - 9)}`; }
  return [`<path class="back" d="M${P(x0, y - 10)}L${P(x1, y - 10)}L${P(x1, y + 10)}L${P(x0, y + 10)}Z"/>`, L([[x0, y - 10], [x1, y - 10], [x1, y + 10], [x0, y + 10]], true), `<g stroke-width="1.8">${path_(st)}</g>`, `<circle class="solid" ${`cx="${x0}" cy="${y}" r="13"`}/>`, circle(x0, y, 13), circle(x0, y, 4)];
};
groups["gate-l"] = { w: 2.8, items: arm(-1) };
groups["gate-r"] = { w: 2.8, items: arm(1) };

// ---------------------------------------------------------------- the cable, in through the network window
const n0 = side(-1, UU[0] + 0.24, VV[1][0] + 0.2);
groups.cable = { w: 3.6, items: [path_(`M${P(-190, 636)}C${P(-10, 640)} ${P(150, 560)} ${P(n0[0] - 18, n0[1])}`), path_(`M${P(n0[0] + 12, n0[1])}C${P(n0[0] + 90, n0[1] + 30)} ${P(CX - 260, BASE + 2)} ${P(CX - 152, BASE + 44)}`)] };
groups.plug = { w: 2.6, items: [`<path class="solid" d="M${P(n0[0] - 20, n0[1] - 14)}L${P(n0[0] + 14, n0[1] - 14)}L${P(n0[0] + 14, n0[1] + 14)}L${P(n0[0] - 20, n0[1] + 14)}Z"/>`, L([[n0[0] - 20, n0[1] - 14], [n0[0] + 14, n0[1] - 14], [n0[0] + 14, n0[1] + 14], [n0[0] - 20, n0[1] + 14]], true), L([[n0[0] - 20, n0[1] - 6], [n0[0] - 30, n0[1] - 6]]), L([[n0[0] - 20, n0[1] + 6], [n0[0] - 30, n0[1] + 6]])] };

const order = ["view-pid", "view-net", "view-uts", "view-mnt", "view-ipc", "view-cgroup", "sh-pid", "sh-uts", "sh-mnt", "sh-ipc", "sh-cgroup", "sh-net", "old", "new", "rack", "key-go", "key-keep", "cable", "plug", "base", "body", "runc", "sh", "gate-l", "gate-r"];
appendKeyed("booth", Object.fromEntries(order.map((k) => [k, groups[k]])));
