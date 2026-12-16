// The sundial, for both of its sizes: small on the keep, and large when the film goes up to it.
// d = { x, y, R }: the foot of the rod, and the length of an hour line.
import { P, r1 } from "./lib.mjs";
import { onDial } from "./castle-geo.mjs";
import { C, L } from "./stone.mjs";

export const NAMES = ["VI", "VII", "VIII", "IX", "X", "XI", "XII", "I", "II", "III", "IIII", "V", "VI"];
const arc = (d, r) => { const a = onDial(-6, r, d), b = onDial(6, r, d); return `M${P(...a)}A${r1(r)},${r1(r)} 0 0 0 ${P(...b)}`; };
/** Rim, hour lines and half hours. rim: where the hour lines end and the numerals begin. */
export function hourLines(d, { rim = 0.8, ring = 1.6, hour = 1.8, half = 0.9, quarter = 0, marks = 0, from = 0.16 } = {}) {
  let h = "", m = "", q = "", k = "";
  for (let i = -6; i <= 6; i++) {
    h += `M${P(...onDial(i, d.R * from, d))}L${P(...onDial(i, d.R * rim, d))}`;
    k += `M${P(...onDial(i, d.R * 0.86, d))}L${P(...onDial(i, d.R * 0.94, d))}`;
    if (i === 6) break;
    m += `M${P(...onDial(i + 0.5, d.R * (rim - 0.14), d))}L${P(...onDial(i + 0.5, d.R * rim, d))}`;
    for (const f of [0.25, 0.75]) q += `M${P(...onDial(i + f, d.R * (rim - 0.06), d))}L${P(...onDial(i + f, d.R * rim, d))}`;
  }
  return [L(arc(d, d.R), ring), L(arc(d, d.R * rim), ring), ...(quarter ? [L(arc(d, d.R * (rim - 0.06)), ring * 0.6), L(q, quarter)] : []), L(h, hour), L(m, half), ...(marks ? [L(k, marks)] : [])];
}
/** The rod that throws the shadow, seen from the front: it comes out of the wall towards the viewer
 *  and down, and two thin stays hold its end. */
export const rod = (d, w = 2) => {
  const R = d.R, q = (x, y) => P(d.x + R * x, d.y + R * y), big = R > 200;
  return [
    ...(big ? [L(`M${q(-0.125, 0.07)}L${q(-0.005, 0.315)}M${q(0.125, 0.07)}L${q(0.005, 0.315)}`, w * 0.9), C(d.x - R * 0.125, d.y + R * 0.07, 4, 1.4, "stone"), C(d.x + R * 0.125, d.y + R * 0.07, 4, 1.4, "stone")] : []),
    L(`M${q(-0.02, 0)}L${q(-0.011, 0.32)}L${q(0.011, 0.32)}L${q(0.02, 0)}Z`, big ? w : w * 0.8, "iron"),
    C(d.x, d.y, R * 0.034, w, "plain"), C(d.x, d.y + R * 0.325, R * 0.022, w * 0.9, "plain"), ...(big ? [C(d.x, d.y, R * 0.012, 1.2, "iron")] : []),
  ];
};
/** The shadow of the rod, pointing straight down from (0, 0); the stage turns it. */
export const shadowArt = (R) => `M${P(-R * 0.012, 0)}L${P(-R * 0.03, R * 0.985)}L${P(R * 0.03, R * 0.985)}L${P(R * 0.012, 0)}Z`;
