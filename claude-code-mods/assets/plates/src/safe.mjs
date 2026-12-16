// safe: a file you have closed to Claude, drawn as a small iron safe. A plate on its roof says who
// may not open it; a padlock holds its door. The mod runs as you, so it carries your key. There
// is nothing to read inside: an empty shelf and shade.
//
//   node assets/plates/src/safe.mjs

import { P, r1, line, path_, rect, circle, hatch, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { filled, solid, padlock, PAPER, SHEET } from "./parts.mjs";
import { S, D, LOCK, SIGN } from "./safe-geo.mjs";

const K = {};
const add = (key, w, items) => { K[key] = { w, items }; };
const G = 792, DX = 12, DY = 9, b = S.y + S.h, r = S.x + S.w;

// ---------------------------------------------------------------- the body
add("safe", 2.5, [
  filled(path_(`M${P(S.x, S.y)}L${P(S.x + DX, S.y - DY)}H${r + DX}L${P(r, S.y)}Z`), PAPER),
  filled(path_(`M${P(r, S.y)}L${P(r + DX, S.y - DY)}V${b - DY}L${P(r, b)}Z`), PAPER),
  filled(rect(S.x, S.y, S.w, S.h, 3), SHEET),
  ...[S.x + 12, r - 56].map((x) => filled(rect(x, b, 44, G - b, 2), SHEET)),
]);
const riv = [];
for (let i = 0; i < 10; i++) { const x = S.x + 11 + (i * (S.w - 22)) / 9; riv.push(circle(x, S.y + 11, 3), circle(x, b - 11, 3)); }
for (let i = 1; i < 7; i++) { const y = S.y + 11 + (i * (S.h - 22)) / 7; riv.push(circle(S.x + 11, y, 3), circle(r - 11, y, 3)); }
let sh = "";
for (let y = S.y + 6; y < b - 4; y += 6) sh += `M${P(r + 1.5, y)}L${P(r + DX - 1.5, y - DY + 2)}`;
add("safed", 1, [...riv, path_(sh), ...[S.x + 12, r - 56].map((x) => hatch(x + 30, b + 1, 13, G - b - 2, 4))]);

// ---------------------------------------------------------------- inside: a shelf, and shade
add("inside", 2.2, [filled(rect(D.x, D.y, D.w, D.h, 2), "currentColor")]);
add("insided", 1.1, [
  hatch(D.x + 4, D.y + 4, D.w - 8, D.h - 8, 9), hatch(D.x + 4, D.y + 4, 46, D.h - 8, 7, 45),
  line(D.x + 3, D.y + D.h * 0.56, D.x + D.w - 3, D.y + D.h * 0.56), line(D.x + 3, D.y + D.h * 0.56 + 7, D.x + D.w - 3, D.y + D.h * 0.56 + 7),
]);

// ---------------------------------------------------------------- the door, with its hinges at the right
add("door", 2.4, [filled(rect(D.x, D.y, D.w, D.h, 4), SHEET), rect(D.x + 12, D.y + 12, D.w - 24, D.h - 24, 3)]);
const hx = D.x + D.w - 52, hy = D.y + 118;
let spokes = "";
for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2 - 0.5; spokes += `M${P(hx + Math.cos(a) * 7, hy + Math.sin(a) * 7)}L${P(hx + Math.cos(a) * 24, hy + Math.sin(a) * 24)}`; }
add("doord", 1.5, [circle(hx, hy, 24), circle(hx, hy, 19), circle(hx, hy, 6), path_(spokes), hatch(D.x + 14, D.y + D.h - 24, D.w - 28, 10, 6)]);
add("hinge", 2, [0.16, 0.72].map((u) => filled(rect(D.x + D.w - 7, D.y + D.h * u, 14, 26, 3), SHEET)));
// the plate with the file's name sits on the door; its letters are the scene's
add("nameplate", 1.8, [filled(rect(D.x + 62, D.y + 22, 118, 44, 4), PAPER)]);

// ---------------------------------------------------------------- the plate on the roof
add("sign", 2.3, [
  filled(rect(SIGN.x + 26, SIGN.y + SIGN.h - 2, 8, S.y - DY / 2 - SIGN.y - SIGN.h + 3), SHEET), filled(rect(SIGN.x + SIGN.w - 34, SIGN.y + SIGN.h - 2, 8, S.y - DY / 2 - SIGN.y - SIGN.h + 3), SHEET),
  filled(rect(SIGN.x, SIGN.y, SIGN.w, SIGN.h, 5), SHEET),
]);
add("signd", 1, [rect(SIGN.x + 5, SIGN.y + 5, SIGN.w - 10, SIGN.h - 10, 3)]);

// ---------------------------------------------------------------- the padlock, shut and open, and your key
const [lx, ly, lw] = LOCK;
const a = padlock(lx, ly, lw), o = padlock(lx, ly, lw, 15);
add("shut", 2.4, [...a.shackle, ...a.body]); add("shutd", 1.1, [...a.det, ...a.key]);
add("ajar", 2.4, [...o.shackle, ...o.body]); add("ajard", 1.1, [...o.det, ...o.key]);
// the key is drawn around (0, 0), the middle of its bow, with its bit pointing down
add("key", 2.3, [
  filled(path_("M-5,20V92H5V20Z"), SHEET), filled(path_("M5,64H21V72H15V78H21V88H5Z"), SHEET),
  filled(path_("M0,-24A24,24 0 1 0 0.01,-24ZM0,-12A12,12 0 1 1 -0.01,-12Z"), SHEET), filled(rect(-9, 22, 18, 8, 2), SHEET),
]);
add("keyd", 1, [path_("M-17,-9A19,19 0 0 1 -4,-18.6M-17.5,7A19,19 0 0 0 -8,17")]);

writePlate("safe", "A file closed to Claude, as a small iron safe", { con: [] });
appendKeyed("safe", K);
console.log(Object.keys(K).join(" "));
