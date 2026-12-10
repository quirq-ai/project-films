// catalog: FROM A LIST TO ICONS. How quirq.dev turns the organization's repositories into
// desktop icons (FACTS.md, "How it works" 1 to 3):
//   1 the list: GitHub's REST API, read in the visitor's browser every five minutes
//     (src/lib/quirqLiveApps.ts:13-14), 58 public repos on 10 Dec 2026; the committed snapshot
//     the built pages start from (34 repos, 13 Oct 2026).
//   2 the mapping: quirq.apps.json (35 entries), the real "docs" entry (lines 36-45), and
//     buildQuirqApps (scripts/lib/quirq-catalog.mjs:355-441): 58 apps.
//   3 the filter isDesktopApp = Boolean(app.launchUrl) (:448), an icon's anatomy (glyph 1 of 42,
//     colour 1 of 11) and the desktop: 17 icons, 9 in the left column and 8 in the right.
// The frames, headings and the snapshot engrave first. Keyed groups draw on the words:
// K-1 the live list ("live"), K-2 the glyph ("glyph"), K-3 the colour ("colour"), K-4 the
// website and the filter ("website"), K-5 the seventeen icons ("icons"). L-acc is the
// arrow from the filter to the desktop.
//
//   node assets/plates/src/catalog.mjs

import { W, H, line, circle, rect, path_, centreLine, hatch, ticks, register, mono, note, display, writePlate, P, arrowHead, curveArrow } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const CH = 12; // JetBrains Mono advance at 20 px

// ---------------------------------------------------------------- construction
con.push(line(50, 128, 1560, 128));
con.push(ticks(50, 128, 1560, 128, 60, 5, 5, -1));
con.push(centreLine(505, 140, 505, 840));
con.push(centreLine(1125, 140, 1125, 840));
con.push(centreLine(815, 590, 815, 650));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- headings
lbl.push(mono(50, 112, "1 · THE LIST", { size: 19, ls: 4 }));
lbl.push(mono(540, 112, "2 · THE MAPPING", { size: 19, ls: 4 }));
lbl.push(mono(1160, 112, "3 · THE ICONS", { size: 19, ls: 4 }));

// ---------------------------------------------------------------- 1 · the live list (frame) and the snapshot
main.push(rect(50, 150, 420, 300, 14));
lbl.push(mono(74, 190, "GITHUB REST API", { size: 18, ls: 3 }));
main.push(rect(50, 500, 420, 200, 14));
lbl.push(mono(74, 540, "COMMITTED SNAPSHOT", { size: 18, ls: 3 }));
lbl.push(mono(74, 582, "src/data/quirq-repositories.json", { size: 19, ls: 0 }));
lbl.push(note(74, 624, "the built pages start from it", { size: 24 }));
lbl.push(display(74, 682, "34", { size: 52 }));
lbl.push(mono(136, 676, "REPOS · 13 OCT 2026", { size: 17, ls: 2 }));
det.push(line(74, 560, 446, 560));
// both feed the build
main.push(curveArrow(470, 330, 505, 520, 538, 520, 12));
main.push(curveArrow(470, 600, 505, 560, 538, 545, 12));

// ---------------------------------------------------------------- 2 · the mapping card, the build
main.push(rect(540, 150, 550, 270, 14));
lbl.push(mono(564, 190, "quirq.apps.json · 35 ENTRIES", { size: 18, ls: 3 }));
det.push(line(564, 206, 1066, 206));
lbl.push(mono(564, 234, '"docs": {', { size: 20, ls: 0 }));
lbl.push(mono(564 + 2 * CH, 262, '"name": "Docs",', { size: 20, ls: 0 }));
lbl.push(mono(564, 404, "}", { size: 20, ls: 0 }));
det.push(line(552, 220, 552, 408));

main.push(rect(540, 470, 550, 110, 14));
lbl.push(mono(564, 512, "buildQuirqApps(snapshot, config)", { size: 20, ls: 0 }));
lbl.push(note(564, 552, "drops archived and hidden repos; featured first", { size: 23 }));
main.push(path_(`M${P(815, 580)}L${P(815, 640)}` + arrowHead(815, 640, Math.PI / 2, 11)));
lbl.push(mono(832, 618, "58 APPS", { size: 18, ls: 2 }));

// ---------------------------------------------------------------- 3 · the desktop frame
main.push(rect(1160, 470, 400, 300, 10));
det.push(line(1160, 492, 1560, 492));
for (const dx of [14, 26, 38]) det.push(circle(1160 + dx, 481, 3.2));
det.push(rect(1300, 742, 120, 16, 8));
lbl.push(note(1160, 812, "featured apps lead the left column", { size: 22 }));

// ---------------------------------------------------------------- L-acc: the filter's way to the desktop
acc.push(curveArrow(875, 752, 1010, 760, 1150, 640, 13));

