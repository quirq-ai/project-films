// places: THE TWENTY PLACES. Where XO Earth's 20 curated destinations sit on the planet, by
// the app's own three categories (FACTS.md, "The 20 destinations": index `Le`, each entry's
// `category`, `lat`, `lng`). The coastline is traced from the app's own fallback globe image,
// /media/earth.jpg (NASA Blue Marble, see trace-coast.mjs), in a plain equirectangular
// projection. The scene reveals each category (map marks and its list) on its word, and the
// two counts on "twenty" and "continents", so they are keyed groups, not layers.
//
//   node assets/plates/src/places.mjs

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { line, rect, path_, centreLine, ticks, mono, display, note, register, P, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const { coast, water } = JSON.parse(fs.readFileSync(path.join(here, "data/coast.json"), "utf8"));

// ---------------------------------------------------------------- projection
const X0 = 30, X1 = 1150, LATMAX = 78, LATMIN = -58;
const K = (X1 - X0) / 360;
const Y0 = 196;
const Y1 = Y0 + (LATMAX - LATMIN) * K;
const px = (lng) => X0 + (lng + 180) * K;
const py = (lat) => Y0 + (LATMAX - lat) * K;

// Clip a traced line to the map's latitude band and drop the runs along the image's own
// left and right edges (the trace follows the frame where land touches it).
function runs(l) {
  const out = [];
  let cur = [];
  for (const [lng, lat] of l) {
    const ok = lat <= LATMAX && lat >= LATMIN && Math.abs(lng) < 179.6;
    if (ok) cur.push([px(lng), py(lat)]);
    else if (cur.length) { if (cur.length > 2) out.push(cur); cur = []; }
  }
  if (cur.length > 2) out.push(cur);
  return out;
}
const d = (pts) => path_("M" + pts.map(([x, y]) => P(x, y)).join("L"));

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- construction: frame, graticule ticks, equator
main.push(rect(X0, Y0, X1 - X0, Y1 - Y0));
con.push(centreLine(X0, py(0), X1, py(0)));
for (let lng = -150; lng <= 150; lng += 30) {
  con.push(line(px(lng), Y0, px(lng), Y0 + 10));
  con.push(line(px(lng), Y1, px(lng), Y1 - 10));
}
for (let lat = -30; lat <= 60; lat += 30) {
  con.push(line(X0, py(lat), X0 + 10, py(lat)));
  con.push(line(X1, py(lat), X1 - 10, py(lat)));
}
con.push(ticks(X0, Y1 + 18, X1, Y1 + 18, 36, 5, 3));
for (const [x, y] of [[40, 40], [1560, 40], [40, 960], [1560, 960]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the coast (detail) and its water line (construction)
for (const l of coast) for (const r of runs(l)) det.push(d(r));
for (const l of water) for (const r of runs(l)) con.push(d(r));

// ---------------------------------------------------------------- labels
lbl.push(mono(X1 - 14, py(0) - 10, "EQUATOR", { anchor: "end", size: 15, ls: 3 }));


writePlate("places", "The twenty places: XO Earth's curated destinations by category", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed: the three categories, then the two counts
const PLACES = {
  cities: [
    ["New York City", 40.7128, -74.006], ["Tokyo", 35.6895, 139.6917], ["Reykjavík", 64.1466, -21.9426],
    ["Cape Town", -33.9249, 18.4241], ["Sydney", -33.8568, 151.2153],
  ],
  culture: [
    ["Sigiriya", 7.9569, 80.7597], ["Kyoto", 35.0116, 135.7681], ["Santorini", 36.4618, 25.3753], ["Machu Picchu", -13.1633, -72.5456],
    ["Petra", 30.3306, 35.4433], ["Ubud", -8.5069, 115.2625], ["Venice", 45.4408, 12.3155],
  ],
  nature: [
    ["Lauterbrunnen", 46.595, 7.9075], ["Grand Canyon", 36.1069, -112.1129], ["Amazon Rainforest", -3.1367, -59.9047],
    ["Great Barrier Reef", -18.2861, 147.7], ["Torres del Paine", -51, -73], ["Moraine Lake", 51.3225, -116.1856],
    ["Lofoten Islands", 67.9325, 13.0896], ["Erg Chebbi", 31.167, -3.983],
  ],
};
// one mark per category: cities a square, culture a diamond, nature a circle (every shape is
// one closed path so it draws on)
const R = 6.5;
const mark = (cat, x, y, r = R) => {
  if (cat === "cities") return `<path pathLength="100" d="M${P(x - r, y - r)}H${(x + r).toFixed(1)}V${(y + r).toFixed(1)}H${(x - r).toFixed(1)}Z"/>`;
  if (cat === "culture") return `<path pathLength="100" d="M${P(x, y - r * 1.35)}L${P(x + r * 1.35, y)}L${P(x, y + r * 1.35)}L${P(x - r * 1.35, y)}Z"/>`;
  return `<circle pathLength="100" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/>`;
};
const LX = 1196;
const HEAD = { cities: "CITIES", culture: "CULTURE", nature: "NATURE" };
const top = { cities: 168, culture: 336, nature: 552 };
const groups = {};
for (const [cat, list] of Object.entries(PLACES)) {
  const items = [];
  for (const [, lat, lng] of list) items.push(mark(cat, px(lng), py(lat)));
  const y0 = top[cat];
  items.push(mark(cat, LX + 8, y0 - 7, 7));
  items.push(mono(LX + 30, y0, `${HEAD[cat]} · ${list.length}`, { size: 19, ls: 4, weight: 500 }));
  items.push(`<line pathLength="100" x1="${LX}" y1="${y0 + 14}" x2="1580" y2="${y0 + 14}" stroke-width="1.2"/>`);
  list.forEach(([name], i) => items.push(note(LX + 30, y0 + 42 + i * 24, name, { size: 22 })));
  groups[cat] = { w: 2.2, items };
}
// the two counts, under the map
groups.twenty = { w: 1.6, items: [display(X0, 790, "20", { size: 140 }), mono(X0 + 186, 742, "CURATED PLACES", { size: 19, ls: 4 })] };
groups.six = { w: 1.6, items: [display(560, 790, "6", { size: 140 }), mono(560 + 92, 742, "CONTINENTS", { size: 19, ls: 4 })] };
appendKeyed("places", groups);
