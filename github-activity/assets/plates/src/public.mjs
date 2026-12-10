// public: PUBLIC ONLY. How private repositories are kept out (README:12-14): the GraphQL
// query asks only for `privacy: PUBLIC` (src/lib/github.ts:144), the server checks again with
// `!r.isPrivate` and the owner (github.ts:196, "Belt and braces"), events are kept only when
// their repo is in that public set (github.ts:387), and a repo page outside the set calls
// notFound() ([owner]/[repo]/page.tsx:30-32). The squares are a diagram, not a count. Keyed
// groups: K-1 the query, K-2 the server check, K-3 the events, K-4 the page route; the scene
// mounts the real not-found page to the right of K-4.
//
//   node assets/plates/src/public.mjs

import { W, H, line, circle, rect, path_, centreLine, hatch, ticks, register, mono, note, writePlate, P, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const G1 = 480, G2 = 760, OUT = 930;

// ---------------------------------------------------------------- construction
con.push(centreLine(80, 460, 1080, 460));
for (const x of [G1, G2]) con.push(centreLine(x, 250, x, 830));
con.push(line(80, 850, 1080, 850));
con.push(ticks(80, 850, 1080, 850, 50, 5, 5, 1));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the owners' repositories (a diagram)
main.push(rect(80, 250, 260, 420, 14));
const PRIV = new Set(["0,1", "2,0", "1,3", "3,2", "2,5"]);
for (let r = 0; r < 6; r++)
  for (let c = 0; c < 4; c++) {
    const x = 106 + c * 56, y = 276 + r * 64;
    main.push(rect(x, y, 38, 38, 5));
    if (PRIV.has(`${c},${r}`)) det.push(hatch(x + 1, y + 1, 36, 36, 6, -45));
  }
lbl.push(mono(210, 232, "REPOSITORIES", { anchor: "middle", size: 19, ls: 3 }));
lbl.push(note(210, 700, "hatched: private", { anchor: "middle", size: 21 }));

// the flow: owners, the query, the server, the page
main.push(path_(`M${P(346, 460)}L${P(G1 - 24, 460)}` + arrowHead(G1 - 24, 460, 0, 12)));
main.push(path_(`M${P(G1 + 24, 460)}L${P(G2 - 24, 460)}` + arrowHead(G2 - 24, 460, 0, 12)));
main.push(path_(`M${P(G2 + 24, 460)}L${P(OUT - 46, 460)}` + arrowHead(OUT - 46, 460, 0, 12)));

// the page: public repositories only
main.push(rect(OUT - 40, 250, 130, 420, 12));
for (let r = 0; r < 6; r++) main.push(rect(OUT - 20, 276 + r * 64, 38, 38, 5));
for (let r = 0; r < 6; r++) det.push(line(OUT + 30, 289 + r * 64, OUT + 72, 289 + r * 64));
for (let r = 0; r < 6; r++) det.push(line(OUT + 30, 301 + r * 64, OUT + 58, 301 + r * 64));
lbl.push(mono(OUT + 25, 232, "THE PAGE", { anchor: "middle", size: 19, ls: 3 }));
lbl.push(note(OUT + 25, 700, "65 public, 10 Dec", { anchor: "middle", size: 21 }));

writePlate("public", "Public only: two filters, events from public repos, and not found for the rest", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed groups
const gate = (x) => [
  path_(`M${P(x, 300)}L${P(x, 620)}`),
  rect(x - 18, 300, 36, 320, 8),
  path_(`M${P(x - 18, 380)}L${P(x + 18, 380)}M${P(x - 18, 540)}L${P(x + 18, 540)}`),
];
const stopped = (x, y) => [rect(x, y, 30, 30, 4), hatch(x + 1, y + 1, 28, 28, 6, -45), path_(`M${P(x + 38, y + 4)}L${P(x + 50, y + 26)}M${P(x + 50, y + 4)}L${P(x + 38, y + 26)}`)];

const groups = {
  1: {
    w: 2.6,
    items: [
      ...gate(G1),
      ...stopped(G1 - 92, 360),
      ...stopped(G1 - 92, 530),
      mono(G1, 284, "privacy: PUBLIC", { anchor: "middle", size: 18, ls: 0.5 }),
      note(G1, 656, "asked for in the query", { anchor: "middle", size: 21 }),
      mono(G1, 682, "github.ts:144", { anchor: "middle", size: 14, ls: 1 }),
    ],
  },
  2: {
    w: 2.6,
    items: [
      ...gate(G2),
      mono(G2, 284, "!isPrivate && owner", { anchor: "middle", size: 18, ls: 0.5 }),
      note(G2, 656, "checked again on the server", { anchor: "middle", size: 21 }),
      mono(G2, 682, "github.ts:196", { anchor: "middle", size: 14, ls: 1 }),
    ],
  },
  3: {
    w: 2.2,
    items: [
      ...[0, 1, 2, 3, 4, 5].map((i) => circle(110 + i * 40, 770, 8)),
      path_(`M${P(346, 770)}L${P(G2 - 30, 770)}` + arrowHead(G2 - 30, 770, 0, 11)),
      rect(G2 - 18, 740, 36, 60, 8),
      path_(`M${P(G2 + 24, 770)}L${P(OUT - 72, 770)}L${P(OUT - 72, 640)}L${P(OUT - 48, 640)}` + arrowHead(OUT - 48, 640, 0, 11)),
      mono(540, 756, "EVENTS", { anchor: "middle", size: 17, ls: 3 }),
      note(G2, 830, "kept only if their repo is public", { anchor: "middle", size: 21 }),
      mono(OUT + 34, 800, "github.ts:387", { size: 14, ls: 1 }),
    ],
  },
  4: {
    w: 2.6,
    items: [
      path_(`M${P(OUT + 96, 460)}L${P(1110, 460)}` + arrowHead(1110, 460, 0, 12)),
      mono(1405, 350, "ANY OTHER /owner/repo", { anchor: "middle", size: 16, ls: 1 }),
      mono(1405, 652, "notFound() · [owner]/[repo]/page.tsx:32", { anchor: "middle", size: 14, ls: 0.5 }),
    ],
  },
};
appendKeyed("public", groups);
