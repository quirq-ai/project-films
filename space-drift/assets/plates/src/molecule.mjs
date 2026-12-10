// molecule: A FOLDER IS A MOLECULE, A FILE IS AN ATOM. A diagram of the packing rule, not a
// real folder: a molecule's atoms and child molecules sit on concentric rings, largest first
// (public/bodies.js:115, :133, packRings :91 to :110); each atom bonds to at most 3 of its
// nearest siblings (bondsFor, :166 to :184, replayed here on the diagram's own positions); a
// subfolder is a smaller molecule in the same rings. On the right, an atom's radius
// (bodies.js:13) and its colour by kind of file (universe-core.js:18 to :24, the seven
// colours of constants.js:14, drawn as small swatches in the product's own colours), and a
// recent change tinting it toward white (light.js:23).
// Keyed groups: K-atoms, K-atom (the right column's atom), K-rings, K-largest, K-bonds, K-kind.
//
//   node assets/plates/src/molecule.mjs

import { W, H, line, circle, ellipse, path_, centreLine, folder, register, mono, note, writePlate, P, rand, arrowHead, hatchCircle, curveArrow, arrow } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const C = { x: 410, y: 500 };

// ---------------------------------------------------------------- the diagram's items, largest first
const RINGS = [
  { R: 100, items: [{ child: true, r: 34 }, { r: 28 }, { r: 26 }, { r: 25 }, { r: 24 }] },
  { R: 188, items: [22, 21, 20, 20, 19, 18, 17, 17, 16].map((r) => ({ r })) },
  { R: 262, items: [14, 14, 13, 13, 12, 12, 12, 11, 11, 10, 10, 10, 9, 9].map((r) => ({ r })) },
];
const atoms = [];
let child = null;
RINGS.forEach((ring, k) => {
  const n = ring.items.length, pitch = (Math.PI * 2) / n;
  ring.items.forEach((it, i) => {
    const a = -Math.PI / 2 + i * pitch + (rand(i + 1, k + 3) - 0.5) * pitch * 0.18 + k * 0.21;
    const p = { x: C.x + Math.cos(a) * ring.R, y: C.y + Math.sin(a) * ring.R, r: it.r, ring: k };
    if (it.child) child = p;
    else atoms.push(p);
  });
});
const cage = RINGS[2].R + 14 + 16;

// ---------------------------------------------------------------- construction and the cage
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));
con.push(centreLine(C.x - cage - 30, C.y, C.x + cage + 30, C.y));
con.push(centreLine(C.x, C.y - cage - 30, C.x, C.y + cage + 30));
main.push(circle(C.x, C.y, cage));
for (let i = 0; i < 48; i++) {
  const a = (i / 48) * Math.PI * 2, r1 = cage, r2 = cage + (i % 4 === 0 ? 12 : 6);
  det.push(path_(`M${P(C.x + Math.cos(a) * r1, C.y + Math.sin(a) * r1)}L${P(C.x + Math.cos(a) * r2, C.y + Math.sin(a) * r2)}`));
}
main.push(circle(C.x, C.y, 5));
// the folder it comes from
main.push(folder(96, 112, 64, 46));
det.push(line(106, 140, 150, 140));
main.push(curveArrow(170, 136, 260, 120, 248, 228, 12));
lbl.push(note(96, 192, "a folder", { size: 24 }));
lbl.push(mono(C.x + cage * 0.72 + 16, C.y - cage * 0.72 - 12, "its cage, sized to fit", { size: 16, ls: 1 }));

// ---------------------------------------------------------------- keyed: rings, atoms, child molecule
const rings = RINGS.map((ring) => circle(C.x, C.y, ring.R));
const atomEls = atoms.map((p) => circle(p.x, p.y, p.r));
const kids = [circle(child.x, child.y, child.r)];
const kidAtoms = [];
for (let i = 0; i < 5; i++) {
  const a = -Math.PI / 2 + (i / 5) * Math.PI * 2;
  const q = { x: child.x + Math.cos(a) * 17, y: child.y + Math.sin(a) * 17, r: [7, 6.5, 6, 5.5, 5][i] };
  kidAtoms.push(q);
  kids.push(circle(q.x, q.y, q.r));
}
const atomText = [mono(C.x, C.y - 42, "subfolder", { anchor: "middle", size: 15, ls: 1 })];

// ---------------------------------------------------------------- keyed: largest first (accent)
// the radial arrow runs where it clears the atoms best, in the lower left
const clear = (t) => {
  const vx = Math.cos(t), vy = Math.sin(t);
  return Math.min(...[...atoms, child].map((p) => {
    const u = (p.x - C.x) * vx + (p.y - C.y) * vy;
    return u < 0 ? Infinity : Math.abs((p.x - C.x) * vy - (p.y - C.y) * vx) - p.r;
  }));
};
let ang = Math.PI * 0.62;
for (let t = Math.PI * 0.6; t <= Math.PI * 0.9; t += 0.005) if (clear(t) > clear(ang)) ang = t;
const ux = Math.cos(ang), uy = Math.sin(ang);
const big = [];
big.push(path_(`M${P(C.x, C.y)}L${P(C.x + ux * (cage + 4), C.y + uy * (cage + 4))}` + arrowHead(C.x + ux * (cage + 4), C.y + uy * (cage + 4), ang, 12)));
RINGS.forEach((ring) => {
  const x = C.x + ux * ring.R, y = C.y + uy * ring.R;
  big.push(path_(`M${P(x - uy * 9, y + ux * 9)}L${P(x + uy * 9, y - ux * 9)}`));
});
// each ring's number goes beside its tick, on whichever side is clearer of the atoms
const roomAt = (x, y) => Math.min(...[...atoms, child].map((p) => Math.hypot(p.x - x, p.y - y) - p.r));
const bigText = RINGS.map((ring, i) => {
  const px = C.x + ux * ring.R, py = C.y + uy * ring.R;
  let best = null;
  for (const sgn of [1, -1]) for (const d of [22, 26, 30, 34]) {
    const x = px + sgn * uy * d, y = py - sgn * ux * d, room = roomAt(x, y);
    if (!best || room > best.room) best = { x, y, room };
  }
  return mono(best.x, best.y + 7, String(i + 1), { anchor: "middle", size: 20 });
});
bigText.push(note(60, 812, "largest first, ring by ring", { size: 24 }));
bigText.push(mono(60, 838, "bodies.js:115 · :133", { size: 14, ls: 1 }));

