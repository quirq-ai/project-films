// files: WHAT THE LINE IS FOR. A file called my notes, the dated copy that should come out of it,
// and the folder that nobody mentioned. Each is keyed, so that a scene can bring it in on its word:
// K-notes, K-place (the empty place of the copy), K-copy, K-folder (dashed: it is not there).
//
//   node assets/plates/src/files.mjs

import { line, path_, writing, hatch, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { onScreen } from "./stage-geo.mjs";

export const SHEET = { w: 132, h: 168, fold: 34 };
const [W, H, C] = [SHEET.w, SHEET.h, SHEET.fold];
export const PLACES = { notes: [384, 626], copy: [834, 626], folder: [1328, 644] };

/** A line as many short strokes: a thing that is not there (yet). */
function dashed(pts, on = 11, off = 8) {
  let d = "";
  for (let i = 0; i + 1 < pts.length; i++) {
    const [x1, y1] = pts[i], [x2, y2] = pts[i + 1], L = Math.hypot(x2 - x1, y2 - y1), n = Math.max(1, Math.round(L / (on + off)));
    for (let j = 0; j < n; j++) { const a = j / n, b = (j + on / (on + off)) / n; d += `M${P(x1 + (x2 - x1) * a, y1 + (y2 - y1) * a)}L${P(x1 + (x2 - x1) * b, y1 + (y2 - y1) * b)}`; }
  }
  return path_(d);
}
const edge = (x, y) => [[x, y], [x + W - C, y], [x + W, y + C], [x + W, y + H], [x, y + H], [x, y]];
function sheet(x, y, seed) {
  return [
    `<path class="F" d="M${edge(x, y).map(([a, b]) => P(a, b)).join("L")}Z"/>`,
    path_(`M${edge(x, y).map(([a, b]) => P(a, b)).join("L")}Z`), path_(`M${P(x + W - C, y)}L${P(x + W - C, y + C)}L${P(x + W, y + C)}`),
    writing(x + 20, y + 56, W - 42, 6, 17, seed), hatch(x + W - C + 3, y + 8, C - 12, C - 12, 6, -45),
  ];
}
const [nx, ny] = PLACES.notes, [cx, cy] = PLACES.copy, [fx, fy] = PLACES.folder;
const FW = 196, FH = 140;
const shape = [[fx, fy + 24], [fx, fy], [fx + 74, fy], [fx + 92, fy + 24], [fx + FW, fy + 24], [fx + FW, fy + FH], [fx, fy + FH], [fx, fy + 24]];

writePlate("files", "A file, its dated copy, and a folder nobody mentioned", {
  con: [line(nx - 60, ny + H + 14, cx + W + 60, ny + H + 14)], main: [], det: [], acc: [], lbl: [],
});
appendKeyed("files", {
  notes: { w: 2.6, items: sheet(nx, ny, 3) },
  place: { w: 2.2, items: [dashed(edge(cx, cy))] },
  copy: { w: 2.6, items: sheet(cx, cy, 3) },
  folder: { w: 2.4, items: [dashed(shape, 12, 8), dashed([[fx, fy + 46], [fx + FW, fy + 46]], 12, 8)] },
});
onScreen("files");
