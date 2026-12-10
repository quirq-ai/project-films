// sources: ON THE SERVER. Where every number on the page comes from (src/lib/github.ts):
// GitHub's GraphQL and REST APIs on the left, the Next.js server in the middle (the only place
// the token lives, `import "server-only"`), the page on the right, which gets HTML and no
// token. The five kinds of request are keyed groups (K-a to K-e) the scene draws on the words
// that name them; the counts are those of one refresh with the 65 public repos of
// 10 Dec 2026 (FACTS.md). K-srv (the server outline) and K-key (the token) are the accent.
//
//   node assets/plates/src/sources.mjs

import { W, H, line, circle, rect, path_, centreLine, hatch, ticks, writing, register, mono, note, display, writePlate, P, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- construction
for (const x of [245, 1125, 1445]) con.push(centreLine(x, 170, x, 800));
con.push(line(90, 812, 1550, 812));
con.push(ticks(90, 812, 1550, 812, 73, 5, 5, 1));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- GitHub: GraphQL above, REST below
main.push(rect(90, 215, 310, 560, 16));
main.push(rect(115, 250, 260, 360, 10));
main.push(rect(115, 640, 260, 110, 10));
det.push(hatch(92, 217, 21, 556, 9, -45));
det.push(hatch(377, 217, 21, 556, 9, -45));
det.push(writing(140, 500, 210, 3, 20, 5));

// ---------------------------------------------------------------- the server
main.push(rect(1000, 250, 250, 500, 14));
det.push(writing(1030, 300, 190, 8, 24, 2));

// ---------------------------------------------------------------- the page (a browser window)
main.push(rect(1340, 330, 210, 300, 10));
main.push(line(1340, 354, 1550, 354));
for (const dx of [14, 26, 38]) det.push(circle(1340 + dx, 342, 3.6));
for (let i = 0; i < 5; i++) det.push(rect(1354 + i * 38, 368, 32, 24, 3));
const bars = [5, 4, 30, 9, 17, 16, 13, 5, 4, 3, 4, 12];
bars.forEach((v, i) => det.push(line(1358 + i * 9, 470, 1358 + i * 9, 470 - v * 2.2)));
det.push(writing(1470, 412, 66, 4, 15, 4));
for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) det.push(rect(1354 + c * 64, 490 + r * 62, 56, 52, 4));
main.push(path_(`M${P(1254, 480)}L${P(1334, 480)}` + arrowHead(1334, 480, 0, 11)));

// ---------------------------------------------------------------- labels
lbl.push(mono(245, 196, "GITHUB", { anchor: "middle", size: 21, ls: 4 }));
lbl.push(display(245, 432, "GraphQL", { anchor: "middle", size: 44 }));
lbl.push(mono(245, 462, "api.github.com/graphql", { anchor: "middle", size: 14, ls: 0.5 }));
lbl.push(display(245, 700, "REST", { anchor: "middle", size: 40 }));
lbl.push(mono(245, 728, "api.github.com", { anchor: "middle", size: 14, ls: 0.5 }));
lbl.push(mono(1125, 232, "THE SERVER", { anchor: "middle", size: 21, ls: 4 }));
lbl.push(mono(1445, 312, "THE PAGE", { anchor: "middle", size: 21, ls: 4 }));
lbl.push(mono(1294, 466, "HTML", { anchor: "middle", size: 15, ls: 2 }));
lbl.push(note(1445, 672, "no token here", { anchor: "middle", size: 23 }));
lbl.push(mono(1125, 790, "src/lib/github.ts · server-only", { anchor: "middle", size: 15, ls: 1 }));

writePlate("sources", "On the server: what the page asks GitHub for, and where the token stays", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed: the server outline and the token
const groups = {
  srv: { w: 3.2, items: [rect(986, 236, 278, 528, 22)] },
  key: {
    w: 3,
    items: [
      circle(1076, 640, 22),
      circle(1076, 640, 8),
      path_(`M${P(1098, 640)}L${P(1186, 640)}M${P(1160, 640)}L${P(1160, 658)}M${P(1176, 640)}L${P(1176, 652)}`),
      mono(1125, 700, "READ-ONLY TOKEN", { anchor: "middle", size: 17, ls: 3 }),
      note(1125, 730, "it never leaves the server", { anchor: "middle", size: 21 }),
    ],
  },
};

// ---------------------------------------------------------------- keyed: the five requests, server to GitHub
// [key, y, name, count, detail]
const ROWS = [
  ["a", 300, "REPOSITORIES", "×2", "the first 100 public repos of each owner"],
  ["b", 385, "COMMITS PER WEEK", "×9", "12 weekly counts, 8 repos a query"],
  ["c", 470, "PRS AND ISSUES, 7 DAYS", "×1", "three search counts"],
  ["d", 555, "COMMIT AND PR TITLES", "×1", "one lookup for the feed"],
  ["e", 695, "EVENTS", "×9", "3 pages of 100 per org, 1 call per user repo"],
];
for (const [k, y, name, n, detail] of ROWS) {
  groups[k] = {
    w: 2.4,
    items: [
      circle(990, y, 6),
      path_(`M${P(982, y)}L${P(386, y)}` + arrowHead(386, y, Math.PI, 13)),
      mono(690, y - 14, name, { anchor: "middle", size: 18, ls: 2 }),
      mono(962, y - 14, n, { anchor: "end", size: 19, ls: 1, weight: 600 }),
      note(690, y + 30, detail, { anchor: "middle", size: 21 }),
    ],
  };
}
appendKeyed("sources", groups);
