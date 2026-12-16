// sorter: THE FIRST ROW THAT FITS. A frame with the table's three rows as stencils, one under the other.
// An address comes down behind them; a row whose letters all line up lets it through to its folder.
//
//   node assets/plates/src/sorter.mjs

import { line, circle, rect, path_, hatch, mono, P, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { POST, ROW, HOPPER, WINDOW, FOLD } from "./sorter-geo.mjs";
import { bigFolder } from "./folder-parts.mjs";

const con = [], main = [], det = [];
// the two posts on their base, with the rails the address runs in
for (const x of [POST.l, POST.r]) {
  main.push(rect(x, POST.y0, POST.w, POST.y1 - POST.y0, 3));
  det.push(line(x + 7, POST.y0 + 8, x + 7, POST.y1 - 6), line(x + POST.w - 7, POST.y0 + 8, x + POST.w - 7, POST.y1 - 6));
  main.push(path_(`M${P(x - 22, POST.y1 + 24)}L${P(x - 12, POST.y1)}L${P(x + POST.w + 12, POST.y1)}L${P(x + POST.w + 22, POST.y1 + 24)}Z`));
  det.push(hatch(x - 16, POST.y1 + 4, POST.w + 32, 18, 7, -45));
}
con.push(line(150, POST.y1 + 24, 1350, POST.y1 + 24), hatch(160, POST.y1 + 25, 1180, 9, 9, -30));
main.push(line(POST.l + POST.w, POST.y1 - 14, POST.r, POST.y1 - 14), line(POST.l + POST.w, POST.y1 - 6, POST.r, POST.y1 - 6));
// the place where an address is put in
main.push(path_(`M${P(POST.l + POST.w, HOPPER.y + HOPPER.h + 8)}L${P(POST.r, HOPPER.y + HOPPER.h + 8)}`));
// the rows, screwed to the posts
ROW.y.forEach((y, i) => {
  main.push(rect(ROW.x - 8, y, ROW.w + 16, ROW.h, 8));
  det.push(rect(ROW.x - 1, y + 7, ROW.w + 2, ROW.h - 14, 5));
  for (const [sx, sy] of [[ROW.x + 14, y + 20], [ROW.x + ROW.w - 14, y + 20], [ROW.x + 14, y + ROW.h - 20], [ROW.x + ROW.w - 14, y + ROW.h - 20]]) det.push(circle(sx, sy, 6.5), line(sx - 4, sy + 3.4, sx + 4, sy - 3.4));
  det.push(line(POST.r + POST.w, y + ROW.h / 2 - 9, FOLD.x - 14, y + ROW.h / 2 - 9), line(POST.r + POST.w, y + ROW.h / 2 + 9, FOLD.x - 14, y + ROW.h / 2 + 9));
});
// the last row has a window where any name fits
main.push(rect(WINDOW.x, WINDOW.y, WINDOW.w, WINDOW.h, 5));
det.push(path_(`M${P(WINDOW.x + 5, WINDOW.y + WINDOW.h - 5)}L${P(WINDOW.x + 5, WINDOW.y + 6)}L${P(WINDOW.x + WINDOW.w - 5, WINDOW.y + 6)}`), hatch(WINDOW.x + 6, WINDOW.y + 1, WINDOW.w - 12, 5, 6, -60));
// each row leads to a folder
["app", "tonight", "[name]"].forEach((t, i) => {
  const f = { x: FOLD.x, y: ROW.y[i] + FOLD.dy, w: FOLD.w, h: FOLD.h, tab: 112, th: 34 }, b = bigFolder(f);
  main.push(...b.main);
  det.push(...b.det);
});

const lbl = ["app", "tonight", "[name]"].map((t, i) => mono(FOLD.x + 14, ROW.y[i] + FOLD.dy + 26, t, { size: 22, ls: -0.3, weight: 500 }))
  .concat([0, 1, 2].map((i) => mono(FOLD.x + FOLD.w / 2, ROW.y[i] + FOLD.dy + 76, "page.js", { anchor: "middle", size: 22, ls: -0.3, weight: 500 })));
writePlate("sorter", "The first row that fits", { con, main, det, acc: [], lbl });

// the way through, for the row that wins
const way = (i) => { const y = ROW.y[i] + ROW.h / 2; return path_(`M${P(POST.r + 2, y)}L${P(FOLD.x - 8, y)}M${P(FOLD.x - 24, y - 12)}L${P(FOLD.x - 8, y)}L${P(FOLD.x - 24, y + 12)}`); };
appendKeyed("sorter", { win: { w: 4, items: [way(1)] } });
