// switch: WHAT A SPACE IS. A points lever with two notches: a space ends a word, or it is just a
// character. A quote mark throws it. The lever (K-lever) stands upright and the scene turns it
// about PIVOT, 36 degrees either way; the two answers are K-ends and K-char.
//
//   node assets/plates/src/switch.mjs

import { line, circle, rect, path_, display, hatch, writePlate, P } from "./lib.mjs";
// two lines of one label, set close: the check counts their boxes, not their ink
const close = (t) => t.replace("<text ", '<text data-layout-allow-overlap="" ');
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const X = 800, Y = 852, R0 = 190, R1 = 218, SPAN = 58, N = 36;
const pt = (r, a) => [X + r * Math.sin((a * Math.PI) / 180), Y - r * Math.cos((a * Math.PI) / 180)];
const arc = (r, a, b) => `M${P(...pt(r, a))}A${r},${r} 0 0 1 ${P(...pt(r, b))}`;

// ---------------------------------------------------------------- construction
con.push(path_(`M${X},${Y - 262}L${X},${Y + 40}`), path_(arc(R1 + 26, -N, N)));
con.push(path_(`M${P(X, Y)}L${P(...pt(R1 + 40, -N))}`), path_(`M${P(X, Y)}L${P(...pt(R1 + 40, N))}`));

// ---------------------------------------------------------------- the quadrant, with two notches
const notch = (a) => { const [x1, y1] = pt(R1, a - 4), [x2, y2] = pt(R1, a + 4), [xm, ym] = pt(R1 - 20, a); return `L${P(x1, y1)}Q${P(xm, ym)} ${P(x2, y2)}`; };
main.push(path_(`${arc(R1, -SPAN, -N - 4)}${notch(-N).replace(/^L[^Q]*/, "")}A${R1},${R1} 0 0 1 ${P(...pt(R1, N - 4))}${notch(N).replace(/^L[^Q]*/, "")}A${R1},${R1} 0 0 1 ${P(...pt(R1, SPAN))}L${P(...pt(R0, SPAN))}A${R0},${R0} 0 0 0 ${P(...pt(R0, -SPAN))}Z`));
for (let a = -SPAN + 4; a < SPAN; a += 4) {
  if (Math.abs(Math.abs(a) - N) < 5) continue;
  const [x1, y1] = pt(R0 + 2, a), [x2, y2] = pt(R0 + (a % 12 === 2 ? 14 : 9), a);
  det.push(line(x1, y1, x2, y2));
}
// ---------------------------------------------------------------- the stand
for (const s of [-1, 1]) {
  const [x1, y1] = pt(R0, s * SPAN), [x2, y2] = pt(R0, s * (SPAN - 7));
  main.push(path_(`M${P(x1, y1)}L${P(X + s * 92, Y + 4)}M${P(x2, y2)}L${P(X + s * 72, Y + 4)}`));
}
main.push(rect(X - 118, Y + 4, 236, 26, 4));
main.push(circle(X, Y, 21));
det.push(circle(X, Y, 8), circle(X - 98, Y + 17, 4), circle(X + 98, Y + 17, 4), hatch(X - 80, Y + 8, 160, 18, 8, -50));
det.push(line(X - 136, Y + 34, X + 136, Y + 34));

// ---------------------------------------------------------------- the heading
lbl.push(display(X, Y - 296, "A space", { anchor: "middle", size: 62 }));

writePlate("switch", "What a space is: it ends a word, or it is just a character", { con, main, det, acc, lbl });
const [lx, ly] = pt(R1 + 24, -N), [rx] = pt(R1 + 24, N);
appendKeyed("switch", {
  ends: { w: 2, items: [close(display(lx - 34, ly - 4, "ends", { anchor: "end", size: 50 })), close(display(lx - 34, ly + 44, "a word", { anchor: "end", size: 50 }))] },
  char: { w: 2, items: [close(display(rx + 34, ly - 4, "is just a", { size: 50 })), close(display(rx + 34, ly + 44, "character", { size: 50 }))] },
  lever: { w: 3, items: [
    `<path class="F" d="M${X - 6},${Y - 20}V${Y - 226}H${X + 6}V${Y - 20}Z"/>`, rect(X - 6, Y - 226, 12, 206, 2), line(X, Y - 214, X, Y - 34),
    `<circle class="F" cx="${X}" cy="${Y - 240}" r="17"/>`, circle(X, Y - 240, 17), path_(`M${X - 9},${Y - 246}a11,11 0 0 1 8,-5`),
  ] },
});
