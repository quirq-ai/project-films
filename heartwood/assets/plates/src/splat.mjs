// splat: A GAUSSIAN SPLAT. Left, one splat: a soft ellipse with its centre (position), its
// axes (size, scale on three axes), its tilt (rotation) and its colour and opacity, over a
// cross-section of its Gaussian falloff. Right, the tree drawn as many small splats.
// The film shows this plate at 1:1 with its top 30 units above the frame, so the drawing
// lives in y 230 to 905. The parts the narrator names are keyed groups (keyed.mjs), drawn
// by scene 04 on their words.
//
//   node assets/plates/src/splat.mjs

import { line, path_, centreLine, curveArrow, arrowHead, leader, mono, note, display, rand, P, r1, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const K = {}; // keyed groups: { key: { w, items } }
const key = (k, w, ...items) => ((K[k] ??= { w, items: [] }).items.push(...items.map((x) => x.replace("<text ", '<text stroke="none" '))));

/** An ellipse turned by deg degrees, as one path. */
const rotE = (cx, cy, rx, ry, deg) => {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  const x1 = cx + rx * c, y1 = cy + rx * s, x2 = cx - rx * c, y2 = cy - rx * s;
  return path_(`M${P(x1, y1)}A${r1(rx)} ${r1(ry)} ${r1(deg)} 1 1 ${P(x2, y2)}A${r1(rx)} ${r1(ry)} ${r1(deg)} 1 1 ${P(x1, y1)}`);
};

// ---------------------------------------------------------------- one splat
const CX = 430, CY = 520, TH = -24, RX = 300, RY = 140;
const t = (TH * Math.PI) / 180, ux = Math.cos(t), uy = Math.sin(t); // major axis
const vx = -uy, vy = ux; // minor axis
con.push(centreLine(CX - ux * RX * 1.22, CY - uy * RX * 1.22, CX + ux * RX * 1.22, CY + uy * RX * 1.22));
con.push(centreLine(CX - vx * RY * 1.5, CY - vy * RY * 1.5, CX + vx * RY * 1.5, CY + vy * RY * 1.5));
con.push(line(CX, CY, CX + 250, CY)); // the level the tilt is measured from
main.push(rotE(CX, CY, RX, RY, TH)); // the 3 sigma contour
det.push(rotE(CX, CY, RX * 0.67, RY * 0.67, TH));
det.push(rotE(CX, CY, RX * 0.34, RY * 0.34, TH));
// a light stipple inside the core, denser towards the centre
for (let i = 0; i < 70; i++) {
  const r = Math.sqrt(rand(i, 3)) * 0.62, a = rand(i, 7) * Math.PI * 2;
  const px = CX + (Math.cos(a) * r * RX) * ux + (Math.sin(a) * r * RY) * vx;
  const py = CY + (Math.cos(a) * r * RX) * uy + (Math.sin(a) * r * RY) * vy;
  det.push(path_(`M${P(px - 2, py)}L${P(px + 2, py)}`));
}
lbl.push(note(CX, 262, "one splat", { anchor: "middle", size: 30 }));

// position: the centre
key("pos", 3, path_(`M${P(CX - 18, CY)}L${P(CX + 18, CY)}M${P(CX, CY - 18)}L${P(CX, CY + 18)}`), `<circle cx="${CX}" cy="${CY}" r="8"/>`);
const [ldPos, lxPos, lyPos] = leader(CX + 6, CY + 6, 590, 612, 40);
key("pos", 3, ldPos, mono(lxPos, lyPos, "POSITION", { size: 24, ls: 4 }));

// size: the axes, out to the contour (the third axis points out of the page)
const aMaj = [CX + ux * RX, CY + uy * RX], aMin = [CX - vx * RY, CY - vy * RY];
key("size", 3,
  path_(`M${P(CX, CY)}L${P(...aMaj)}${arrowHead(aMaj[0], aMaj[1], t, 13)}`),
  path_(`M${P(CX, CY)}L${P(...aMin)}${arrowHead(aMin[0], aMin[1], Math.atan2(-vy, -vx), 13)}`));
const [ldSize, lxSize, lySize] = leader(aMin[0] - 4, aMin[1] - 6, 352, 322, 30);
key("size", 3, ldSize, mono(lxSize, lySize, "SIZE ON 3 AXES", { size: 24, ls: 4, anchor: "end" }));

// tilt: the angle from the level to the long axis
const TR = 205;
const arc = `M${P(CX + TR, CY)}A${TR} ${TR} 0 0 0 ${P(CX + TR * ux, CY + TR * uy)}`;
key("tilt", 3, path_(arc + arrowHead(CX + TR * ux, CY + TR * uy, t - Math.PI / 2, 12)));
const tm = t / 2;
const [ldTilt, lxTilt, lyTilt] = leader(CX + TR * Math.cos(tm), CY + TR * Math.sin(tm), 700, 470, 34);
key("tilt", 3, ldTilt, mono(lxTilt, lyTilt, "TILT", { size: 24, ls: 4 }));

// colour and opacity: picked from the body of the splat
const [ldCol, lxCol, lyCol] = leader(CX + 40, CY - 70, 520, 300, 40);
key("colour", 3, ldCol, mono(lxCol, lyCol, "COLOUR + OPACITY", { size: 24, ls: 4 }));

// the falloff: a cross-section through the splat is a Gaussian
const BY = 860, BH = 100, SIG = 88;
con.push(line(160, BY, 700, BY));
let bell = "";
for (let x = 170; x <= 690; x += 6) bell += `${bell ? "L" : "M"}${P(x, BY - BH * Math.exp(-((x - CX) ** 2) / (2 * SIG * SIG)))}`;
main.push(path_(bell));
for (const k of [-2, -1, 1, 2]) det.push(line(CX + k * SIG, BY - 6, CX + k * SIG, BY + 6));
con.push(centreLine(CX, BY + 8, CX, BY - BH - 18));
key("soft", 2, mono(CX, 897, "A GAUSSIAN FALLOFF", { size: 22, ls: 4, anchor: "middle" }));

// ---------------------------------------------------------------- the tree, as many small splats
const TX = 1090, GY = 896;
con.push(line(875, GY, 1340, GY));
const sp = (x, y, rx, ry, deg) => key("grove", 1.5, rotE(x, y, rx, ry, deg)); // drawn by the scene on "Millions"
// trunk: tall splats standing up the stem
for (let i = 0; i < 16; i++) {
  const y = GY - 18 - i * 19, w = 1 - i / 26;
  sp(TX + Math.sin(i * 0.7) * 6 + (rand(i, 11) - 0.5) * 14, y, 26 * w, 11 + 4 * rand(i, 12), 80 + (rand(i, 13) - 0.5) * 20);
  if (i < 9) sp(TX - 22 * w + (rand(i, 14) - 0.5) * 8, y - 8, 20 * w, 8, 86);
  if (i < 9) sp(TX + 22 * w + (rand(i, 15) - 0.5) * 8, y + 6, 20 * w, 8, 94);
}
// limbs: splats lying along each branch
const limbs = [[TX, 600, 900, 470], [TX, 590, 1300, 455], [TX, 560, 1120, 330], [TX, 640, 950, 590], [TX, 630, 1260, 600]];
limbs.forEach(([x1, y1, x2, y2], b) => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  for (let i = 0; i < 9; i++) {
    const f = i / 8;
    sp(x1 + (x2 - x1) * f + (rand(i, 20 + b) - 0.5) * 10, y1 + (y2 - y1) * f + (rand(i, 30 + b) - 0.5) * 10, 18 - 6 * f, 6, a + (rand(i, 40 + b) - 0.5) * 24);
  }
});
// crown: a cloud of small flat splats at every angle
for (let i = 0; i < 96; i++) {
  const r = Math.sqrt(rand(i, 51)), a = rand(i, 52) * Math.PI * 2;
  const x = 1100 + Math.cos(a) * r * 225, y = 425 + Math.sin(a) * r * 128;
  sp(x, y, 10 + 18 * rand(i, 53), 5 + 6 * rand(i, 54), rand(i, 55) * 180);
}
// a few on the ground round the foot of the trunk
for (let i = 0; i < 10; i++) sp(TX - 150 + i * 32 + (rand(i, 61) - 0.5) * 12, GY - 6 - rand(i, 62) * 8, 14 + 8 * rand(i, 63), 4, (rand(i, 64) - 0.5) * 16);

// many, blended
key("many", 3.4, curveArrow(712, 560, 790, 518, 858, 556, 14), display(1352, 690, "5.9", { size: 128 }), mono(1356, 756, "MILLION SPLATS", { size: 22, ls: 4 }));
key("tree", 2, note(1100, 250, "blended, they make the tree", { anchor: "middle", size: 30 }));

writePlate("splat", "A Gaussian splat: position, size on three axes, tilt, colour and opacity; millions make the tree", { con, main, det, acc, lbl });
appendKeyed("splat", K);
