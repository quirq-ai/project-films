// check: ONE MORE YES. How a deploy's commit message reaches the page (activity.ts:159-175,
// 250-265, 280). The sha and the branch always pass; the message waits on one question:
// is the repo public? The server asks GitHub's REST API for the repo with no token (only
// Accept and User-Agent headers). Only a 200 whose body says "private": false is a yes;
// a 404 (what a private repo answers), a rate limit or a network error fail closed, and the
// row shows "commit <sha>" instead. SHOW_PRIVATE_COMMIT_MESSAGES=true skips the question
// (activity.ts:220, README:22). The deploy, the question and GitHub engrave with the layers;
// the message's row (K-0), the request (K-1), the yes (K-2) and the errors (K-3) are keyed
// groups.
//
//   node assets/plates/src/check.mjs

import { W, H, line, rect, path_, centreLine, hatch, ticks, register, mono, note, writePlate, P, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const D = { x: 30, y: 296, w: 420, h: 250 }; // the deploy
const Q = { x: 600, y: 500, r: 82 }; // the question (a diamond)
const G = { x: 400, y: 130, w: 400, h: 160 }; // GitHub
const YES = { x: 980, y: 280, w: 540, h: 150 };
const NO = { x: 980, y: 560, w: 540, h: 150 };

// ---------------------------------------------------------------- construction
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));
con.push(centreLine(D.x + D.w, Q.y, 1560, Q.y));
con.push(line(20, 782, 1560, 782));
con.push(ticks(20, 782, 1560, 782, 78, 5, 5, -1));

// ---------------------------------------------------------------- one deploy's meta
main.push(rect(D.x, D.y, D.w, D.h, 12));
det.push(line(D.x, D.y + 56, D.x + D.w, D.y + 56));
lbl.push(mono(D.x + 24, D.y + 36, "ONE DEPLOY · meta", { size: 15, ls: 3 }));
const KEYS = [
  ["githubCommitSha", "shown, 7 characters"],
  ["githubCommitRef", "shown, the branch"],
  ["githubCommitMessage", "needs one more yes"],
];
KEYS.forEach(([k, v], i) => {
  const y = D.y + 100 + i * 52;
  lbl.push(mono(D.x + 24, y, k, { size: 17, ls: 0 }));
  lbl.push(note(D.x + D.w - 20, y, v, { anchor: "end", size: 19 }));
  if (i < 2) det.push(line(D.x + 20, y + 20, D.x + D.w - 20, y + 20));
});
// the message waits at the question
main.push(path_(`M${P(D.x + D.w, Q.y)}L${P(Q.x - Q.r - 6, Q.y)}` + arrowHead(Q.x - Q.r - 6, Q.y, 0, 12)));

// ---------------------------------------------------------------- the question
main.push(path_(`M${P(Q.x, Q.y - Q.r)}L${P(Q.x + Q.r, Q.y)}L${P(Q.x, Q.y + Q.r)}L${P(Q.x - Q.r, Q.y)}Z`));
det.push(path_(`M${P(Q.x, Q.y - Q.r + 14)}L${P(Q.x + Q.r - 14, Q.y)}L${P(Q.x, Q.y + Q.r - 14)}L${P(Q.x - Q.r + 14, Q.y)}Z`));
lbl.push(mono(Q.x, Q.y + 7, "PUBLIC?", { anchor: "middle", size: 18, ls: 2 }));

// ---------------------------------------------------------------- GitHub
main.push(rect(G.x, G.y, G.w, G.h, 12));
det.push(line(G.x, G.y + 58, G.x + G.w, G.y + 58));
det.push(hatch(G.x + G.w - 64, G.y + 12, 48, 34, 6, -45));
lbl.push(mono(G.x + 24, G.y + 38, "api.github.com", { size: 21, ls: 0.5 }));
lbl.push(mono(G.x + 24, G.y + 96, "GET /repos/{org}/{repo}", { size: 17, ls: 0 }));
lbl.push(note(G.x + 24, G.y + 132, "headers: Accept and User-Agent only", { size: 19 }));

// ---------------------------------------------------------------- the two outcomes
for (const B of [YES, NO]) {
  main.push(rect(B.x, B.y, B.w, B.h, 12));
  det.push(line(B.x, B.y + 52, B.x + B.w, B.y + 52));
}
lbl.push(mono(YES.x + 24, YES.y + 34, "SHOWN", { size: 19, ls: 5 }));
lbl.push(note(YES.x + 24, YES.y + 92, "the first line of the message", { size: 21 }));
lbl.push(note(YES.x + 24, YES.y + 126, "and the card's GitHub link", { size: 21 }));
lbl.push(mono(NO.x + 24, NO.y + 34, "HIDDEN", { size: 19, ls: 5 }));
lbl.push(note(NO.x + 24, NO.y + 92, "the row reads commit <sha>", { size: 21 }));
lbl.push(note(NO.x + 24, NO.y + 126, "and the card has no GitHub link", { size: 21 }));
lbl.push(mono(40, 760, "SHOW_PRIVATE_COMMIT_MESSAGES=true skips the question · off by default", { size: 14, ls: 1 }));

writePlate("check", "One more yes: GitHub, asked with no token, must call the repo public", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed: ask, yes, errors
const up = Q.x - 22, down = Q.x + 22;
appendKeyed("check", {
  // the message's row, underlined on "yes"
  0: { w: 2.6, items: [path_(`M${P(D.x + 20, D.y + 216)}L${P(D.x + D.w - 20, D.y + 216)}`)] },
  1: {
    w: 2.6,
    items: [
      path_(`M${P(up, Q.y - Q.r - 8)}L${P(up, G.y + G.h + 8)}` + arrowHead(up, G.y + G.h + 8, -Math.PI / 2, 12)),
      path_(`M${P(down, G.y + G.h + 8)}L${P(down, Q.y - Q.r - 8)}` + arrowHead(down, Q.y - Q.r - 8, Math.PI / 2, 12)),
      rect(G.x + G.w + 26, G.y + 72, 150, 40, 20),
      mono(G.x + G.w + 101, G.y + 98, "NO TOKEN", { anchor: "middle", size: 16, ls: 3 }),
    ],
  },
  2: {
    w: 3.0,
    items: [
      path_(`M${P(Q.x + Q.r + 6, Q.y)}L${P(820, Q.y)}L${P(820, YES.y + YES.h / 2)}L${P(YES.x - 8, YES.y + YES.h / 2)}` + arrowHead(YES.x - 8, YES.y + YES.h / 2, 0, 13)),
      mono(834, Q.y - 22, "200, private: false", { size: 15, ls: 0 }),
    ],
  },
  3: {
    w: 2.6,
    items: [
      path_(`M${P(Q.x, Q.y + Q.r + 6)}L${P(Q.x, NO.y + NO.h / 2)}L${P(NO.x - 8, NO.y + NO.h / 2)}` + arrowHead(NO.x - 8, NO.y + NO.h / 2, 0, 13)),
      mono(Q.x + 24, NO.y + NO.h / 2 - 16, "404 · RATE LIMIT · NETWORK ERROR", { size: 14, ls: 1 }),
      note(Q.x + 24, NO.y + NO.h / 2 + 34, "any failure fails closed", { size: 20 }),
    ],
  },
});
