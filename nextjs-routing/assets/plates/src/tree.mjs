// tree: THE STAR GUIDE'S FOLDERS. Every folder with a page in it, as in lab/site/app. Keyed, so that the
// build can walk through them (frame 06) and so that they can be deleted one by one (frame 09): the group
// "ghost" is the same folders as dashed lines, which is what stays.
//
//   node assets/plates/src/tree.mjs

import { rect, mono, hatch, line, P, path_, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { APP, STARS, NAME, TONIGHT, SHEETS } from "./tree-geo.mjs";
import { bigFolder, tabName, sheet, dashes, outline } from "./folder-parts.mjs";

const con = [line(-40, 606, 750, 606), hatch(-30, 596, 780, 9, 8, -30)];
writePlate("tree", "The star guide's folders", { con, main: [], det: [], acc: [], lbl: [] });

const all = (f) => { const b = bigFolder(f); return [...b.main, ...b.det]; };
const S = 26;
const name = (s) => mono(s.x + s.w / 2, s.y + s.h - 14, "page.js", { anchor: "middle", size: 21, ls: -0.4, weight: 500 });
const file = (s, seed) => [...sheet(s.x, s.y, s.w, s.h, seed), name(s)];
const box = (s) => [[s.x, s.y], [s.x + s.w * 0.74, s.y], [s.x + s.w, s.y + s.w * 0.26], [s.x + s.w, s.y + s.h], [s.x, s.y + s.h], [s.x, s.y]];
appendKeyed("tree", {
  app: { w: 2.6, items: all(APP) },
  stars: { w: 2.6, items: all(STARS) },
  name: { w: 2.6, items: all(NAME) },
  tonight: { w: 2.6, items: all(TONIGHT) },
  list: { w: 2.2, items: file(SHEETS.list, 5) },
  "p-name": { w: 2.2, items: file(SHEETS.name, 3) },
  "p-tonight": { w: 2.2, items: file(SHEETS.tonight, 8) },
  tabs: { items: [tabName(APP, "app", S), tabName(STARS, "stars", S), tabName(NAME, "[name]", S), tabName(TONIGHT, "tonight", S)] },
  ghost: { w: 2, items: [APP, STARS, NAME, TONIGHT].map((f) => dashes(outline(f))).concat(Object.values(SHEETS).map((s) => dashes(box(s), 9, 8))) },
});
