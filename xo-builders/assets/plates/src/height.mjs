// height: CHANGES LEAVE A VISIBLE SHAPE. One section, drawn three times as an isometric block
// like the app's buildings: at its starting height, after a commit adds lines (it builds up)
// and after one removes lines (it comes down). The rule is the app's own guide ("Reading the
// factory", 02): height estimates code volume from starting file sizes and net lines changed;
// added work builds up, removed work comes down; activity is not quality or productivity.
// The heights here are illustrative, not measured. The three blocks engrave first; the growth
// (K-add), the loss (K-rem) and the note (K-not) are keyed groups drawn on their words.
//
//   node assets/plates/src/height.mjs

import { W, H, line, centreLine, dimLine, hatch, register, mono, note, writePlate, P, path_, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

const BASE = 690, A = 122, B = 70;
// an isometric block: base centre (cx, BASE), height h; visible faces as one path each
const pts = (cx, h) => ({
  L: [cx - A, BASE - h], F: [cx, BASE + B - h], R: [cx + A, BASE - h], K: [cx, BASE - B - h],
});
const poly = (a) => path_(`M${a.map(([x, y]) => P(x, y)).join("L")}Z`);
function block(cx, h) {
  const t = pts(cx, h), b = pts(cx, 0);
  return [
    poly([t.L, t.F, b.F, b.L]), // left face
    poly([t.F, t.R, b.R, b.F]), // right face
    poly([t.L, t.F, t.R, t.K]), // top
  ];
}
function floors(cx, h, every = 34) {
  const out = [];
  for (let y = every; y < h - 8; y += every) {
    const b = pts(cx, y);
    out.push(path_(`M${P(...b.L)}L${P(...b.F)}L${P(...b.R)}`));
  }
  return out;
}
const ground = (cx) => {
  const g = pts(cx, 0), s = 1.32;
  return path_(`M${P(cx - A * s, BASE)}L${P(cx, BASE + B * s)}L${P(cx + A * s, BASE)}L${P(cx, BASE - B * s)}Z`);
};

const C = [330, 790, 1240];
const H0 = 150, H1 = 270, H2 = 205;

// ---------------------------------------------------------------- construction
for (const cx of C) con.push(ground(cx));
for (const cx of C) con.push(centreLine(cx, BASE + 110, cx, 300));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the three states
main.push(...block(C[0], H0));
main.push(...block(C[1], H1));
main.push(...block(C[2], H2));
det.push(...floors(C[0], H0), ...floors(C[1], H1), ...floors(C[2], H2));
// commit to commit, along the ground between the blocks
for (let i = 0; i < 2; i++) det.push(path_(`M${P(C[i] + 165, BASE)}L${P(C[i + 1] - 165, BASE)}` + arrowHead(C[i + 1] - 165, BASE, 0, 12)));

// ---------------------------------------------------------------- L-acc: height is volume
acc.push(dimLine(C[0] - A - 34, BASE, C[0] - A - 34, BASE - H0));

// ---------------------------------------------------------------- labels
lbl.push(mono(C[0], BASE + 150, "STARTING FILE SIZES", { anchor: "middle", size: 19, ls: 3 }));
lbl.push(mono(C[1], BASE + 150, "LINES ADDED", { anchor: "middle", size: 19, ls: 3 }));
lbl.push(mono(C[2], BASE + 150, "LINES REMOVED", { anchor: "middle", size: 19, ls: 3 }));
lbl.push(mono(C[0] - A - 50, BASE - H0 / 2 - 8, "HEIGHT", { anchor: "end", size: 19, ls: 3 }));
lbl.push(note(C[0] - A - 50, BASE - H0 / 2 + 24, "code volume", { anchor: "end", size: 26 }));
lbl.push(mono((C[0] + C[1]) / 2, BASE - 16, "COMMIT", { anchor: "middle", size: 16, ls: 3 }));
lbl.push(mono((C[1] + C[2]) / 2, BASE - 16, "COMMIT", { anchor: "middle", size: 16, ls: 3 }));

writePlate("height", "Changes leave a visible shape: added work builds up, removed work comes down", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed: the growth, the loss, the note
const t0 = pts(C[1], H0), t1 = pts(C[1], H1);
const add = [
  hatch(C[1] - A, BASE - H1 - B, 2 * A, H1 - H0 + 2 * B, 11, -40).replace("<path", `<path clip-path="url(#hclip-add)"`),
  path_(`M${P(...t0.L)}L${P(...t0.F)}L${P(...t0.R)}`),
  path_(`M${P(C[1] + A + 30, BASE - H0)}L${P(C[1] + A + 30, BASE - H1)}` + arrowHead(C[1] + A + 30, BASE - H1, -Math.PI / 2, 12)),
  note(C[1] + A + 48, BASE - (H0 + H1) / 2 + 8, "builds up", { size: 28 }),
];
const g0 = pts(C[2], H1), g2 = pts(C[2], H2);
// the part that came down, as a dashed outline (short subpaths, so it draws on dash by dash)
function dashed(points, on = 9, off = 7) {
  let d = "";
  for (let i = 1; i < points.length; i++) {
    const [x1, y1] = points[i - 1], [x2, y2] = points[i];
    const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
    for (let t = 0; t < L; t += on + off) {
      const e = Math.min(t + on, L);
      d += `M${P(x1 + ux * t, y1 + uy * t)}L${P(x1 + ux * e, y1 + uy * e)}`;
    }
  }
  return path_(d);
}
const rem = [
  dashed([g2.L, g0.L, g0.K, g0.R, g2.R]),
  dashed([g0.L, g0.F, g0.R]),
  dashed([g0.F, g2.F]),
  path_(`M${P(C[2] + A + 30, BASE - H1)}L${P(C[2] + A + 30, BASE - H2)}` + arrowHead(C[2] + A + 30, BASE - H2, Math.PI / 2, 12)),
  note(C[2] + A + 48, BASE - (H1 + H2) / 2 + 8, "comes down", { size: 28 }),
];
const not = [
  line(1040, 176, 1520, 176),
  note(1040, 160, "how much changed, not how good it is", { size: 27 }),
  mono(1520, 210, "NOT QUALITY · NOT PRODUCTIVITY", { anchor: "end", size: 16, ls: 3 }),
];
appendKeyed("height", { add: { w: 2.2, items: add }, rem: { w: 2.2, items: rem }, not: { w: 1.6, items: not } });

// the hatch of the growth is clipped to the added part of the left and right faces
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
{
  const f = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "height.svg");
  const a = pts(C[1], H0), b = pts(C[1], H1);
  const clip = `<defs><clipPath id="hclip-add"><path d="M${P(...b.L)}L${P(...b.F)}L${P(...b.R)}L${P(...a.R)}L${P(...a.F)}L${P(...a.L)}Z"/></clipPath></defs>`;
  fs.writeFileSync(f, fs.readFileSync(f, "utf8").replace(/(<svg[^>]*>)/, `$1\n${clip}`));
}