writePlate("catalog", "From a list to icons: GitHub, the mapping, and the apps with a website", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed groups
const groups = {};

// K-1 · the live list
{
  const cx = 424, cy = 336, r = 20;
  groups[1] = {
    w: 2.2,
    items: [
      mono(74, 238, "GET /orgs/quirq-ai/repos", { size: 21, ls: 0 }),
      mono(74, 268, "?type=public&per_page=100", { size: 18, ls: 0 }),
      note(74, 318, "read in the visitor's browser,", { size: 25 }),
      note(74, 350, "again every five minutes", { size: 25 }),
      circle(cx, cy, r),
      path_(`M${P(cx, cy)}L${P(cx, cy - 13)}M${P(cx, cy)}L${P(cx + 9, cy + 4)}`),
      display(74, 425, "58", { size: 64 }),
      mono(156, 418, "REPOS · 10 DEC 2026", { size: 17, ls: 2 }),
    ],
  };
}

// The icon tile (part of K-2): a rounded tile with a page glyph, as a diagram.
const T = { x: 1180, y: 150, s: 160 };
const tile = [
  rect(T.x, T.y, T.s, T.s, 40),
  path_(`M${P(1228, 186)}L${P(1278, 186)}L${P(1298, 206)}L${P(1298, 276)}L${P(1228, 276)}Z`),
  path_(`M${P(1278, 186)}L${P(1278, 206)}L${P(1298, 206)}`),
  path_(`M${P(1240, 230)}L${P(1286, 230)}M${P(1240, 246)}L${P(1286, 246)}M${P(1240, 262)}L${P(1272, 262)}`),
  path_(`M${P(1252, 206)}L${P(1255, 214)}L${P(1263, 217)}L${P(1255, 220)}L${P(1252, 228)}L${P(1249, 220)}L${P(1241, 217)}L${P(1249, 214)}Z`),
];

// K-2 · the glyph: the mapping's icon line, the tile, its leader
groups[2] = {
  w: 2.4,
  items: [
    mono(564 + 2 * CH, 290, '"icon": "document",', { size: 20, ls: 0 }),
    ...tile,
    mono(1260, 342, "Docs", { size: 20, ls: 1, anchor: "middle" }),
    circle(1298, 236, 4.5),
    path_(`M${P(1298, 236)}L${P(1370, 196)}L${P(1384, 196)}`),
    mono(1394, 190, "GLYPH", { size: 17, ls: 3 }),
    note(1394, 220, "1 of 42, else", { size: 22 }),
    note(1394, 246, "a folder", { size: 22 }),
  ],
};

// K-3 · the colour: the mapping's color line, the tile's tint (hatching), its leader
groups[3] = {
  w: 2.0,
  items: [
    mono(564 + 2 * CH, 318, '"color": "blue",', { size: 20, ls: 0 }),
    hatch(1200, 282, 120, 18, 6, -45),
    circle(1322, 292, 4.5),
    path_(`M${P(1322, 292)}L${P(1370, 292)}L${P(1384, 292)}`),
    mono(1394, 286, "COLOUR", { size: 17, ls: 3 }),
    note(1394, 316, "1 of 11, else one", { size: 22 }),
    note(1394, 342, "from its name", { size: 22 }),
  ],
};

// K-4 · the website: the launchUrl lines, the filter funnel, the other 41
groups[4] = {
  w: 2.4,
  items: [
    mono(564 + 2 * CH, 346, '"launchUrl":', { size: 20, ls: 0 }),
    mono(564 + 4 * CH, 374, '"https://docs.quirq.dev/docs/start"', { size: 20, ls: 0 }),
    path_(`M${P(560, 652)}L${P(1070, 652)}L${P(875, 750)}L${P(755, 750)}Z`),
    mono(815, 686, "isDesktopApp(app)", { size: 21, ls: 0, anchor: "middle" }),
    mono(815, 716, "Boolean(app.launchUrl)", { size: 17, ls: 0, anchor: "middle" }),
    note(540, 812, "the other 41 stay in Home, search and menus", { size: 22 }),
    mono(1180, 380, "WEBSITE", { size: 17, ls: 3 }),
    note(1180, 410, "its launchUrl, else its GitHub homepage", { size: 22 }),
  ],
};

// K-5 · the seventeen icons: 9 + 8 tiles, the numeral
{
  const items = [];
  for (let i = 0; i < 9; i++) items.push(rect(1176, 504 + i * 28, 18, 18, 5));
  for (let i = 0; i < 8; i++) items.push(rect(1526, 504 + i * 28, 18, 18, 5));
  items.push(display(1360, 672, "17", { size: 130, anchor: "middle" }));
  items.push(mono(1360, 716, "ICONS · 10 DEC 2026", { size: 17, ls: 2, anchor: "middle" }));
  groups[5] = { w: 2.0, items };
}
appendKeyed("catalog", groups);
