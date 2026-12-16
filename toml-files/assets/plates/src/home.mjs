// The small tree at home (frame 17): a pot on a window sill, between two curtains, with one branch
// for tools, one for Black, and one fruit (the apple itself is the scene's). In screen pixels, like
// the big one.

import { P, r1, rand } from "./lib.mjs";
import { limb, spur } from "./grow.mjs";
import { writeGroups } from "./write.mjs";

const X0 = 772, X1 = 1148, Y0 = 634, SILL = 808, PX = 918;
const line = (a, b, c, d, cls = "o") => `<path class="${cls}" d="M${P(a, b)}L${P(c, d)}"/>`;

const win = [
  `<path class="o" d="M${X0} ${SILL}V${Y0}H${X1}V${SILL}"/>`, `<path class="b" d="M${X0 + 9} ${SILL}V${Y0 + 9}H${X1 - 9}V${SILL}"/>`,
  line((X0 + X1) / 2 + 14, Y0 + 9, (X0 + X1) / 2 + 14, SILL, "b"), line((X0 + X1) / 2 + 20, Y0 + 9, (X0 + X1) / 2 + 20, SILL, "b"),
  line(X0 + 9, Y0 + 62, X1 - 9, Y0 + 62, "b"),
  `<path class="o" d="M${X0 - 24} ${SILL}H${X1 + 24}V${SILL + 13}H${X0 - 24}Z"/>`,
];
// two curtains, tied back: folds that run from the rail to the tie and out again
const curtain = (side) => {
  const x = side < 0 ? X0 - 14 : X1 + 14, s = side < 0 ? 1 : -1, out = [];
  out.push(`<path class="m" d="M${x} ${Y0 - 4}H${x + s * 92}C${x + s * 84} ${Y0 + 60} ${x + s * 46} ${Y0 + 92} ${x + s * 26} ${Y0 + 112}C${x + s * 44} ${Y0 + 132} ${x + s * 50} ${Y0 + 152} ${x + s * 52} ${SILL - 2}H${x}Z"/>`);
  out.push(`<path class="o" d="M${x + s * 92} ${Y0 - 4}C${x + s * 84} ${Y0 + 60} ${x + s * 46} ${Y0 + 92} ${x + s * 26} ${Y0 + 112}C${x + s * 44} ${Y0 + 132} ${x + s * 50} ${Y0 + 152} ${x + s * 52} ${SILL - 2}"/>`, `<path class="o" d="M${x} ${Y0 - 4}V${SILL - 2}"/>`);
  for (const u of [0.22, 0.46, 0.72]) out.push(`<path class="b" d="M${x + s * 92 * u} ${Y0 - 2}C${r1(x + s * 84 * u)} ${Y0 + 56} ${r1(x + s * (8 + 40 * u))} ${Y0 + 90} ${r1(x + s * (4 + 22 * u))} ${Y0 + 110}C${r1(x + s * 44 * u)} ${Y0 + 132} ${r1(x + s * 50 * u)} ${Y0 + 152} ${r1(x + s * 52 * u)} ${SILL - 4}"/>`);
  out.push(`<path class="o" d="M${x} ${Y0 + 105}q${s * 14} 9 ${s * 29} 4v9q${s * -15} 5 ${s * -29} -4"/>`);
  return out.join("\n");
};
const rail = [`<path class="o" d="M${X0 - 34} ${Y0 - 6}H${X1 + 34}"/>`, `<circle class="o" cx="${X0 - 39}" cy="${Y0 - 6}" r="5"/>`, `<circle class="o" cx="${X1 + 39}" cy="${Y0 - 6}" r="5"/>`];

const trunk = limb([[PX, 766], [PX - 3, 734], [PX + 3, 700], [PX - 1, 668]], 15, 7, { seed: 8, bark: 12 });
const tool = limb([[PX, 744], [PX + 60, 741], [PX + 128, 744], [PX + 168, 741]], 10, 5, { seed: 12, bark: 8 });
const black = limb([[PX + 34, 742], [PX + 40, 716], [PX + 62, 680], [PX + 106, 668], [PX + 156, 669]], 9, 5, { seed: 16, bark: 8 });
const leaves = [spur(PX - 1, 668, [-128, -84, -34], 25, 3), spur(PX - 6, 712, [196, 232], 23, 5), spur(PX + 168, 741, [-30, 24], 22, 7), spur(PX + 96, 744, [58, 110], 20, 8), spur(PX + 156, 669, [-34, 10], 22, 9), spur(PX + 58, 684, [-140, -98], 21, 10), spur(PX + 88, 671, [-70], 20, 11)];
const soil = Array.from({ length: 9 }, (_, i) => { const x = PX - 30 + rand(i, 5) * 56; return line(x, 763 + rand(i, 7) * 3, x + 6, 763 + rand(i, 7) * 3, "b"); });
const pot = [
  `<path class="m" d="M${PX - 40} 764H${PX + 40}V776H${PX + 35}L${PX + 27} ${SILL}H${PX - 27}L${PX - 35} 776H${PX - 40}Z"/>`,
  `<path class="o" d="M${PX - 40} 764H${PX + 40}V776H${PX - 40}Z"/>`, `<path class="o" d="M${PX - 35} 776L${PX - 27} ${SILL}M${PX + 35} 776L${PX + 27} ${SILL}"/>`,
  `<path class="b" d="M${PX + 26} 782L${PX + 20} 802M${PX + 19} 782L${PX + 15} 800M${PX - 28} 786H${PX + 12}"/>`,
];

writeGroups("home", "A small tree in a pot on a window sill", [
  ["window", 2.2, win],
  ["curtains", 2.2, [...rail, curtain(-1), curtain(1)]],
  ["small", 2, [tool, black, trunk, ...leaves]],
  ["pot", 2.4, [...pot, ...soil]],
]);
