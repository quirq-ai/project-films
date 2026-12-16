// board: THE DEPARTURES BOARD. Its case and title strip; the sixty flaps are the scene's.
//
//   node assets/plates/src/board.mjs

import { line, circle, rect, path_, hatch, mono, writePlate } from "./lib.mjs";
import { BOARD, onScreen } from "./stage-geo.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const { x, y, w, h, rows, ch } = BOARD;
con.push(`<rect class="F" x="${x}" y="${y}" width="${w}" height="${h}" rx="12"/>`);
main.push(rect(x, y, w, h, 12));
det.push(rect(x + 6, y + 6, w - 12, h - 12, 8));
main.push(line(x, y + 54, x + w, y + 54));
for (const [cx, cy] of [[x + 17, y + 17], [x + w - 17, y + 17]]) det.push(circle(cx, cy, 3.6), line(cx - 2.6, cy - 2.6, cx + 2.6, cy + 2.6));
lbl.push(mono(x + 36, y + 36, "DEPARTURES", { size: 24, ls: 9, weight: 600 }));
// a clock in the title strip
const cx = x + w - 58, cy = y + 28;
main.push(circle(cx, cy, 17));
for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; det.push(line(cx + 14.5 * Math.sin(a), cy - 14.5 * Math.cos(a), cx + (i % 3 ? 12.5 : 10.5) * Math.sin(a), cy - (i % 3 ? 12.5 : 10.5) * Math.cos(a))); }
main.push(path_(`M${cx},${cy - 11}L${cx},${cy}L${cx - 5},${cy + 8}`)); // seven o'clock, when the cafe opens
// the dark ground the flaps turn on, and the bar between the flights and the cafe
con.push(`<rect class="G" x="${x + 10}" y="${rows[0] - 8}" width="${w - 20}" height="${rows[3] + ch - rows[0] + 16}" rx="6"/>`);

writePlate("board", "The departures board", { con, main, det, acc, lbl });
onScreen("board");
