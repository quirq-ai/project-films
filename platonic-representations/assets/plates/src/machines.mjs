// Plate "machines" (frame 01): two matching cabinets on either side of the thing. The one that
// sees has a bellows and a lens and is turned to the violin itself; the one that reads has a tray
// and two rollers for a word card. Their emblems, an eye and a book, head their lists later on.
// machine() is also used by frame 02, where both print their rows of numbers.

import { pathToFileURL } from "node:url";
import { centreLine, line, mono, path_, r1, rect, ticks, writePlate } from "./lib.mjs";
import { ICON } from "./world.mjs";

const P = (x, y) => `${r1(x)},${r1(y)}`;
const box = (x, y, w, h, rx) => rect(x, y, w, h, rx);
const zig = (x0, y0, x1, y1, n, amp) => {
  let d = `M${P(x0, y0)}`;
  for (let i = 1; i <= n; i++) d += `L${P(x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n + (i % 2 ? amp : 0))}`;
  return d;
};

/** One cabinet, 300 wide and 310 tall, its input on the left and its printer's mouth on the
 *  right. Returns { main, det } as SVG strings in its own coordinates. */
export function machine(kind) {
  const main = [
    box(-8, 0, 316, 20, 3), box(0, 20, 300, 262), box(-10, 282, 320, 18, 2), box(8, 300, 40, 12), box(252, 300, 40, 12),
    box(24, 42, 252, 150, 6),
    // the printer's mouth
    path_(`M${P(300, 204)}L${P(320, 198)}L${P(320, 244)}L${P(300, 238)}Z`),
  ];
  const det = [
    line(0, 30, 300, 30), box(32, 50, 236, 134, 4),
    // screws, vents, the paper's mouth
    ...[[34, 208], [34, 268], [266, 268], [266, 208]].flatMap(([x, y]) => [`<circle cx="${x}" cy="${y}" r="4.6"/>`, line(x - 3, y - 3, x + 3, y + 3)]),
    path_(Array.from({ length: 12 }, (_, i) => `M${P(96 + i * 10, 250)}V${r1(270)}`).join("")),
    path_(Array.from({ length: 19 }, (_, i) => `M${P(4, 40 + i * 12.6)}h${i % 2 ? 9 : 14}`).join("")),
    line(304, 216, 318, 213), line(304, 226, 318, 229),
    path_(`M${P(0, 290)}H300`),
  ];
  // the emblem, 100 px, in the middle of the panel
  const emblem = `<g transform="translate(100 67) scale(1.5625)" stroke-width="1.7">${ICON[kind]}</g>`;
  if (kind === "sees") {
    main.push(
      // bellows, board, barrel, ring and glass
      path_(zig(0, 66, -66, 80, 10, 7)), path_(zig(0, 176, -66, 162, 10, -7)),
      box(-80, 70, 14, 102, 2), box(-112, 86, 32, 70), box(-126, 78, 14, 86, 3),
      path_(`M${P(-126, 84)}C${P(-142, 100)} ${P(-142, 142)} ${P(-126, 158)}`),
    );
    det.push(
      path_(Array.from({ length: 9 }, (_, i) => { const t = (i + 1) / 10, x = -66 * t; return `M${P(x, 66 + 14 * t + (i % 2 ? 0 : 7))}L${P(x, 176 - 14 * t - (i % 2 ? 0 : 7))}`; }).join("")),
      path_(Array.from({ length: 8 }, (_, i) => `M${P(-110, 94 + i * 8)}H${r1(-82)}`).join("")),
      path_(`M${P(-131, 104)}C${P(-135, 114)} ${P(-135, 124)} ${P(-132, 132)}`),
      path_(`M${P(-73, 172)}L${P(-58, 282)}M${P(-66, 172)}L${P(-30, 282)}`), path_(`M${P(-70, 282)}H${r1(-10)}`),
    );
  } else {
    main.push(
      // the slot, its rollers, the tray and its bracket
      box(-16, 92, 16, 64, 2), `<circle cx="-30" cy="108" r="13"/>`, `<circle cx="-30" cy="144" r="13"/>`,
      path_(`M${P(-176, 158)}H${r1(-16)}M${P(-176, 158)}V${r1(146)}`),
    );
    det.push(
      `<circle cx="-30" cy="108" r="4"/>`, `<circle cx="-30" cy="144" r="4"/>`,
      path_(`M${P(-168, 164)}H${r1(-16)}M${P(-150, 164)}L${P(-2, 262)}M${P(-136, 164)}L${P(-2, 252)}`),
      path_([-160, -140, -120, -100, -80, -60].map((x) => `M${P(x, 158)}v6`).join("")),
    );
  }
  return { main: [...main, emblem], det };
}
/** A cabinet placed on a sheet; flip turns its input to the right. */
export const place = (items, { x, y, s = 1, flip = false }) => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${flip ? -s : s} ${s})">${items.join("")}</g>`;

// Mounted at 1.05, x 120, y 90 (frame 01): what matters stays between plate y 60 and y 750.
export const M01 = { s: 1.05, x: 120, y: 90, w: 1680, h: 1050 };
export const SEES_AT = { x: 310, y: 400, flip: true };
export const READS_AT = { x: 1290, y: 400 };

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const sees = machine("sees"), reads = machine("reads");
  writePlate("machines", "Two machines, one violin", {
    con: [
      centreLine(800, 74, 800, 742), centreLine(560, 410, 1040, 410), centreLine(-4, 720, 1604, 720),
      ticks(640, 742, 960, 742, 32, 5, 4),
    ],
    main: [place(sees.main, SEES_AT), place(reads.main, READS_AT)],
    det: [place(sees.det, SEES_AT), place(reads.det, READS_AT)],
    lbl: [mono(160, 636, "SEES", { anchor: "middle", size: 24, ls: 8, weight: 500 }), mono(1440, 636, "READS", { anchor: "middle", size: 24, ls: 8, weight: 500 })],
  });
}
