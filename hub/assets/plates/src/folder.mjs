// folder: THE WHOLE HUB, ONE FOLDER. `hub clone acme` then `hub sync --watch --auto`
// (README:74-77; cli/src/hubsync.ts:1-9): a clone of every project side by side, kept current
// by one process with one connection. It follows two tables: a new row in project is cloned
// (hubsync.ts:94, 140-149), a moved row in git_ref wakes that project's autosync
// (hubsync.ts:104-105, 199), which also steps every 3 s (cli.ts:864). A conflict pauses only
// its project (hubsync.ts:8-9, 182-191). The hub, the cable and the folder with docs, euler
// and site engrave first; then, keyed on the words: notes arriving by itself (K-5, the
// accent, "arrive"), docs paused by a conflict (K-2, "conflict") and the others carrying on
// (K-3, "only").
//
//   node assets/plates/src/folder.mjs

import { W, H, line, circle, rect, path_, centreLine, ticks, register, mono, note, writePlate, P, arrowHead, hatch, folder, file, curveArrow } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

function drum(cx, top, rx, ry, bot) {
  let back = "", front = "", base = "";
  for (let i = 0; i <= 36; i++) {
    const a = Math.PI + (i / 36) * Math.PI, b = (i / 36) * Math.PI;
    back += `${i ? "L" : "M"}${P(cx + rx * Math.cos(a), top + ry * Math.sin(a))}`;
    front += `${i ? "L" : "M"}${P(cx + rx * Math.cos(b), top + ry * Math.sin(b))}`;
    base += `${i ? "L" : "M"}${P(cx + rx * Math.cos(b), bot + ry * Math.sin(b))}`;
  }
  return [path_(back), path_(front), line(cx - rx, top, cx - rx, bot), line(cx + rx, top, cx + rx, bot), path_(base)];
}
// a small loop: autosync's step, round and round
function loop(cx, cy, r = 15) {
  let d = "";
  const a0 = -Math.PI * 0.35, a1 = a0 + Math.PI * 1.65;
  for (let i = 0; i <= 24; i++) {
    const a = a0 + (i / 24) * (a1 - a0);
    d += `${i ? "L" : "M"}${P(cx + r * Math.cos(a), cy + r * Math.sin(a))}`;
  }
  const ex = cx + r * Math.cos(a1), ey = cy + r * Math.sin(a1);
  return path_(d + arrowHead(ex, ey, a1 + Math.PI / 2, 8));
}

// ---------------------------------------------------------------- construction
con.push(centreLine(800, 100, 800, 840));
con.push(line(200, 846, 1400, 846));
con.push(ticks(200, 846, 1400, 846, 40, 5, 5, 1));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the hub and its projects
const HT = 150, HB = 270, HRX = 300, HRY = 34;
main.push(...drum(800, HT, HRX, HRY, HB));
det.push(hatch(800 + HRX - 24, HT + 44, 20, HB - HT - 44, 7, -60));
lbl.push(mono(800, HT + 7, "THE HUB", { anchor: "middle", size: 20, ls: 4 }));
const NX = { docs: 620, euler: 740, site: 860, notes: 980 };
for (const n of ["docs", "euler", "site"]) lbl.push(mono(NX[n], 236, n, { anchor: "middle", size: 18, ls: 0 }));

// ---------------------------------------------------------------- one connection
main.push(line(796, HB + HRY + 4, 796, 440), line(804, HB + HRY + 4, 804, 440));
lbl.push(mono(776, 350, "ONE CONNECTION", { anchor: "end", size: 17, ls: 3 }));
lbl.push(note(776, 380, "it hears every push, and every new project", { anchor: "end", size: 21 }));

// ---------------------------------------------------------------- the folder: acme/
main.push(folder(200, 440, 1200, 380, 0.16));
lbl.push(mono(228, 520, "acme/", { size: 24, ls: 0, weight: 600 }));
lbl.push(mono(340, 520, "$ hub sync --watch --auto", { size: 17, ls: 0 }));
const FX = { docs: 270, euler: 520, site: 770, notes: 1020 };
const FY = 580, FW = 190, FH = 132;
for (const n of ["docs", "euler", "site"]) {
  main.push(folder(FX[n], FY, FW, FH, 0.36));
  lbl.push(mono(FX[n] + 18, FY + 56, `${n}/`, { size: 20, ls: 0 }));
  det.push(loop(FX[n] + FW - 34, FY + FH - 32));
}
// one legend for the loops: autosync in each project
det.push(loop(252, 784));
lbl.push(mono(280, 790, "autosync in each: a step every 3 s, and on every push", { size: 14, ls: 0 }));
// the manifest
det.push(file(1268, 592, 52, 66));
lbl.push(mono(1294, 690, ".hub/hub.json", { anchor: "middle", size: 14, ls: 0 }));

writePlate("folder", "The whole hub in one folder: one connection, new projects cloned, a conflict pauses one", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed groups
const groups = {};
// K-5 · the accent: a new project arrives by itself
{
  const x = FX.notes;
  groups[5] = {
    w: 3.2,
    items: [
      mono(NX.notes, 236, "notes", { anchor: "middle", size: 18, ls: 0, weight: 600 }),
      curveArrow(NX.notes + 30, 248, 1250, 300, x + FW / 2 + 10, FY - 10, 13),
      folder(x, FY, FW, FH, 0.36),
      mono(x + 18, FY + 56, "notes/", { size: 20, ls: 0, weight: 600 }),
      loop(x + FW - 34, FY + FH - 32),
      note(1214, 412, "cloned when it appears", { size: 22 }),
    ],
  };
}
// K-2 · conflict: docs pauses
{
  const x = FX.docs;
  groups[2] = {
    w: 2.4,
    items: [
      hatch(x + 4, FY + 72, FW - 8, FH - 76, 9, -45),
      mono(x + FW / 2, FY - 14, "PAUSED: A CONFLICT", { anchor: "middle", size: 15, ls: 2, weight: 600 }),
    ],
  };
}
// K-3 · only its own: the others carry on
{
  groups[3] = {
    w: 2.8,
    items: [
      ...["euler", "site", "notes"].map((n) => circle(FX[n] + FW - 34, FY + FH - 32, 24)),
      note(1115, 790, "the others carry on", { anchor: "middle", size: 22 }),
    ],
  };
}
appendKeyed("folder", groups);
