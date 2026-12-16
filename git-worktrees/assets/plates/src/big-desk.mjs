// big-desk: THE SAME TABLE, SEEN FROM CLOSER. Its top comes down towards us, so that the one set
// of papers (the files), the one tray and the one sign lie on it at a size to read.
//
//   node assets/plates/src/big-desk.mjs

import { CX, FILE, JOBS, LEFT, RIGHT, TOP } from "./stage-geo.mjs";
import { P, circle, cls, line, mono, part, path_, plate, poly, rand, rect, table, tray, writeStage } from "./stage.mjs";

const top = { back: TOP.back, front: 690, slab: 16 }, FOOT = 876;

// ---- five sheets in a cascade, login.js in front; each shows its name on its upper edge
const SW = 244, SD = 96, SK = 34, DX = 25, DY = 35;
const sheet = (i, file) => {
  const x = 172 + i * DX, y = 676 - i * DY, at = (t) => x + SK * t; // t: how far up the sheet
  const d = i ? [] : [0.5, 0.3, 0.1].map((t, r) => path_(`M${P(at(t) + 16, y - SD * t)}L${P(at(t) + [190, 214, 128][r], y - SD * t)}`));
  return part({
    m: [cls("f", poly([[x, y], [x + SW, y], [x + SW + SK, y - SD], [x + SK, y - SD]]))],
    d,
    t: [mono(at(0.78) + 12, y - SD + 25, file, { size: 21, ls: 0, weight: 600 })],
    w: 2.3,
  });
};
const papers = JOBS.map((j, i) => sheet(i, FILE[j])).reverse();

// ---- the sign, at its real use: a name to be read by everyone
const X = 1128, Y = 668, BW = 392, BH = 114, BT = 480, p = 40, q = 9;
const post = part({
  m: [
    cls("f", path_(`M${P(X - 62, Y)}Q${P(X - 54, Y - 20)} ${P(X - 13, Y - 22)}L${P(X + 13, Y - 22)}Q${P(X + 54, Y - 20)} ${P(X + 62, Y)}Z`)),
    cls("f", rect(X - 7, BT - 18, 14, Y - 22 - BT + 18)),
    cls("f", circle(X, BT - 27, 10)),
  ],
  d: [path_([0, 1, 2, 3, 4].map((i) => `M${P(X + 18 + i * 8, Y - 16 + i * 2)}l-5,${12 - i * 2}`).join(""))],
});
const L = X - BW / 2, R = X + BW / 2;
const board = part({
  m: [cls("f", poly([[L, BT], [R - p, BT], [R, BT + BH / 2], [R - p, BT + BH], [L, BT + BH]]))],
  d: [poly([[L + q, BT + q], [R - p - q * 0.6, BT + q], [R - q * 1.7, BT + BH / 2], [R - p - q * 0.6, BT + BH - q], [L + q, BT + BH - q]]), circle(L + 22, BT + BH / 2, 3.4)],
  t: ["main", ...JOBS].map((n) => mono(X - 12, BT + BH / 2 + 21, n, { anchor: "middle", size: 60, ls: 0, weight: 600 }).replace("<text ", `<text data-name="${n}" `)),
  w: 2.5,
});

writeStage("big-desk", "One folder is one desk: one set of papers, one tray, one sign", {
  table: table(LEFT, RIGHT, [LEFT + 96, RIGHT - 96], { inset: 26, splay: 34, seed: 4, top, floor: FOOT }),
  ground: part({ d: [line(LEFT + 40, FOOT, LEFT + 152, FOOT), line(RIGHT - 152, FOOT, RIGHT - 40, FOOT)] }),
  papers,
  tray: tray(626, 664, 5.1),
  post,
  board,
  folder: plate(CX[2], top.front + top.slab, "shop/", { w: 138, h: 37, size: 25, hook: 9 }),
});
void rand;
