// account: FIVE IN, THREE OUT. The LOCAL RUN's made-up account as the stand-in API serves it
// (five projects, FACTS.md "The local run"), and the scratch copy's workspace.json (three
// made-up repos). The code keeps a project only if it is linked to GitHub and its org/repo
// is in that list (activity.ts:134-138): example-site, example-app and example-docs match;
// example-blog's repo is not listed; example-sandbox has no Git link. The rows and the file
// engrave with the layers; the three matches (K-1), the two stops (K-2, K-3) and the way out
// to the page (K-4) are keyed groups the scene draws on its words.
//
//   node assets/plates/src/account.mjs

import { W, H, line, rect, path_, centreLine, ticks, register, mono, note, file, folder, writePlate, P, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const ROWS = [
  ["example-site", "github · example-org/example-site", "nextjs"],
  ["example-app", "github · example-org/example-app", "vite"],
  ["example-docs", "github · example-org/example-docs", "astro"],
  ["example-blog", "github · example-org/example-blog", "nextjs"],
  ["example-sandbox", "no Git link", ""],
];
const RX = 20, RW = 480, RH = 72;
const cy = (i) => 190 + i * 95;
const F = { x: 600, y: 170, w: 300, h: 370 };
const REPO_Y = [326, 360, 394];

// ---------------------------------------------------------------- construction
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));
con.push(line(RX, 140, RX + RW, 140));
con.push(ticks(RX, 140, RX + RW, 140, 24, 5, 4, -1));
con.push(centreLine(F.x + F.w, 360, 1030, 360));

// ---------------------------------------------------------------- the five projects
ROWS.forEach(([name, link, fw], i) => {
  const c = cy(i);
  main.push(rect(RX, c - RH / 2, RW, RH, 10));
  det.push(folder(RX + 12, c - 16, 22, 17));
  lbl.push(mono(RX + 44, c - 2, name, { size: 22, ls: 0.5 }));
  lbl.push(mono(RX + 44, c + 23, link, { size: 15, ls: 0.5 }));
  if (fw) lbl.push(note(RX + RW - 20, c + 4, fw, { anchor: "end", size: 21 }));
});
lbl.push(mono(RX, 122, "STAND-IN VERCEL API · 5 MADE-UP PROJECTS", { size: 16, ls: 3 }));

// ---------------------------------------------------------------- the list (the scratch copy)
main.push(file(F.x, F.y, F.w, F.h, 0.16));
det.push(line(F.x + 20, F.y + 62, F.x + F.w - 60, F.y + 62));
lbl.push(mono(F.x + 24, F.y + 44, "workspace.json", { size: 20, ls: 0.5 }));
lbl.push(mono(F.x + 24, F.y + 96, "LOCAL RUN COPY", { size: 13, ls: 3 }));
lbl.push(mono(F.x + 24, 292, '"repos": [', { size: 15, ls: 0 }));
["example-org/example-site", "example-org/example-app", "example-org/example-docs"].forEach((r, i) =>
  lbl.push(mono(F.x + 40, REPO_Y[i], `"${r}"${i < 2 ? "," : ""}`, { size: 15, ls: 0 })),
);
lbl.push(mono(F.x + 24, 428, "]", { size: 15, ls: 0 }));
det.push(line(F.x + 20, 470, F.x + F.w - 20, 470));
lbl.push(note(F.x + 24, 504, "the real file lists 7 repos", { size: 19 }));

writePlate("account", "Five made-up projects, a list of three repos, three on the page", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed: matches, stops, out
const to = (x1, y1, x2, y2) => path_(`M${P(x1, y1)}L${P(x2, y2)}` + arrowHead(x2, y2, Math.atan2(y2 - y1, x2 - x1), 12));
const tee = (x, y) => `M${P(x, y - 11)}L${P(x, y + 11)}`;
// a strike through the name only (JetBrains Mono at 22 px: about 13.7 px a character)
const strike = (i) => path_(`M${P(RX + 40, cy(i) - 8)}L${P(RX + 50 + ROWS[i][0].length * 13.7, cy(i) - 8)}`);
appendKeyed("account", {
  1: { w: 2.4, items: [0, 1, 2].map((i) => to(RX + RW + 6, cy(i), F.x + 30, REPO_Y[i] - 5)) },
  2: { w: 2.6, items: [path_(`M${P(RX + RW + 6, cy(3))}L${P(F.x - 14, cy(3))}` + tee(F.x - 14, cy(3))), strike(3), mono(RX + RW + 10, cy(3) + 30, "NOT LISTED", { size: 12, ls: 0.5 })] },
  3: { w: 2.6, items: [path_(`M${P(RX + RW + 6, cy(4))}L${P(F.x - 14, cy(4))}` + tee(F.x - 14, cy(4))), strike(4), mono(RX + RW + 10, cy(4) + 30, "NO GIT LINK", { size: 12, ls: 0.5 })] },
  4: { w: 2.6, items: [to(F.x + F.w + 8, 360, 1016, 360), mono(962, 394, "3 PROJECTS", { anchor: "middle", size: 15, ls: 2 })] },
});
