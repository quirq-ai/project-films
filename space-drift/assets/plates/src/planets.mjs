// planets: REPOSITORIES BECOME PLANETS. The scratch folder public-repos/ and its six Git
// repositories (FACTS.md, live 10 Dec 2026), each drawn as a planet at its true relative
// radius r = 12 + 8 · log10(1 + bytes / 1024), at most 64 (public/bodies.js:12), above a
// graph of that curve with the six repositories on it. The tree engraves first; the .git
// tags (K-git), the planets (K-planets) and the curve (K-curve) are keyed groups the scene
// draws on "Git", "planet" and "logarithm".
//
//   node assets/plates/src/planets.mjs

import { W, H, line, circle, ellipse, rect, path_, centreLine, ticks, folder, register, mono, note, writePlate, P, dimLine } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// The six repositories, in the app's own order (by path), with their bytes and radii on the day.
const REPOS = [
  { n: "book", b: 466258, r: 33.274, s: "455 KB" },
  { n: "monitoring", b: 1475153, r: 37.271, s: "1.4 MB" },
  { n: "quirq-orbit", b: 15591043, r: 45.461, s: "15 MB" },
  { n: "research", b: 3770507, r: 40.53, s: "3.6 MB" },
  { n: "space-drift", b: 7014225, r: 42.686, s: "6.7 MB" },
  { n: "wiki", b: 31911758, r: 47.949, s: "30 MB" },
];
const radius = (b) => Math.min(64, 12 + 8 * Math.log10(1 + b / 1024));
for (const p of REPOS) if (Math.abs(radius(p.b) - p.r) > 0.001) throw new Error(`radius mismatch for ${p.n}`);

const X = [230, 460, 690, 920, 1150, 1380];
const K = 2.15; // plate px per game unit for the planets
const BASE = 560; // the planets sit on this line

// ---------------------------------------------------------------- construction
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));
con.push(line(110, BASE, 1500, BASE));
con.push(ticks(110, BASE, 1500, BASE, 56, 5, 4, 1));

// ---------------------------------------------------------------- the folder tree
main.push(folder(762, 70, 76, 56));
lbl.push(mono(852, 106, "public-repos/", { size: 21, ls: 1 }));
main.push(path_(`M${P(800, 130)}L${P(800, 156)}`));
main.push(path_(`M${P(X[0], 156)}L${P(X[5], 156)}`));
X.forEach((x) => {
  main.push(path_(`M${P(x, 156)}L${P(x, 184)}`));
  main.push(folder(x - 33, 186, 66, 48));
  det.push(line(x - 22, 216, x + 22, 216));
});

// ---------------------------------------------------------------- planets (keyed)
const planets = [], globes = [], ptext = [];
REPOS.forEach((p, i) => {
  const R = p.r * K, cx = X[i], cy = BASE - R;
  con.push(centreLine(cx, 244, cx, cy - R - 10, [10, 7]));
  planets.push(circle(cx, cy, R));
  globes.push(ellipse(cx, cy, R, R * 0.27));
  globes.push(ellipse(cx, cy, R * 0.42, R));
  globes.push(path_(`M${P(cx - R * 0.93, cy - R * 0.36)}Q${P(cx, cy - R * 0.52)} ${P(cx + R * 0.93, cy - R * 0.36)}`));
  globes.push(path_(`M${P(cx - R * 0.93, cy + R * 0.36)}Q${P(cx, cy + R * 0.2)} ${P(cx + R * 0.93, cy + R * 0.36)}`));
  ptext.push(mono(cx, 594, p.n, { anchor: "middle", size: 20, ls: 1 }));
  ptext.push(mono(cx, 620, `${p.s} · r ${p.r.toFixed(1)}`, { anchor: "middle", size: 16, ls: 1 }));
});

