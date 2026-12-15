// commits: WHAT TWO COMMITS WRITE. The lab's first commit on the left (a note, two lists, two
// files), the second on the right (a note, a list, a file), and the one thing they share, the
// src folder, in the middle. Every name is the lab's (lab/out.txt, steps 1 and 2). Nothing is in
// the five layers except the guides: each object is a keyed group the scene draws on its word.
//
//   node assets/plates/src/commits.mjs

import { line, rect, path_, centreLine, file, hatch, writing, mono, note, display, writePlate, P, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
con.push(centreLine(330, 80, 330, 830), centreLine(800, 480, 800, 830), centreLine(1270, 80, 1270, 830));
con.push(line(90, 298, 1510, 298), line(90, 482, 1510, 482), line(90, 634, 1510, 634));
writePlate("commits", "What two commits write", { con, main, det, acc, lbl });

const head = (x, y, w, kind, name) => [
  path_(`M${P(x, y + 44)}L${P(x + w, y + 44)}`),
  mono(x + 20, y + 30, kind, { size: 20, ls: 4 }),
  mono(x + w - 20, y + 30, name, { anchor: "end", size: 22, ls: 0.5, weight: 600 }),
];
const row = (x, y, w, a, b) => [mono(x + 20, y, a, { size: 22, ls: 0 }), mono(x + w - 20, y, b, { anchor: "end", size: 22, ls: 0 })];
const cubic = (x1, y1, cx1, cy1, cx2, cy2, x2, y2, s = 14) =>
  path_(`M${P(x1, y1)}C${P(cx1, cy1)} ${P(cx2, cy2)} ${P(x2, y2)}` + arrowHead(x2, y2, Math.atan2(y2 - cy2, x2 - cx2), s));

const commit = (x, y, name, tree, when, msg) => [
  rect(x, y, 400, 170, 10), ...head(x, y, 400, "COMMIT", name),
  ...row(x, y + 78, 400, "tree", tree),
  ...row(x, y + 110, 400, "Ada", when),
  note(x + 20, y + 152, msg, { size: 31 }),
];
const tree = (x, y, w, name, rows) => [rect(x, y, w, 52 + rows.length * 36, 10), ...head(x, y, w, "LIST", name), ...rows.flatMap(([a, b], i) => row(x, y + 78 + i * 36, w, a, b))];
const sheet = (x, y, w, h, text, name, size = 44) => [
  file(x, y, w, h, 0.24),
  writing(x + 22, y + h - 52, w - 44, 3, 17, x),
  display(x + w / 2, y + h * 0.48, text, { anchor: "middle", size }),
  mono(x + w / 2, y + h + 31, name, { anchor: "middle", size: 22, ls: 0.5, weight: 600 }),
];

appendKeyed("commits", {
  // the first commit
  readme: { w: 2.6, items: [...sheet(184, 592, 152, 188, "hello", "ce01362"), mono(172, 622, "README", { anchor: "end", size: 20, ls: 1 })] },
  mainc: { w: 2.6, items: [...sheet(732, 660, 136, 128, "main.c", "31dbf45", 33)] },
  src: { w: 2.6, items: [...tree(620, 508, 360, "76ccf78", [["main.c", "31dbf45"]]), path_(`M${P(800, 596)}L${P(800, 652)}` + arrowHead(800, 652, Math.PI / 2, 14)), mono(606, 538, "src", { anchor: "end", size: 22, ls: 1 })] },
  root: { w: 2.6, items: [...tree(130, 330, 400, "9b32d5e", [["README", "ce01362"], ["src", "76ccf78"]]), path_(`M${P(260, 454)}L${P(260, 584)}` + arrowHead(260, 584, Math.PI / 2, 14)), cubic(530, 438, 640, 438, 716, 440, 738, 500)] },
  c1: { w: 2.6, items: [...commit(130, 96, "91c3c7a", "9b32d5e", "16 Dec 09:00", "First commit"), path_(`M${P(330, 266)}L${P(330, 322)}` + arrowHead(330, 322, Math.PI / 2, 14))] },
  // the second
  readme2: { w: 2.6, items: [...sheet(1264, 592, 152, 188, "hello, again", "8048f6b", 29), mono(1428, 622, "README", { size: 20, ls: 1 })] },
  root2: { w: 2.6, items: [...tree(1070, 330, 400, "d32a321", [["README", "8048f6b"], ["src", "76ccf78"]]), path_(`M${P(1340, 454)}L${P(1340, 584)}` + arrowHead(1340, 584, Math.PI / 2, 14))] },
  c2: { w: 2.6, items: [...commit(1070, 96, "7d77d73", "d32a321", "16 Dec 09:05", "Second commit"), path_(`M${P(1270, 266)}L${P(1270, 322)}` + arrowHead(1270, 322, Math.PI / 2, 14))] },
  same: { w: 3.6, items: [cubic(1070, 438, 960, 438, 884, 440, 862, 500), note(1046, 520, "the old list, used again", { size: 31 })] },
  parent: { w: 2.6, items: [path_(`M${P(1062, 180)}L${P(540, 180)}` + arrowHead(540, 180, Math.PI, 14)), note(800, 160, "the commit before it", { anchor: "middle", size: 31 })] },
});
