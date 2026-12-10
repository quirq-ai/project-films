// steps: the stepper across the top of chapter II (08 to 11). The prompt, then the ten steps
// of SKILL.md's run (SKILL.md:87-142) as numbered stations on one line. Everything is keyed,
// so a scene shows it as it stands or draws it on itself:
//   K-base   the prompt node, the line, the ten circles, numerals and names
//   K-l1..10 a step lit: a second ring and an underline under its name (each scene colours
//            the steps in hand with the accent and the steps already done with the ink)
//
//   node assets/plates/src/steps.mjs

import { line, circle, rect, path_, mono, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { STEPS, monoW } from "./glyphs.mjs";

const Y = 118, LY = 168, R = 16;
const X = (n) => 200 + (n - 1) * 140;

const base = [];
// the prompt node: a small prompt box with a chevron and a cursor
base.push(rect(58, Y - 20, 64, 40, 9));
base.push(path_(`M${P(76, Y - 8)}L${P(86, Y)}L${P(76, Y + 8)}`));
base.push(line(92, Y + 8, 104, Y + 8));
base.push(line(122, Y, X(1) - R, Y));
for (let n = 1; n <= 10; n++) {
  base.push(circle(X(n), Y, R));
  if (n < 10) base.push(line(X(n) + R, Y, X(n + 1) - R, Y));
}
base.push(mono(90, LY, "PROMPT", { anchor: "middle", size: 17, ls: 1.5 }));
for (let n = 1; n <= 10; n++) {
  base.push(mono(X(n), Y + 6, String(n), { anchor: "middle", size: 16, ls: 0 }));
  base.push(mono(X(n), LY, STEPS[n - 1], { anchor: "middle", size: 17, ls: 1.5 }));
}

const groups = { base: { w: 2.0, items: base } };
for (let n = 1; n <= 10; n++) {
  const w = monoW(STEPS[n - 1], 17, 1.5);
  groups[`l${n}`] = { w: 2.6, items: [circle(X(n), Y, 23), line(X(n) - w / 2, LY + 12, X(n) + w / 2, LY + 12)] };
}

writePlate("steps", "The run, step by step", {});
appendKeyed("steps", groups);
