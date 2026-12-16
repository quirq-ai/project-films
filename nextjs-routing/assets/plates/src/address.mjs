// address: FOLDERS ARE ADDRESSES. Three folders, one inside the other, each with its tab right under its
// own part of the address. The innermost has a window cut into it, through which any name can be put.
//
//   node assets/plates/src/address.mjs

import { line, rect, path_, centreLine, ticks, mono, hatch, P, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { PART, BAR, APP, STARS, NAME, SLOT, SHEET } from "./address-geo.mjs";
import { bigFolder, tabName, sheet, dashes, outline } from "./folder-parts.mjs";

const con = [], main = [], det = [];
// where the folders will be, before they are named
for (const f of [APP, STARS, NAME]) con.push(dashes(outline(f), 10, 9));
con.push(ticks(BAR.x, BAR.y + BAR.h + 14, BAR.x + BAR.w, BAR.y + BAR.h + 14, 92, 4, 5));

writePlate("address", "Folders are addresses", { con, main, det, acc: [], lbl: [] });

const drop = (x, y1) => path_(`M${P(x, BAR.y + BAR.h - 8)}L${P(x, y1)}M${P(x - 8, y1 - 10)}L${P(x, y1)}L${P(x + 8, y1 - 10)}`);
const all = (f) => { const b = bigFolder(f); return [...b.main, ...b.det]; };
// the window in the folder: a cut with its depth
const cut = [rect(SLOT.x, SLOT.y, SLOT.w, SLOT.h, 6), '<g stroke-width="1.2">' + path_(`M${P(SLOT.x + 4, SLOT.y + SLOT.h - 4)}L${P(SLOT.x + 4, SLOT.y + 5)}L${P(SLOT.x + SLOT.w - 4, SLOT.y + 5)}`), hatch(SLOT.x + 5, SLOT.y + 1, SLOT.w - 10, 5, 6, -60) + "</g>"];
const n = { size: 32, ls: 0, weight: 500 };
appendKeyed("address", {
  app: { w: 2.6, items: [...all(APP), tabName(APP, "app")] },
  stars: { w: 2.6, items: [...all(STARS), tabName(STARS, "stars")] },
  name: { w: 2.6, items: [...all(NAME), mono(NAME.x + 40, NAME.y + 35, "name", n)] },
  brackets: { items: [mono(NAME.x + 18, NAME.y + 35, "[", n), mono(NAME.x + 120, NAME.y + 35, "]", n)] },
  slot: { w: 2.4, items: cut },
  sheet: { w: 2.2, items: [...sheet(SHEET.x, SHEET.y, SHEET.w, SHEET.h, 4), mono(SHEET.x + SHEET.w / 2, SHEET.y + SHEET.h - 12, "page.js", { anchor: "middle", size: 19, ls: -0.4, weight: 500 })] },
  "d-app": { w: 3.4, items: [drop(PART.app, APP.y - 6)] },
  "d-stars": { w: 3.4, items: [drop(PART.stars, STARS.y - 6)] },
  "d-name": { w: 3.4, items: [drop(PART.name, SLOT.y - 6)] },
});
