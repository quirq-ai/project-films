// name: A NAME MADE FROM THE CONTENTS. The README goes into a press marked SHA-1 and comes out
// as forty digits: the real name of the lab's first object (lab/out.txt, step 1). The cells are
// keyed so the scene can print the digits one by one; the first two, which pick the drawer, are
// the accent.
//
//   node assets/plates/src/name.mjs

import { line, circle, rect, path_, centreLine, hatch, hatchCircle, ticks, writing, file, mono, display, writePlate, P, arrowHead, arrow } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { CELL } from "./name-geo.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const NAME = "ce013625030ba8dba906f756967f9e9ca394464a";

// ---------------------------------------------------------------- construction
con.push(centreLine(60, 235, 1120, 235));
con.push(centreLine(800, 60, 800, 440));
con.push(ticks(60, CELL.y - 16, 1540, CELL.y - 16, 160, 4, 4, -1));

// ---------------------------------------------------------------- the README
main.push(file(150, 92, 214, 276, 0.24));
det.push(writing(178, 268, 158, 4, 24, 5));
lbl.push(mono(257, 406, "README, 6 BYTES", { anchor: "middle", size: 20, ls: 2 }));

// ---------------------------------------------------------------- feed
main.push(path_(`M${P(386, 235)}L${P(580, 235)}` + arrowHead(580, 235, 0, 15)));
main.push(circle(618, 214, 19), circle(618, 256, 19));
det.push(circle(618, 214, 6), circle(618, 256, 6));

// ---------------------------------------------------------------- the press
main.push(rect(644, 110, 312, 232, 10));
main.push(path_(`M${P(628, 342)}L${P(972, 342)}L${P(992, 382)}L${P(608, 382)}Z`));
main.push(path_(`M${P(676, 110)}L${P(676, 84)}L${P(924, 84)}L${P(924, 110)}`));
det.push(hatch(680, 88, 240, 20, 8, -45));
det.push(hatch(616, 346, 366, 32, 10, -45));
main.push(rect(700, 136, 200, 62, 5));
lbl.push(mono(800, 178, "SHA-1", { anchor: "middle", size: 32, ls: 5, weight: 600 }));
for (const [x, y] of [[660, 126], [940, 126], [660, 326], [940, 326]]) det.push(circle(x, y, 5));
// eight digit wheels, showing the first eight digits
for (let i = 0; i < 8; i++) {
  const x = 674 + i * 32;
  det.push(rect(x, 226, 28, 46, 3), path_(`M${P(x, 237)}L${P(x + 28, 237)}M${P(x, 261)}L${P(x + 28, 261)}`));
  lbl.push(mono(x + 14, 256, NAME[i], { anchor: "middle", size: 21, ls: 0 }));
}
det.push(ticks(674, 290, 926, 290, 36, 5, 4, 1));
// the fly wheel
main.push(circle(1046, 226, 100), circle(1046, 226, 84), circle(1046, 226, 20));
for (let i = 0; i < 6; i++) {
  const a = (i * Math.PI) / 3 + 0.25;
  main.push(line(1046 + 20 * Math.cos(a), 226 + 20 * Math.sin(a), 1046 + 84 * Math.cos(a), 226 + 84 * Math.sin(a)));
}
det.push(hatchCircle(1046, 226, 19, 5));
for (let i = 0; i < 40; i++) {
  const a = (i * Math.PI) / 20;
  det.push(line(1046 + 88 * Math.cos(a), 226 + 88 * Math.sin(a), 1046 + 96 * Math.cos(a), 226 + 96 * Math.sin(a)));
}
main.push(path_(`M${P(956, 210)}L${P(1026, 210)}M${P(956, 242)}L${P(1026, 242)}`));

// ---------------------------------------------------------------- the strip of forty cells
main.push(path_(`M${P(770, 382)}L${P(770, CELL.y)}`), path_(`M${P(830, 382)}L${P(830, CELL.y)}`));
main.push(arrow(800, 392, 800, CELL.y - 10, 14));
main.push(rect(CELL.x, CELL.y, CELL.w * 40, CELL.h, 4));
let bars = "";
for (let i = 1; i < 40; i++) bars += `M${P(CELL.x + i * CELL.w, CELL.y)}L${P(CELL.x + i * CELL.w, CELL.y + CELL.h)}`;
det.push(path_(bars));

writePlate("name", "A name made from the contents", { con, main, det, acc, lbl });

const cell = (i) => mono(CELL.x + (i + 0.5) * CELL.w, CELL.y + CELL.h / 2 + 10, NAME[i], { anchor: "middle", size: 29, ls: 0, weight: i < 2 ? 600 : 500 });
const y2 = CELL.y + CELL.h;
const brace = (a, b) => path_(`M${P(a, y2 + 12)}L${P(a, y2 + 24)}L${P(b, y2 + 24)}L${P(b, y2 + 12)}`);
appendKeyed("name", {
  hello: { items: [display(257, 218, "hello", { anchor: "middle", size: 78 })] },
  digits: { items: Array.from({ length: 40 }, (_, i) => cell(i)) },
  drawer: { w: 3.2, items: [rect(CELL.x, CELL.y, CELL.w * 2, CELL.h, 4), brace(CELL.x + 2, CELL.x + 2 * CELL.w - 4), mono(CELL.x, y2 + 52, "ITS DRAWER", { size: 20, ls: 2 })] },
  rest: { w: 2, items: [brace(CELL.x + 2 * CELL.w + 4, CELL.x + 40 * CELL.w - 2), mono(CELL.x + 21 * CELL.w, y2 + 52, "ITS PLACE IN THE DRAWER", { anchor: "middle", size: 20, ls: 2 })] },
});
