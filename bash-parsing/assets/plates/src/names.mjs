// names: TEN THOUSAND NAMES, TWICE. One tick for each name of lab/typed.txt, in the lab's order,
// column by column, 40 to a column. K-typed-on is the 5,110 whose hidden command ran when the name
// was typed into the line; K-typed-off the rest; K-value all of them as a value, none of which ran.
//
//   node assets/plates/src/names.mjs

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { path_, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { onScreen } from "./stage-geo.mjs";

const marks = fs.readFileSync(path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../../lab/typed.txt"), "utf8").replace(/\s/g, "");
if (marks.length !== 10000) throw new Error(`${marks.length} marks, not 10,000`);
const on = [...marks].filter((m) => m === "1").length;
if (on !== 5110) throw new Error(`${on} ran, not 5,110`);

export const GRID = { x: 538, w: 5, h: 4, rows: 40, cols: 250, typed: 470, value: 668 };
const tick = (i, y0) => `M${GRID.x + Math.floor(i / GRID.rows) * GRID.w},${y0 + (i % GRID.rows) * GRID.h + 2}h3`;
const pick = (want, y0) => {
  // one path for each ten columns, so that no path is long
  const out = [];
  for (let c = 0; c < GRID.cols; c += 10) {
    let d = "";
    for (let i = c * GRID.rows; i < (c + 10) * GRID.rows; i++) if (want === null || marks[i] === want) d += tick(i, y0);
    out.push(path_(d));
  }
  return out;
};
writePlate("names", "Ten thousand file names with a command hidden in each, typed in and as a value", { con: [], main: [], det: [], acc: [], lbl: [] });
appendKeyed("names", {
  "typed-off": { w: 2, items: pick("0", GRID.typed) },
  "typed-on": { w: 2, items: pick("1", GRID.typed) },
  value: { w: 2, items: pick(null, GRID.value) },
});
onScreen("names");