// ---------------------------------------------------------------- the graph of r against bytes
const GX0 = 250, GX1 = 1350, GY0 = 820, PX = (GX1 - GX0) / 6; // log10(bytes) 3 to 9
const gy = (r) => GY0 - (r - 12) * 2.69;
const gx = (lb) => GX0 + (lb - 3) * PX;
main.push(path_(`M${P(GX0, gy(64) - 8)}L${P(GX0, GY0)}L${P(GX1 + 10, GY0)}`));
for (let lb = 3; lb <= 9; lb++) {
  con.push(line(gx(lb), GY0, gx(lb), gy(64)));
  det.push(line(gx(lb), GY0, gx(lb), GY0 + 8));
}
for (const r of [20, 30, 40, 50, 60]) con.push(line(GX0, gy(r), GX1, gy(r)));
con.push(centreLine(GX0, gy(64), GX1, gy(64), [12, 8]));
lbl.push(mono(gx(3), GY0 + 26, "1 KB", { anchor: "middle", size: 15 }));
lbl.push(mono(gx(6), GY0 + 26, "1 MB", { anchor: "middle", size: 15 }));
lbl.push(mono(gx(9), GY0 + 26, "1 GB", { anchor: "middle", size: 15 }));
lbl.push(mono(GX0 - 12, GY0 + 5, "12", { anchor: "end", size: 15 }));
lbl.push(mono(GX0 - 12, gy(64) + 5, "64", { anchor: "end", size: 15 }));
lbl.push(mono(GX1, gy(64) - 10, "AT MOST 64", { anchor: "end", size: 14, ls: 2 }));
lbl.push(mono(GX0 - 12, gy(40) + 5, "r", { anchor: "end", size: 16 }));
lbl.push(mono(GX1 + 18, GY0 + 5, "bytes", { size: 15 }));

// the curve and the six repositories on it (keyed, accent)
const curve = [];
let d = "";
for (let lb = 3; lb <= 9.0001; lb += 0.05) d += `${d ? "L" : "M"}${P(gx(lb), gy(radius(10 ** lb)))}`;
curve.push(path_(d));
const pts = REPOS.map((p) => ({ ...p, x: gx(Math.log10(p.b)), y: gy(p.r) }));
pts.forEach((q) => curve.push(circle(q.x, q.y, 6)));
const bk = pts[0], wk = pts[5];
curve.push(dimLine(bk.x, bk.y + 20, wk.x, bk.y + 20));
curve.push(dimLine(wk.x + 30, wk.y, wk.x + 30, bk.y));
const ctext = [
  mono(GX0 + 20, gy(55), "r = 12 + 8 · log10(1 + bytes / 1024)", { size: 21, ls: 0.5 }),
  mono(GX0 + 20, gy(55) + 24, "bodies.js:12", { size: 14, ls: 1 }),
  mono(bk.x - 12, bk.y - 12, "book", { anchor: "end", size: 15 }),
  mono(wk.x - 10, wk.y - 14, "wiki", { anchor: "end", size: 15 }),
  mono((bk.x + wk.x) / 2, bk.y + 43, "× 68 the bytes", { anchor: "middle", size: 16 }),
  mono(wk.x + 44, (wk.y + bk.y) / 2 + 6, "× 1.44 the width", { size: 16 }),
];

// .git tags (keyed, accent) and the rule beside the tree
const git = [], gtext = [];
X.forEach((x) => {
  git.push(rect(x + 40, 196, 58, 26, 7));
  gtext.push(mono(x + 69, 214, ".git", { anchor: "middle", size: 16 }));
});
gtext.push(note(90, 112, "a .git entry marks a repository", { size: 23 }));
gtext.push(note(90, 142, "searched 3 levels down, at most 64 planets", { size: 23 }));

writePlate("planets", "Repositories become planets: width grows with the logarithm of bytes", { con, main, det, acc, lbl });
appendKeyed("planets", {
  git: { tone: "acc", w: 2.4, items: git, texts: gtext },
  planets: { tone: "main", items: planets, texts: ptext },
  globes: { tone: "det", items: globes },
  curve: { tone: "acc", w: 3, items: curve, texts: ctext },
});
