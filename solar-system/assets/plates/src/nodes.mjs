// nodes: THE TILT. A side view, not to scale, of three new moons: the Sun's edge at left,
// the Earth at right, the Moon between them. The Moon's orbit is tilted about 5.1° to the
// Sun's path (the app draws it at 5.145°, solar-system.tsx:207 to :246; its main latitude
// term is 5.128°, ephemeris.ts:51), so at most new moons the Moon sits above or below that
// path and its shadow passes over or under the Earth. Only when a new moon falls near a node,
// where the two paths cross, does the shadow land. The accent is that shadow. The nodes
// drift round in 18.6 years (ephemeris.ts:59 to :62). Tilt drawn larger than life.
//
//   node assets/plates/src/nodes.mjs

import { line, circle, ellipse, path_, centreLine, mono, note, writePlate, hatchCircle, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const tilt = { tone: "det", items: [], texts: [] };
const r1 = { tone: "det", w: 2.2, items: [], texts: [] };
const r2 = { tone: "det", w: 2.2, items: [], texts: [] };
const r3 = { tone: "acc", items: [], texts: [] };

const SUN = { x: -460, r: 680 }; // a large limb at the left, centred on the middle row
const EX = 1310, ER = 26, MR = 10, MA = 190, TILT = 12; // Earth x, radii, orbit half-axis, drawn tilt
const ROWS = [
  { y: 222, s: +1, title: "1 · ABOVE", line: "the shadow passes over the Earth", key: r1 },
  { y: 480, s: -1, title: "2 · BELOW", line: "the shadow passes under the Earth", key: r2 },
  { y: 738, s: 0, title: "3 · AT A NODE", line: "the shadow lands", key: r3 },
];

// the Sun's edge, with short rays
{
  const yc = 480;
  let d = "";
  for (let y = 112; y <= 904; y += 8) {
    const x = SUN.x + Math.sqrt(SUN.r * SUN.r - (y - yc) * (y - yc));
    d += (y === 112 ? "M" : "L") + P(x, y);
  }
  main.push(path_(d));
  for (let y = 132; y <= 884; y += 34) {
    const dx = Math.sqrt(SUN.r * SUN.r - (y - yc) * (y - yc)), ux = dx / SUN.r, uy = (y - yc) / SUN.r;
    const x = SUN.x + dx;
    det.push(line(x + ux * 10, y + uy * 10, x + ux * 26, y + uy * 26));
  }
  lbl.push(mono(36, 470, "SUN", { size: 22, ls: 4 }));
}

for (const R of ROWS) {
  const { y, s } = R;
  const limbX = SUN.x + Math.sqrt(SUN.r * SUN.r - (y - 480) * (y - 480));
  // the Sun's path (the ecliptic), edge on
  con.push(centreLine(limbX + 30, y, 1570, y));
  // Earth
  main.push(circle(EX, y, ER));
  det.push(path_(`M${P(EX, y - ER)}A${ER} ${ER} 0 0 1 ${P(EX, y + ER)}`)); // night side
  // the Moon's orbit: tilted for rows 1 and 2, seen open for the node row
  const rot = s * TILT, a = (rot * Math.PI) / 180;
  if (s) main.push(`<ellipse cx="${EX}" cy="${y}" rx="${MA}" ry="16" transform="rotate(${rot} ${EX} ${y})"/>`);
  else main.push(ellipse(EX, y, MA, 34));
  // the Moon at new moon: the orbit's near end, toward the Sun
  const mx = EX - MA * Math.cos(a), my = y - MA * Math.sin(a);
  main.push(circle(mx, my, MR));
  det.push(hatchCircle(mx + 3, my, MR - 2, 3.2, -45));
  // the shadow: a cone from the Moon along the line from the Sun's centre through the Moon
  const slope = (my - y) / (mx - SUN.x), L = EX + 46 - mx;
  const tip = [mx + L, my + slope * L];
  const cone = path_(`M${P(mx + 4, my - MR + 1)}L${P(tip[0], tip[1] - 2)}M${P(mx + 4, my + MR - 1)}L${P(tip[0], tip[1] + 2)}`);
  R.key.items.push(cone);
  if (!s) {
    // where it lands: a spot on the day side
    R.key.items.push(`<ellipse cx="${EX - ER + 6}" cy="${y}" rx="5" ry="9"/>`);
  }
  lbl.push(mono(300, y - 96, R.title, { size: 22, ls: 4 }));
  R.key.texts.push(note(300, y - 58, R.line, { size: 28 }));
}

// the tilt, measured at the Earth on row 1
{
  const y = ROWS[0].y, a = (TILT * Math.PI) / 180, r = 262;
  tilt.items.push(line(EX - 300 * Math.cos(a), y - 300 * Math.sin(a), EX - MA * Math.cos(a) - 14, y - MA * Math.sin(a) - 3));
  let d = "";
  for (let k = 0; k <= 12; k++) {
    const t = Math.PI + (a * k) / 12;
    d += (k ? "L" : "M") + P(EX + r * Math.cos(t), y + r * Math.sin(t));
  }
  tilt.items.push(path_(d));
  tilt.texts.push(mono(EX - r - 14, y - 12, "5.1°", { anchor: "end", size: 24, ls: 1 }));
  lbl.push(mono(1570, y - 16, "THE SUN'S PATH", { anchor: "end", size: 16, ls: 3 }));
}
// the node: where the Moon's path crosses the Sun's
{
  const y = ROWS[2].y;
  r3.texts.push(mono(EX - MA, y + 62, "NODE", { anchor: "middle", size: 18, ls: 3 }));
  r3.items.push(line(EX - MA, y + 16, EX - MA, y + 42));
}

lbl.push(note(1570, 906, "Not to scale; the tilt is drawn larger. The nodes drift round in 18.6 years.", { anchor: "end", size: 22 }));

writePlate("nodes", "The Moon's tilted orbit: new moons above or below the Sun's path miss; at a node the shadow lands", { con, main, det, acc, lbl });
appendKeyed("nodes", { tilt, r1, r2, r3 });