// ---------------------------------------------------------------- keyed: bonds (the app's rule on these positions)
const bonds = [];
{
  const MAX = 3, cand = new Map();
  atoms.forEach((a, i) => {
    const near = atoms.map((b, j) => ({ j, d: (a.x - b.x) ** 2 + (a.y - b.y) ** 2 })).filter((q) => q.j !== i).sort((p, q) => p.d - q.d || p.j - q.j).slice(0, MAX);
    near.forEach((q) => { const key = [Math.min(i, q.j), Math.max(i, q.j)].join(","); cand.set(key, { i: Math.min(i, q.j), j: Math.max(i, q.j), d: q.d }); });
  });
  const deg = new Map();
  [...cand.values()].sort((p, q) => p.d - q.d || p.i - q.i || p.j - q.j).forEach(({ i, j }) => {
    if ((deg.get(i) ?? 0) >= MAX || (deg.get(j) ?? 0) >= MAX) return;
    deg.set(i, (deg.get(i) ?? 0) + 1); deg.set(j, (deg.get(j) ?? 0) + 1);
    const a = atoms[i], b = atoms[j], L = Math.hypot(b.x - a.x, b.y - a.y), dx = (b.x - a.x) / L, dy = (b.y - a.y) / L;
    bonds.push(path_(`M${P(a.x + dx * (a.r + 3), a.y + dy * (a.r + 3))}L${P(b.x - dx * (b.r + 3), b.y - dy * (b.r + 3))}`));
  });
}
const bondText = [
  mono(C.x + cage * 0.78 + 14, C.y + cage * 0.62 + 10, "up to 3 bonds per atom,", { size: 16, ls: 1 }),
  mono(C.x + cage * 0.78 + 14, C.y + cage * 0.62 + 32, "to its nearest siblings", { size: 16, ls: 1 }),
];

// ---------------------------------------------------------------- the right column: an atom
const AX = 1000, AY = 210;
const atomR = [circle(AX, AY, 54), ellipse(AX, AY, 54, 20), circle(AX, AY, 9)];
const atomDet = hatchCircle(AX, AY, 54, 9, -40);
const atomRText = [
  mono(930, 112, "AN ATOM IS A FILE", { size: 19, ls: 4 }),
  mono(1080, 202, "r = 0.9 + 0.24 · log10(1 + bytes)", { size: 20, ls: 0.5 }),
  mono(1080, 230, "from 0.9 to 2.7 · bodies.js:13", { size: 14, ls: 1 }),
];

// ---------------------------------------------------------------- keyed: colour by kind
const KINDS = [
  ["source", "#68e4ef", "js ts py rs go css sh"],
  ["markup", "#ffad9b", "md html txt, README"],
  ["data", "#c4a5ff", "json csv yaml toml log"],
  ["image", "#f29bd3", "png jpg svg webp"],
  ["media", "#77b9ff", "pdf mp3 mp4 webm"],
  ["binary", "#aab8ff", "zip wasm docx jar"],
  ["other", "#d0d6e6", "anything else"],
];
const kind = [], kindText = [];
kindText.push(mono(930, 330, "ITS COLOUR IS ITS KIND", { size: 19, ls: 4 }));
KINDS.forEach(([name, hex, ext], i) => {
  const y = 378 + i * 50;
  kind.push(circle(948, y - 6, 14));
  kindText.push(`<circle class="sw" cx="948" cy="${y - 6}" r="12.5" fill="${hex}"/>`);
  kindText.push(mono(980, y, name, { size: 20, ls: 1 }));
  kindText.push(mono(1120, y, ext, { size: 16, ls: 0.5 }));
});
kindText.push(mono(930, 750, "universe-core.js:18 · constants.js:14", { size: 14, ls: 1 }));
// a change tints it toward white
kind.push(circle(948, 806, 14));
kind.push(circle(1030, 806, 14));
kind.push(arrow(970, 806, 1008, 806, 9));
kindText.push(`<circle class="sw" cx="948" cy="806" r="12.5" fill="#68e4ef"/>`);
kindText.push(`<circle class="sw" cx="1030" cy="806" r="12.5" fill="#e6f5ff"/>`);
kindText.push(mono(1062, 801, "changed lately: toward white,", { size: 16, ls: 0.5 }));
kindText.push(mono(1062, 823, "fading with a 72 h half-life · light.js:23", { size: 16, ls: 0.5 }));

writePlate("molecule", "A folder is a molecule, a file is an atom: rings, bonds and colour by kind", { con, main, det, acc, lbl });
appendKeyed("molecule", {
  rings: { tone: "con", w: 1.4, items: rings },
  atoms: { tone: "main", w: 2.2, items: [...atomEls, ...kids], texts: atomText },
  atom: { tone: "main", w: 2.2, items: [...atomR, atomDet], texts: atomRText },
  largest: { tone: "acc", w: 3, items: big, texts: bigText },
  bonds: { tone: "det", w: 1.8, items: bonds, texts: bondText },
  kind: { tone: "main", w: 1.6, items: kind, texts: kindText },
});
