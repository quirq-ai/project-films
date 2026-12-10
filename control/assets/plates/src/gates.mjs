// gates: FIVE QUESTIONS (F10). A signed job passes the node's checks in the order the code
// makes them (src/controlled.js:43-87; DESIGN.md:100-121): run before, signed by a trusted
// key (and meant for this node), still fresh, cancelled, allowed by the policy. Each gate is
// a keyed group (K-1 to K-5) the scene draws on its word, with its branch down to where the
// job stops. The accent is the way through to the run, drawn on "policy".
//
//   node assets/plates/src/gates.mjs

import { W, H, line, circle, rect, path_, centreLine, ticks, writing, register, mono, note, file, writePlate, P, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

const Y = 380; // the track
const GX = [330, 555, 780, 1005, 1230];
const POST = 40, TOP = 300, BOT = 460;

// ---------------------------------------------------------------- construction
con.push(centreLine(90, Y, 1510, Y));
con.push(line(110, 732, 1490, 732));
con.push(ticks(110, 732, 1490, 732, 56, 5, 4, 1));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the job and the track
main.push(file(100, Y - 56, 84, 108));
det.push(writing(116, Y - 18, 52, 3, 16, 2));
det.push(circle(170, Y + 36, 12));
det.push(path_(`M${P(164, Y + 36)}L${P(168, Y + 41)}L${P(176, Y + 31)}`));
lbl.push(mono(142, Y + 100, "A SIGNED JOB", { anchor: "middle", size: 18, ls: 3 }));
main.push(line(200, Y, GX[0] - POST - 6, Y));
for (let i = 0; i < GX.length - 1; i++) {
  main.push(line(GX[i] + POST + 6, Y, GX[i + 1] - POST - 6, Y));
  const mx = (GX[i] + GX[i + 1]) / 2;
  det.push(path_(`M${P(mx - 8, Y - 10)}L${P(mx + 4, Y)}L${P(mx - 8, Y + 10)}`));
}
det.push(path_(`M${P(250, Y - 10)}L${P(262, Y)}L${P(250, Y + 10)}`));


// the accent: the way through, to the run
{
  const x0 = GX[4] + POST + 6, cx = 1452, r = 34;
  acc.push(path_(`M${P(x0, Y)}L${P(cx - r - 10, Y)}` + arrowHead(cx - r - 10, Y, 0, 13)));
  acc.push(circle(cx, Y, r));
  acc.push(path_(`M${P(cx - 9, Y - 15)}L${P(cx + 15, Y)}L${P(cx - 9, Y + 15)}Z`));

}

writePlate("gates", "The node's five questions before anything runs", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- the five gates (keyed)
const GATES = [
  [["RUN BEFORE?"], ["at most once"], "SKIPPED"],
  [["SIGNED BY A", "TRUSTED KEY?"], ["and meant", "for this node"], "REJECTED"],
  [["STILL FRESH?"], ["not expired,", "not future-dated"], "REJECTED"],
  [["CANCELLED?"], ["by a signed", "cancel"], "CANCELLED"],
  [["ALLOWED BY", "ITS POLICY?"], ["a rule must", "name it"], "REJECTED"],
];
const groups = {};
GATES.forEach(([q, n, out], i) => {
  const x = GX[i];
  const items = [
    line(x - POST, TOP, x - POST, BOT),
    line(x + POST, TOP, x + POST, BOT),
    line(x - POST - 12, TOP, x + POST + 12, TOP),
    circle(x, 128, 19),
    mono(x, 135, String(i + 1), { anchor: "middle", size: 19, ls: 0, weight: 600 }),
    path_(`M${P(x, BOT + 4)}L${P(x, 640)}` + arrowHead(x, 640, Math.PI / 2, 11)),
    mono(x, 678, out, { anchor: "middle", size: 16, ls: 3 }),
  ];
  q.forEach((s, j) => items.push(mono(x, 186 + j * 26, s, { anchor: "middle", size: 18, ls: 2 })));
  const ny = 186 + q.length * 26 + 8;
  n.forEach((s, j) => items.push(note(x, ny + j * 23, s, { anchor: "middle", size: 20 })));
  groups[i + 1] = { w: 2.6, items };
});
// where a stopped job ends (DESIGN.md:120), and the run's label
groups.stop = {
  w: 2,
  items: [
    mono(780, 772, "STOPPED HERE, NOTHING RUNS", { anchor: "middle", size: 18, ls: 3 }),
    note(780, 808, "and a rejected job still gets a signed result, with the reason", { anchor: "middle", size: 22 }),
  ],
};
groups.run = { w: 2, items: [mono(1452, Y + 34 + 40, "RUN", { anchor: "middle", size: 20, ls: 5 })] };
appendKeyed("gates", groups);
