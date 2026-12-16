// cabinet: THE LIST OF FILES. 82,612 rows as one cabinet, to scale: each top folder is as high
// as the rows it shows, and the lines inside it are the folders one level down, at their real
// places. `drivers` is a group of its own, so it can be shut; so is everything below it, so it
// can move up. 12 shows the cabinet as the list, 13 puts a counter on every folder.
//
//   node assets/plates/src/cabinet.mjs

import { line, circle, rect, path_, hatch, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { DATA } from "./geo.mjs";
import { C, PER, yOf } from "./cabinet-geo.mjs";

const X1 = C.x + C.w, DX = C.dx, DY = C.dy;
/** The side of a piece of the cabinet from y1 to y2, with its shading. */
const side = (y1, y2) => {
  const out = [path_(`M${P(X1, y1)}L${P(X1 + DX, y1 + DY)}L${P(X1 + DX, y2 + DY)}L${P(X1, y2)}`)];
  let d = "";
  for (let y = y1 + 7; y < y2 - 1; y += 9) d += `M${P(X1 + 5, y - 3)}L${P(X1 + DX - 5, y + DY + 3)}`;
  return d ? [...out, `<path d="${d}" stroke-width="1.1"/>`] : out;
};
const pull = (x, y) => `<path d="M${P(x - 13, y - 3)}Q${P(x, y + 10)} ${P(x + 13, y - 3)}M${P(x - 15, y - 3)}L${P(x - 11, y - 3)}M${P(x + 11, y - 3)}L${P(x + 15, y - 3)}" stroke-width="1.5"/>`;
const card = (x, y, w, h) => `<path d="M${P(x, y)}L${P(x + w, y)}L${P(x + w, y + h)}L${P(x, y + h)}Z" stroke-width="1.2"/>`;
/** A folder's drawers: its frame, the folders inside it as lines, pulls where they fit. */
const unit = (e) => {
  const y1 = yOf(e.row), y2 = yOf(e.row + e.rows);
  if (y2 - y1 < 3.4) return [`<path d="M${P(C.x, y1)}L${P(X1, y1)}L${P(X1 + DX, y1 + DY)}" stroke-width="1.1"/>`]; // a few rows: one thin drawer
  const out = [rect(C.x, y1, C.w, y2 - y1), ...side(y1, y2)];
  let y = y1 + (1 + e.loose) * PER, last = y1, d = "";
  const cuts = [];
  for (const n of e.inside) { y += n * PER; if (y - last > 4.4 && y2 - y > 3) { cuts.push([last, y]); d += `M${P(C.x + 6, y)}L${P(X1 - 6, y)}`; last = y; } }
  if (y2 - last > 5) cuts.push([last, y2]);
  if (d) out.push(`<path d="${d}" stroke-width="1.3"/>`);
  for (const [a, b] of cuts) { const h = b - a; if (h > 15) out.push(pull(C.x + C.w / 2, (a + b) / 2 + (h > 30 ? 8 : 0))); if (h > 30) out.push(card(C.x + C.w / 2 - 24, (a + b) / 2 - 13, 48, 12)); else if (h > 6.5 && h <= 15) out.push(`<path d="M${P(C.x + C.w / 2 - 5, (a + b) / 2)}L${P(C.x + C.w / 2 + 5, (a + b) / 2)}" stroke-width="2"/>`); }
  return out;
};
const dirs = DATA.list.filter((e) => e.dir), at = dirs.findIndex((e) => e.name === "drivers");
const top = C.y, bottom = yOf(DATA.rows + 1);

// ---------------------------------------------------------------- the top board
const main = [], det = [], con = [];
main.push(rect(C.x - 12, top - 22, C.w + 24, 20, 2));
main.push(path_(`M${P(C.x - 12, top - 22)}L${P(C.x - 12 + DX, top - 22 + DY)}L${P(X1 + 12 + DX, top - 22 + DY)}L${P(X1 + 12, top - 22)}`), path_(`M${P(X1 + 12 + DX, top - 22 + DY)}L${P(X1 + 12 + DX, top - 2 + DY)}L${P(X1 + 12, top - 2)}`));
det.push(hatch(C.x + 34, top - 22 + DY + 5, C.w - 20, -DY - 10, 13, -30));
for (const e of dirs.slice(0, at)) main.push(...unit(e));
writePlate("cabinet", "The list of files: 82,612 rows, to scale", { con, main, det });

// ---------------------------------------------------------------- drivers, and all that is below
const drv = dirs[at], dy = yOf(drv.row);
const foot = [rect(C.x - 12, bottom + 1, C.w + 24, 18, 2), path_(`M${P(X1 + 12, bottom + 1)}L${P(X1 + 12 + DX, bottom + 1 + DY)}L${P(X1 + 12 + DX, bottom + 19 + DY)}L${P(X1 + 12, bottom + 19)}`)];
appendKeyed("cabinet", {
  drivers: { w: 2.6, items: unit(drv) },
  shut: { w: 3, items: [rect(C.x, dy, C.w, C.shut), path_(`M${P(X1, dy)}L${P(X1 + DX, dy + DY)}L${P(X1 + DX, dy + C.shut + DY)}L${P(X1, dy + C.shut)}`), `<path d="M${P(C.x + C.w / 2 - 16, dy + C.shut / 2)}L${P(C.x + C.w / 2 + 16, dy + C.shut / 2)}" stroke-width="2.6"/>`] },
  below: { w: 2.6, items: [...dirs.slice(at + 1).flatMap(unit), ...foot] },
});
void line; void circle;
