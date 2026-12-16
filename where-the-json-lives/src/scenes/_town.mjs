// For 19: computers, the office seen small, and a server. One way of drawing a computer at every
// size, so that the big one can shrink into its place in the row.
import { Art, circ, disp, hatch, line, mono, path_, rect, rrect } from "../../assets/plates/src/ink.mjs";

/** A computer with its screen empty. o: { x, y, w, h } of its case, bz (border), chin, foot (height), name. */
export const computer = ({ x, y, w, h, bz, chin, foot, name = "", W = 2.6 }) => {
  const a = new Art(), cx = x + w / 2, b = y + h, nk = w * 0.1, ft = w * 0.2, plate = foot * 0.3;
  a.add("bf", path_(`M${cx - nk} ${b - 4}L${cx - nk * 1.25} ${b + foot - plate}L${cx + nk * 1.25} ${b + foot - plate}L${cx + nk} ${b - 4}Z`), { w: W });
  a.add("d2", hatch(rect(cx + nk * 0.35, b + 2, nk * 0.6, foot - plate - 4), Math.max(5, foot / 10), -45), { w: W * 0.42 });
  a.add("bf", rrect(cx - ft, b + foot - plate, ft * 2, plate, plate * 0.45), { w: W });
  a.add("bf", rrect(x, y, w, h, Math.max(7, w * 0.018)), { w: W });
  a.add("d2", rrect(x + bz * 0.42, y + bz * 0.42, w - bz * 0.84, h - bz * 0.84, Math.max(5, w * 0.013)), { w: W * 0.45 });
  a.add("scr", rrect(x + bz, y + bz, w - 2 * bz, h - bz - chin, Math.max(4, w * 0.008)), { w: W * 0.8 });
  a.add("dk", circ(x + w - bz * 2.2, b - chin / 2, Math.max(1.8, chin * 0.12)));
  return a.svg() + (name ? mono(cx, b - chin / 2 + 5.5, name, { a: "middle", size: 16, ls: 4, weight: 500 }) : "");
};
/** The wall of 20,000 drawers from far away: 20 cabinets, and the gallery. */
export const farWall = (x, y, w, h) => {
  const a = new Art(), g = 2.4, cw = (w - 11 * g) / 10, gal = 5, ch = (h - gal - 4 * g - 5) / 2;
  a.add("bf", rect(x, y + 5, w, h - 5), { w: 1.5 });
  a.add("bf", rect(x - 4, y, w + 8, 6), { w: 1.5 });
  for (let k = 0; k < 20; k++) a.add("far", rect(x + g + (k % 10) * (cw + g), y + 5 + g + Math.floor(k / 10) * (ch + gal + 2 * g), cw, ch), { w: 0.9 });
  return a.svg();
};
/** Its counter from far away. */
export const farCounter = (x, y, w, h) => {
  const a = new Art();
  a.add("bf", rect(x + 4, y + 4, w - 8, h - 4), { w: 1.5 });
  a.add("bf", rect(x, y, w, 5), { w: 1.5 });
  a.add("d2", [rect(x + 10, y + 9, w * 0.2, h - 14), rect(x + 16 + w * 0.2, y + 9, w * 0.8 - 26, h - 14)], { w: 1 });
  return a.svg();
};
/** What is on the other computers' screens: a few lines, and an empty place for an answer. */
export const asking = (x, y, w, h) => {
  const a = new Art(), p = w * 0.09, rows = [0.62, 0.8, 0.48];
  a.add("d2", rows.map((r, i) => line(x + p, y + h * (0.24 + i * 0.17), x + p + (w - 2 * p) * r, y + h * (0.24 + i * 0.17))), { w: 2 });
  a.add("o", rect(x + p, y + h * 0.7, w - 2 * p, h * 0.16), { w: 1.4 });
  return a.svg();
};
/** The server: a case with the office in it, its name, lights and vents. */
export const SV = { x: 620, y: 206, w: 680, h: 190, wall: [650, 244, 300, 114] };
export const server = (name, over) => {
  const { x, y, w, h, wall } = SV, a = new Art(), tx = (wall[0] + wall[2] + 22 + x + w - 8) / 2;
  a.add("bf", [rrect(x + 46, y + h - 3, 60, 13, 3), rrect(x + w - 106, y + h - 3, 60, 13, 3)], { w: 2 });
  a.add("bf", rrect(x, y, w, h, 10), { w: 2.6 });
  a.add("d2", rrect(x + 8, y + 8, w - 16, h - 16, 6), { w: 1.2 });
  a.add("scr", rect(wall[0] - 12, wall[1] - 14, wall[2] + 24, wall[3] + 28), { w: 2 });
  a.add("d2", [circ(x + 18, y + 18, 3.4), circ(x + w - 18, y + 18, 3.4), circ(x + 18, y + h - 18, 3.4), circ(x + w - 18, y + h - 18, 3.4)], { w: 1.2 });
  a.add("d2", Array.from({ length: 22 }, (_, i) => line(tx - 126 + i * 12, y + h - 38, tx - 130 + i * 12, y + h - 20)), { w: 1.8 });
  return `${a.svg()}${mono(tx, y + 44, over, { a: "middle", size: 16, ls: 2, weight: 500 })}${disp(tx, y + 120, name, { a: "middle", size: 70 })}`;
};
export const townCss = (sc) => `
${sc} .over .scr { fill: color-mix(in oklab, var(--ink) 4%, var(--bg)); } ${sc} .over .far { fill: color-mix(in oklab, var(--ink) 38%, var(--bg)); }
`;
