// windows: ONE ADDRESS, ONE WINDOW. What a click on a desktop icon does (FACTS.md, "How it
// works" 4 and 5):
//   1 the icon is a link with state { newWindow: true } (src/components/OSIcons/AppIcon.tsx:57)
//     to /launch/<repo> (src/lib/quirqApps.ts:47-50); 3 of the 17 icons frame their site, 14
//     open their repository window instead (src/components/Desktop/index.tsx:19-39).
//   2 the address is the window's key (src/context/App.tsx:852).
//   3 an open window comes to the front (:986-988, bringToFront); a new one is added on top,
//     zIndex windows.length + 1 (:896, :1013).
//   4 inside a launch window: trusted origins (quirq.apps.json:4-9) are framed at once; any other
//     page is asked about through /api/frame-check, which reads status and headers, never the
//     body (src/api/frame-check.ts:7-11); a refusal shows "Oops" with Open in new tab
//     (src/templates/quirq-launch.tsx:40-42, 175-179).
// Keyed groups: K-1 the address ("address"), K-2 a new window ("new"), K-3 an open one comes
// forward ("forward"), K-4 the refusal ("refused"). L-acc underlines the address on "window".
//
//   node assets/plates/src/windows.mjs

import { W, H, line, circle, rect, path_, centreLine, hatch, ticks, register, mono, note, writePlate, P, arrowHead, arrow, curveArrow } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- construction
con.push(line(50, 128, 1560, 128));
con.push(ticks(50, 128, 1560, 128, 60, 5, 5, -1));
con.push(line(50, 548, 1560, 548));
con.push(ticks(50, 548, 1560, 548, 60, 5, 5, -1));
con.push(centreLine(440, 140, 440, 480));
con.push(centreLine(50, 220, 1060, 220));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- headings
lbl.push(mono(50, 112, "1 · THE CLICK", { size: 19, ls: 4 }));
lbl.push(mono(470, 112, "2 · THE ADDRESS", { size: 19, ls: 4 }));
lbl.push(mono(1090, 112, "3 · THE WINDOWS", { size: 19, ls: 4 }));
lbl.push(mono(50, 532, "4 · INSIDE A LAUNCH WINDOW", { size: 19, ls: 4 }));

// ---------------------------------------------------------------- 1 · the click: an icon and its link
main.push(rect(150, 152, 116, 116, 30));
det.push(path_(`M${P(184, 176)}L${P(220, 176)}L${P(234, 190)}L${P(234, 244)}L${P(184, 244)}Z`));
det.push(path_(`M${P(220, 176)}L${P(220, 190)}L${P(234, 190)}`));
det.push(path_(`M${P(194, 212)}L${P(226, 212)}M${P(194, 224)}L${P(226, 224)}M${P(194, 236)}L${P(214, 236)}`));
lbl.push(mono(208, 298, "Docs", { size: 20, ls: 1, anchor: "middle" }));
lbl.push(mono(50, 350, '<Link to="/launch/docs"', { size: 18, ls: 0 }));
lbl.push(mono(74, 378, "state={{ newWindow: true }}>", { size: 18, ls: 0 }));
lbl.push(note(50, 430, "3 of 17 icons frame their site;", { size: 22 }));
lbl.push(note(50, 458, "14 open their repository window", { size: 22 }));
main.push(arrow(290, 220, 458, 220, 12));

// ---------------------------------------------------------------- 3 · the question, and the two window stacks (frames)
main.push(path_(`M${P(850, 220)}L${P(930, 156)}L${P(1010, 220)}L${P(930, 284)}Z`));
lbl.push(mono(930, 227, "OPEN?", { size: 19, ls: 2, anchor: "middle" }));
main.push(arrow(760, 220, 846, 220, 12));
// the stacks' outlines (existing windows)
const stack = (x, y) => [rect(x, y, 190, 112, 10), rect(x + 26, y + 18, 190, 112, 10)];
for (const s of stack(1090, 150)) main.push(s);
for (const s of stack(1090, 340)) main.push(s);

