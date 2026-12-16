// pile: ONE PAPER SPIKE FOR ALL FIVE DESKS. git stash puts unfinished work on it, and takes back
// whatever is on top. The needle is drawn twice: behind a sheet, and in front of its back half.
//
//   node assets/plates/src/pile.mjs

import { SPIKE } from "./stage-geo.mjs";
import { P, cls, ellipse, hatch, line, mono, part, path_, poly, rect, writeStage } from "./stage.mjs";

const { cx, base, tip, w, d, k } = SPIKE, lean = (Math.atan(k / d) * 180) / Math.PI;
const lying = (x, y, s) => `<g transform="translate(${x} ${y}) skewX(${-lean.toFixed(1)})">${s}</g>`;
/** A sheet that lies on the needle, its front edge at height y. */
function sheet(name, y) {
  const x = cx - (w + k) / 2;
  return part({
    m: [cls("f", poly([[x, y], [x + w, y], [x + w + k, y - d], [x + k, y - d]]))],
    d: [ellipse(cx, y - d / 2, 6, 3.4)],
    t: [lying(x + 22, y - 12, mono(0, 0, name, { size: 26, ls: 0, weight: 600 }))],
    w: 2.5,
  }) + `<g class="a" stroke="none">${lying(cx + 22, y - 12, '<text x="0" y="0" font-size="29" font-family="Newsreader, serif" font-style="italic" fill="currentColor">half written</text>')}</g>`;
}
const needle = (to) => `<g class="m" stroke-width="4.6">${line(cx, to, cx, tip + 9)}</g><g class="m" stroke="none">${cls("ink", path_(`M${P(cx - 2.6, tip + 12)}L${P(cx, tip)}L${P(cx + 2.6, tip + 12)}Z`))}</g>`;

writeStage("pile", "One paper spike for the unfinished work of all five desks", {
  needle: needle(base - 18),
  base: part({ m: [cls("f", rect(cx - 64, base - 20, 128, 20, 5)), cls("f", ellipse(cx, base - 20, 13, 4))], d: [hatch(cx - 60, base - 12, 120, 10, 7, -62)] }),
  "s-login": sheet("login.js", SPIKE.y[0]),
  "f-login": needle(SPIKE.y[0] - d / 2),
  "s-prices": sheet("prices.js", SPIKE.y[1]),
  "f-prices": needle(SPIKE.y[1] - d / 2),
});
