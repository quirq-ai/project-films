// rail: THE RUN. The ten steps of SKILL.md's run (SKILL.md:87-142) as a rail of engraved
// glyphs, read left to right from the prompt to the film: read, brief, facts, storyboard,
// voice, plates, scenes, music, gate, render. The film frame at the end (step 10) is the
// accent: the whole job, done. Used by 01 (drawn on "does the whole job") and 13 (a ghost).
//
//   node assets/plates/src/rail.mjs

import { line, path_, mono, writePlate, P } from "./lib.mjs";
import { STEPS, glyph } from "./glyphs.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const Y0 = 590;
const X = (n) => 120 + (n - 1) * 151;

for (let n = 1; n <= 10; n++) {
  const g = glyph(n, X(n), Y0);
  if (n === 10) acc.push(...g.main);
  else main.push(...g.main);
  det.push(...g.det);
  // the rail between stations, with a small arrowhead into the next
  if (n < 10) {
    const a = X(n) + 54, b = X(n + 1) - 54;
    con.push(path_(`M${P(a, Y0)}L${P(b, Y0)}M${P(b - 7, Y0 - 5)}L${P(b, Y0)}L${P(b - 7, Y0 + 5)}`));
  }
  lbl.push(mono(X(n), Y0 - 60, String(n), { anchor: "middle", size: 22, ls: 0 }));
  lbl.push(mono(X(n), Y0 + 80, STEPS[n - 1], { anchor: "middle", size: 19, ls: 1.5 }));
}
// a ruled line under the labels, and the figure's source
con.push(line(80, Y0 + 112, 1520, Y0 + 112));
lbl.push(mono(800, Y0 + 148, "SKILL.md · THE RUN · TEN STEPS FROM ONE PROMPT TO A FILM", { anchor: "middle", size: 17, ls: 3 }));

writePlate("rail", "The run: ten steps from one prompt to a film", { con, main, det, acc, lbl });