// ---------------------------------------------------------------- 4 · inside a launch window
main.push(rect(50, 580, 340, 220, 12));
det.push(line(50, 610, 390, 610));
for (const dx of [16, 30, 44]) det.push(circle(50 + dx, 595, 3.4));
lbl.push(mono(120, 601, "/launch/docs", { size: 15, ls: 0 }));
det.push(hatch(70, 628, 300, 156, 14, -45));
lbl.push(note(50, 836, "may this page be framed?", { size: 22 }));
main.push(curveArrow(390, 650, 420, 625, 456, 625, 11));
main.push(curveArrow(390, 740, 420, 755, 456, 755, 11));
// trusted origins
lbl.push(mono(470, 600, "TRUSTED ORIGINS", { size: 17, ls: 3 }));
lbl.push(mono(470, 634, "docs · quitter · research · wiki", { size: 18, ls: 0 }));
lbl.push(note(470, 664, "on quirq.dev: framed at once", { size: 22 }));
// any other page
lbl.push(mono(470, 730, "ANY OTHER PAGE", { size: 17, ls: 3 }));
lbl.push(mono(470, 764, "GET /api/frame-check", { size: 18, ls: 0 }));
lbl.push(note(470, 796, "reads its headers, never its body", { size: 22 }));
// outcome: framed
main.push(arrow(860, 640, 960, 640, 11));
main.push(rect(976, 590, 150, 96, 10));
det.push(line(976, 610, 1126, 610));
det.push(hatch(988, 620, 126, 56, 10, -45));
lbl.push(note(1146, 646, "framed in the window", { size: 22 }));
main.push(arrow(860, 760, 960, 760, 11));
lbl.push(mono(1300, 742, "GITHUB AND SHARED HOSTS", { size: 15, ls: 2 }));
lbl.push(note(1300, 770, "are refused without asking", { size: 22 }));

// ---------------------------------------------------------------- L-acc: the address is the key
acc.push(line(480, 246, 742, 246));

writePlate("windows", "One address, one window: the click, the key, the stack and the frame check", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed groups
const groups = {};
// K-1 · the address
groups[1] = {
  w: 2.4,
  items: [
    mono(480, 232, "/launch/docs", { size: 36, ls: 0 }),
    note(480, 300, "the address is the window's key", { size: 24 }),
    mono(480, 340, "windowKey = element.props.location.pathname", { size: 17, ls: 0 }),
  ],
};
// K-2 · a new window: on top
groups[2] = {
  w: 2.6,
  items: [
    path_(`M${P(970, 254)}Q${P(1010, 330)} ${P(1080, 396)}` + arrowHead(1080, 396, Math.atan2(396 - 330, 1080 - 1010), 12)),
    mono(984, 362, "NO", { size: 16, ls: 2 }),
    rect(1142, 394, 190, 112, 10),
    line(1142, 414, 1332, 414),
    hatch(1150, 400, 174, 10, 5, -45),
    mono(1356, 400, "A NEW ONE", { size: 17, ls: 3 }),
    note(1356, 430, "opens on top:", { size: 22 }),
    mono(1356, 462, "zIndex:", { size: 17, ls: 0 }),
    mono(1356, 488, "windows.length + 1", { size: 17, ls: 0 }),
  ],
};
// K-3 · an open one: comes forward
groups[3] = {
  w: 2.6,
  items: [
    path_(`M${P(970, 186)}Q${P(1010, 150)} ${P(1082, 150)}` + arrowHead(1082, 150, 0, 12)),
    mono(1028, 178, "YES", { size: 16, ls: 2 }),
    path_(`M${P(1100, 200)}C${P(1060, 250)} ${P(1150, 300)} ${P(1230, 284)}` + arrowHead(1230, 284, Math.atan2(284 - 300, 1230 - 1150), 12)),
    rect(1142, 204, 190, 112, 10),
    hatch(1150, 210, 174, 10, 5, -45),
    mono(1356, 186, "AN OPEN ONE", { size: 17, ls: 3 }),
    note(1356, 216, "comes forward:", { size: 22 }),
    mono(1356, 246, "bringToFront", { size: 17, ls: 0 }),
  ],
};
// K-4 · refused: Oops, and a new tab
groups[4] = {
  w: 2.4,
  items: [
    rect(976, 714, 300, 112, 12),
    mono(996, 750, "Oops, it's incompatible", { size: 17, ls: 0 }),
    rect(996, 770, 196, 38, 19),
    mono(1094, 795, "Open in new tab", { size: 16, ls: 0, anchor: "middle" }),
    path_(`M${P(1206, 798)}L${P(1218, 786)}M${P(1210, 786)}L${P(1218, 786)}L${P(1218, 794)}`),
  ],
};
appendKeyed("windows", groups);
