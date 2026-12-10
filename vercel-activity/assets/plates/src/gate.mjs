// gate: THE GATE. The film's one idea in a picture. Left, the Vercel account as a locked
// cabinet: its drawers are what an account holds (projects, deploys and domains, README:3-5,
// 30-32; the rest are what README:34-35 says is never shown). Middle, the two short lists as
// two walls with one opening each: 1 decides which projects (workspace.json, README:7-9,
// activity.ts:134-138), 2 which fields (the allowlisted shapes, activity.ts:5-19). Right, room
// for the real page (a mount laid over the plate by the scene).
// The flow follows the code: some projects stop at wall 1 and the rest pass with their
// deploys and domains; IDs, authors and emails, preview URLs and logs stop at wall 2; env
// vars are never read, so their drawer has no line. The cabinet engraves with the layers;
// the padlock (K-0), the walls (K-1, K-2), what passes (K-3) and what stops (K-4) are keyed
// groups the scene reveals on its words.
//
//   node assets/plates/src/gate.mjs

import { W, H, line, circle, rect, path_, centreLine, hatch, ticks, register, mono, note, writePlate, P, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const AX = 342; // the flow axis: the openings and the line to the page
const CAB = { x: 40, y: 160, w: 420, h: 590 };
const WALL = [620, 800];
const OPEN = 24; // half an opening
const DRAWERS = ["PROJECTS", "DEPLOYS", "DOMAINS", "ENV VARS", "TEAM AND USER IDS", "AUTHORS AND EMAILS", "PREVIEW URLS AND LOGS"];
const dy = (i) => CAB.y + 84 + i * 70 + 28; // a drawer's mid line

// ---------------------------------------------------------------- construction
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));
con.push(centreLine(500, AX, 900, AX));
con.push(line(20, 792, 900, 792));
con.push(ticks(20, 792, 900, 792, 44, 5, 5, -1));
for (const x of WALL) con.push(centreLine(x, 214, x, 772, [10, 6]));
con.push(line(CAB.x + CAB.w + 30, CAB.y - 4, CAB.x + CAB.w + 30, 772));

// ---------------------------------------------------------------- the cabinet (the account)
main.push(rect(CAB.x, CAB.y, CAB.w, CAB.h, 16));
main.push(line(CAB.x, CAB.y + 62, CAB.x + CAB.w, CAB.y + 62));
// depth: a side panel to the right, hatched
main.push(path_(`M${P(CAB.x + CAB.w, CAB.y + 16)}L${P(CAB.x + CAB.w + 30, CAB.y - 4)}L${P(CAB.x + CAB.w + 30, CAB.y + CAB.h - 24)}L${P(CAB.x + CAB.w, CAB.y + CAB.h - 4)}`));
det.push(hatch(CAB.x + CAB.w + 6, CAB.y + 10, 20, CAB.h - 40, 9, -60));
for (const fx of [CAB.x + 30, CAB.x + CAB.w - 70]) main.push(rect(fx, CAB.y + CAB.h, 40, 16, 3));
DRAWERS.forEach((name, i) => {
  const y = CAB.y + 84 + i * 70;
  main.push(rect(CAB.x + 26, y, CAB.w - 52, 56, 7));
  det.push(rect(CAB.x + 44, y + 23, 32, 10, 4)); // handle
  det.push(circle(CAB.x + CAB.w - 50, y + 24, 5)); // keyhole
  det.push(line(CAB.x + CAB.w - 50, y + 29, CAB.x + CAB.w - 50, y + 38));
  lbl.push(mono(CAB.x + 96, y + 35, name, { size: 17, ls: 2 }));
});
lbl.push(mono(CAB.x + CAB.w / 2, CAB.y + 40, "THE VERCEL ACCOUNT", { anchor: "middle", size: 20, ls: 4 }));

writePlate("gate", "The gate: a private Vercel account, two short lists, one public page", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed: padlock, walls, flow
const LX = CAB.x + 150, LY = 112; // the padlock, on the cabinet's top
const lock = [
  rect(LX - 26, LY - 8, 52, 42, 7),
  path_(`M${P(LX - 15, LY - 8)}L${P(LX - 15, LY - 22)}A15 15 0 0 1 ${P(LX + 15, LY - 22)}L${P(LX + 15, LY - 8)}`),
  circle(LX, LY + 9, 5),
  line(LX, LY + 14, LX, LY + 24),
  path_(`M${P(LX, LY + 34)}L${P(LX, CAB.y)}`),
  mono(LX + 44, LY + 20, "PRIVATE", { size: 20, ls: 5 }),
];
const wall = (x, bottom, n, what, where) => [
  path_(`M${P(x, 232)}L${P(x, AX - OPEN)}`),
  path_(`M${P(x, AX + OPEN)}L${P(x, bottom)}`),
  path_(`M${P(x - 14, 232)}L${P(x + 14, 232)}`),
  path_(`M${P(x - 14, bottom)}L${P(x + 14, bottom)}`),
  path_(`M${P(x - 10, AX - OPEN)}L${P(x + 10, AX - OPEN)}`),
  path_(`M${P(x - 10, AX + OPEN)}L${P(x + 10, AX + OPEN)}`),
  hatch(x - 9, 236, 9, AX - OPEN - 240, 6, -45),
  hatch(x - 9, AX + OPEN + 4, 9, bottom - AX - OPEN - 8, 6, -45),
  circle(x, 112, 22),
  mono(x, 120, String(n), { anchor: "middle", size: 22, ls: 0, weight: 600 }),
  mono(x, 168, what, { anchor: "middle", size: 16, ls: 2 }),
  note(x, 197, where, { anchor: "middle", size: 21 }),
];
const tee = (x, y) => `M${P(x, y - 10)}L${P(x, y + 10)}`;
const X0 = CAB.x + CAB.w + 44;
// what passes: deploys reach the page; listed projects and their domains join them
const pass = [
  path_(`M${P(X0, dy(1))}L${P(884, AX)}` + arrowHead(884, AX, 0, 13)),
  path_(`M${P(X0, dy(0))}L${P(560, dy(0))}L${P(612, AX - 6)}`),
  path_(`M${P(X0, dy(2))}L${P(560, dy(2))}L${P(612, AX + 6)}`),
];
// what stops: unlisted projects at wall 1; IDs, authors and emails, preview URLs and logs
// (not among the fields) at wall 2
const stop = [
  path_(`M${P(560, dy(0))}L${P(606, dy(0))}` + tee(606, dy(0))),
  ...[4, 5, 6].map((i) => path_(`M${P(X0, dy(i))}L${P(786, dy(i))}` + tee(786, dy(i)))),
];
appendKeyed("gate", {
  0: { w: 3.0, items: lock },
  1: { w: 2.6, items: wall(WALL[0], 470, 1, "WHICH PROJECTS", "workspace.json") },
  2: { w: 2.6, items: wall(WALL[1], 740, 2, "WHICH FIELDS", "src/lib/activity.ts") },
  3: { w: 2.6, items: pass },
  4: { w: 2.2, items: stop },
});
