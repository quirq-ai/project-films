// tray: THE BOXES. The page as a fitted tray seen from above: every element a box, every box inside
// another, laid out by tray-geo.mjs. The walls are doubled and shaded on their inner top and left
// edges, like a real tray. The words that sit in the boxes are the page's own.
//
//   node assets/plates/src/tray.mjs

import { line, rect, path_, centreLine, hatch, ticks, mono, note, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { BOXES } from "./tray-geo.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
con.push(centreLine(60, 480, 1540, 480), centreLine(475, 70, 475, 862));
con.push(line(72, 112, 72, 848), ticks(72, 112, 72, 848, 40, 5, 5, 1)); // beside it: the captions run below

const INSET = { html: 7, head: 6, body: 6 };
for (const [id, label, x, y, w, h, words] of BOXES) {
  if (id === "button") continue; // keyed: frame 07 opens and closes this one by hand
  const n = INSET[id] ?? 5;
  main.push(rect(x, y, w, h, 5));
  det.push(rect(x + n, y + n, w - 2 * n, h - 2 * n, 3));
  det.push(hatch(x + 1, y + 1, w - 2, n - 2, 7, -45), hatch(x + 1, y + n, n - 2, h - n - 2, 7, -45));
  const small = ["b", "i1", "i2", "label", "input", "button", "title"].includes(id);
  const big = ["html", "head", "body"].includes(id);
  lbl.push(mono(x + (big ? 20 : 18), big ? y + 38 : small ? y + 30 : y + h / 2 + 8, label, { size: big ? 25 : small ? 20 : 24, ls: 0.5, weight: 600 }));
  if (words) {
    const at = { title: [x + 24, y + 88], h1: [x + 110, y + 57], b: [x + 54, y + 57], i1: [x + 60, y + 44], i2: [x + 80, y + 57], p2: [x + 110, y + 52], p3: [x + 110, y + 52], label: [x + 96, y + 68] }[id];
    lbl.push(note(at[0], at[1], words, { size: id === "h1" ? 44 : 34 }));
  }
}
writePlate("tray", "The page's fifteen boxes, as a tray", { con, main, det, acc, lbl });

// Frame 07: the box one tag pair makes, and the three it sits in, from the inside out.
const of = (k) => BOXES.find((b) => b[0] === k);
const [, , x, y, w, h] = of("button");
const ring = (k) => { const [, , bx, by, bw, bh] = of(k); return rect(bx, by, bw, bh, 5); };
appendKeyed("tray", {
  button: { w: 2.8, items: [rect(x, y, w, h, 5), rect(x + 5, y + 5, w - 10, h - 10, 3), mono(x + 18, y + 30, "button", { size: 20, ls: 0.5, weight: 600 }), note(x + 66, y + 74, "Notify me", { size: 34 })] },
  form: { w: 5, items: [ring("form")] },
  body: { w: 5, items: [ring("body")] },
  html: { w: 5, items: [ring("html")] },
});
