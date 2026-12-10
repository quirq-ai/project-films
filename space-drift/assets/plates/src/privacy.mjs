// privacy: NOTHING UPLOADED. Inside the device: the chosen folder is opened with read
// permission only (live main.js:994, showDirectoryPicker({ mode: "read" })) and the map is
// built from names and sizes, no file bytes (public/folder-source.js:150); hidden names,
// build folders and key files are skipped (folder-source.js:6 to :12). Across the wall: the
// only traffic while we filmed was the app's own files coming in (our request log: 66 GETs
// to the app's own host, none with a body, none to /api/), which is what the project's own
// test asserts (scripts/verify-sample.mjs:183). All of it is in FACTS.md.
// Keyed groups the scene draws on its words: K-names ("names"), K-never ("never"),
// K-host ("network"), K-out ("only").
//
//   node assets/plates/src/privacy.mjs

import { W, H, line, circle, ellipse, rect, path_, folder, file, writing, arrow, register, mono, note, writePlate, P, centreLine, hatch } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- construction
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the device wall
const DX0 = 300, DY0 = 90, DX1 = 1130, DY1 = 720;
main.push(rect(DX0, DY0, DX1 - DX0, DY1 - DY0, 26));
det.push(rect(DX0 + 10, DY0 + 10, DX1 - DX0 - 20, DY1 - DY0 - 20, 18));
lbl.push(mono(DX0 + 34, DY0 + 50, "THIS DEVICE", { size: 19, ls: 5 }));

// the folder and its files
main.push(folder(360, 190, 128, 92));
det.push(line(374, 238, 474, 238));
lbl.push(mono(424, 318, "public-repos/", { anchor: "middle", size: 18, ls: 1 }));
[[350, 360], [400, 372], [450, 384]].forEach(([x, y], i) => {
  main.push(file(x, y, 64, 82));
  det.push(writing(x + 10, y + 26, 40, 3, 14, i + 2));
});

// the app in a browser tab: a planet and a molecule
const TX0 = 760, TY0 = 170, TX1 = 1080, TY1 = 470;
main.push(rect(TX0, TY0, TX1 - TX0, TY1 - TY0, 12));
main.push(line(TX0, TY0 + 40, TX1, TY0 + 40));
for (let i = 0; i < 3; i++) det.push(circle(TX0 + 22 + i * 17, TY0 + 20, 5));
det.push(rect(TX0 + 84, TY0 + 10, TX1 - TX0 - 104, 20, 10));
const pcx = 870, pcy = 330, pr = 62;
main.push(circle(pcx, pcy, pr));
det.push(ellipse(pcx, pcy, pr, pr * 0.28));
det.push(ellipse(pcx, pcy, pr * 0.42, pr));
const mcx = 1000, mcy = 380;
det.push(circle(mcx, mcy, 46));
for (let i = 0; i < 6; i++) {
  const a = -Math.PI / 2 + (i / 6) * Math.PI * 2, r = [9, 8, 7, 7, 6, 5][i];
  main.push(circle(mcx + Math.cos(a) * 30, mcy + Math.sin(a) * 30, r));
}
main.push(circle(mcx, mcy, 10));
lbl.push(mono(920, 510, "the map, in a browser tab", { anchor: "middle", size: 17, ls: 1 }));

// the picker and what it leaves out
lbl.push(mono(340, 538, "showDirectoryPicker({ mode: \"read\" })", { size: 17, ls: 0.5 }));
lbl.push(mono(340, 562, "main.js:994", { size: 14, ls: 1 }));
lbl.push(mono(340, 612, "skipped: dot-names, node_modules, build,", { size: 15, ls: 0.5 }));
lbl.push(mono(340, 634, "key files (.pem .key .p12 ...)", { size: 15, ls: 0.5 }));
lbl.push(mono(340, 658, "folder-source.js:6", { size: 14, ls: 1 }));

// ---------------------------------------------------------------- keyed: names and sizes reach the map
const names = [arrow(506, 236, 744, 236, 13)];
const namesText = [
  mono(625, 222, "names, sizes", { anchor: "middle", size: 19, ls: 1 }),
  mono(625, 262, "folder-source.js:150", { anchor: "middle", size: 14, ls: 1 }),
];

// ---------------------------------------------------------------- keyed: what files hold does not
const never = [
  centreLine(522, 410, 744, 410, [14, 9]),
  path_(`M${P(744 - 12, 410 - 7)}L${P(744, 410)}L${P(744 - 12, 410 + 7)}`),
  path_(`M${P(618, 392)}L${P(650, 428)}M${P(650, 392)}L${P(618, 428)}`),
];
const neverText = [
  mono(634, 378, "what files hold", { anchor: "middle", size: 17, ls: 1 }),
  mono(634, 454, "no bytes read to map", { anchor: "middle", size: 14, ls: 1 }),
];

// ---------------------------------------------------------------- keyed: the app's host and its files coming in
const HX = 1270, HY = 200;
const host = [];
for (let i = 0; i < 3; i++) {
  host.push(rect(HX, HY + i * 46, 200, 38, 8));
  host.push(circle(HX + 22, HY + 19 + i * 46, 4));
  host.push(line(HX + 120, HY + 19 + i * 46, HX + 180, HY + 19 + i * 46));
}
host.push(arrow(1262, 262, 1094, 262, 13));
const hostText = [
  mono(HX + 100, HY + 176, "the app's own host", { anchor: "middle", size: 17, ls: 1 }),
  mono(1148, 248, "app files", { size: 16, ls: 1 }),
  mono(1148, 290, "GET", { size: 16, ls: 2 }),
];

// ---------------------------------------------------------------- keyed: nothing goes out
const out = [
  arrow(1094, 420, 1262, 420, 13),
  path_(`M${P(1182, 402)}L${P(1214, 438)}M${P(1214, 402)}L${P(1182, 438)}`),
];
const outText = [
  mono(1148, 392, "your files", { size: 16, ls: 1 }),
  mono(1148, 466, "none sent", { size: 16, ls: 1 }),
  note(1196, 560, "the project's own test:", { size: 22 }),
  note(1196, 590, "no API calls, no uploads", { size: 22 }),
  mono(1196, 616, "verify-sample.mjs:183", { size: 14, ls: 1 }),
];

// ---------------------------------------------------------------- accent: a padlock on the wall
const LX = 715, LY = DY1;
acc.push(path_(`M${P(LX - 15, LY - 10)}L${P(LX - 15, LY - 26)}Q${P(LX - 15, LY - 44)} ${P(LX, LY - 44)}Q${P(LX + 15, LY - 44)} ${P(LX + 15, LY - 26)}L${P(LX + 15, LY - 10)}`));
acc.push(rect(LX - 24, LY - 12, 48, 36, 6));
acc.push(circle(LX, LY + 4, 4));

writePlate("privacy", "Nothing uploaded: names and sizes in, the app's files in, nothing out", { con, main, det, acc, lbl });
appendKeyed("privacy", {
  names: { tone: "acc", w: 2.8, items: names, texts: namesText },
  never: { tone: "det", w: 2.2, items: never, texts: neverText },
  host: { tone: "main", w: 2.2, items: host, texts: hostText },
  out: { tone: "acc", w: 2.8, items: out, texts: outText },
});
