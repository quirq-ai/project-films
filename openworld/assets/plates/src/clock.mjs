// clock: FIG. 4, the game's day as a 24-hour dial (scripts/day_night.gd). Noon at the top,
// midnight at the bottom, time running clockwise; the horizontal diameter is the horizon. The
// sun is up from 06:00 to 18:00 (elevation = sin((hour - 6) / 12 × π), :39-40); night, when
// the crickets come out inland, is after 19:18 and before 05:48 (:30-31; ambience.gd:35-40).
// One day takes 24 real minutes (:8, :26); the game starts at 16:30 (:7).
//
// Keyed groups (scene 08): hand (16:30, turned once on "turns"), dusk (sunset, the moon),
// night (the cricket hours, accent).
//
//   node assets/plates/src/clock.mjs

import { line, circle, path_, mono, note, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

export const CX = 820, CY = 500;
const ang = (h) => ((h - 12) / 24) * Math.PI * 2; // clockwise from the top
const at = (h, r) => [CX + r * Math.sin(ang(h)), CY - r * Math.cos(ang(h))];
const arc = (h0, h1, r) => {
  // clockwise from h0 to h1 (h1 may be past 24)
  const [x0, y0] = at(h0, r), [x1, y1] = at(h1, r);
  const large = h1 - h0 > 12 ? 1 : 0;
  return path_(`M${P(x0, y0)}A${r} ${r} 0 ${large} 1 ${P(x1, y1)}`);
};

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- the dial
con.push(circle(CX, CY, 372));
con.push(circle(CX, CY, 292));
for (let h = 0; h < 24; h++) {
  const major = h % 6 === 0;
  const [x0, y0] = at(h, major ? 300 : 318), [x1, y1] = at(h, major ? 364 : 346);
  (major ? det : con).push(line(x0, y0, x1, y1));
}
for (let q = 0; q < 96; q++) if (q % 4) {
  const [x0, y0] = at(q / 4, 332), [x1, y1] = at(q / 4, 340);
  con.push(line(x0, y0, x1, y1));
}
for (const h of [0, 3, 6, 9, 12, 15, 18, 21]) {
  const [x, y] = at(h, 410);
  const major = h % 6 === 0;
  lbl.push(mono(x, y + 7, `${String(h).padStart(2, "0")}:00`, { size: major ? 20 : 16, ls: 1, anchor: "middle" }));
}
// the horizon
det.push(line(CX - 292, CY, CX + 292, CY));
lbl.push(mono(CX - 280, CY - 12, "HORIZON", { size: 15, ls: 3 }));

// the sun's day: up from 06:00 to 18:00, an arc over the top
main.push(arc(6, 12, 336), arc(12, 18, 336));
// the sun near noon, the moon near midnight
const [sx, sy] = at(12, 216);
det.push(circle(sx, sy, 20));
for (let i = 0; i < 12; i++) {
  const a = (i / 12) * Math.PI * 2;
  det.push(line(sx + 28 * Math.cos(a), sy + 28 * Math.sin(a), sx + 38 * Math.cos(a), sy + 38 * Math.sin(a)));
}
lbl.push(mono(sx, sy + 70, "SUN UP 06:00 TO 18:00", { size: 15, ls: 2, anchor: "middle" }));

writePlate("clock", "The day: 24 real minutes, sun up 06:00 to 18:00, night 19:18 to 05:48", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed
const [hx, hy] = at(16.5, 300);
const hand = {
  items: [line(CX, CY, hx, hy), circle(CX, CY, 9), circle(hx, hy, 7)],
  texts: [mono(hx + 24, hy + 6, "START 16:30", { size: 17, ls: 2 })],
};
const [mx, my] = at(0, 216);
const [ux, uy] = at(18, 336);
const dusk = {
  items: [
    path_(`M${P(mx + 4, my - 26)}A26 26 0 0 0 ${P(mx + 4, my + 26)}A15 26 0 0 1 ${P(mx + 4, my - 26)}`),
    line(ux - 14, uy, ux + 14, uy),
    circle(ux, uy, 6),
  ],
  texts: [
    mono(ux + 40, uy + 30, "SUNSET", { size: 17, ls: 2 }),
    mono(mx, my - 52, "A DIM MOON", { size: 15, ls: 2, anchor: "middle" }),
  ],
};
const [n0x, n0y] = at(19.3, 380), [n1x, n1y] = at(29.8, 380);
const [t0x, t0y] = at(19.3, 396), [t1x, t1y] = at(5.8, 396);
const night = {
  items: [arc(19.3, 29.8, 362), line(...at(19.3, 350), ...at(19.3, 378)), line(...at(5.8, 350), ...at(5.8, 378))],
  texts: [
    mono(t0x + 18, t0y + 8, "19:18", { size: 18, ls: 1 }),
    mono(t1x - 18, t1y + 40, "05:48", { size: 18, ls: 1, anchor: "end" }),
    note(CX + 372, CY + 372, "night: crickets, inland", { size: 30 }),
  ],
};
appendKeyed("clock", {
  hand: { tone: "main", w: 2.6, ...hand },
  dusk: { tone: "det", w: 1.8, ...dusk },
  night: { tone: "acc", w: 4, ...night },
});
