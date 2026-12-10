// push: A PUSH. What one push does (README:1342-1352, module/src/index.ts:1163-1175 and
// 1228-1242): the machine uploads the objects the hub lacks in batches (K-1, "uploads"); the
// database re-hashes each one and keeps only those whose SHA-1 matches its id (K-2,
// "re-hashes"); update_ref moves the branch to the new commit (K-3, "moves"), only if it
// still holds what the pusher listed (K-4, the accent, "nobody"); a push built on an older
// main is refused, "stale info", fetch first (K-5, "between").
//
//   node assets/plates/src/push.mjs

import { W, H, line, rect, circle, path_, centreLine, ticks, writing, register, mono, note, writePlate, P, arrow, arrowHead, hatch } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- construction
con.push(line(110, 520, 1490, 520));
con.push(ticks(110, 520, 1490, 520, 46, 5, 5, 1));
con.push(centreLine(270, 70, 270, 470));
con.push(centreLine(1290, 70, 1290, 470));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the pusher's machine
main.push(rect(150, 150, 240, 156, 10));
main.push(path_(`M${P(118, 328)}L${P(422, 328)}L${P(400, 306)}L${P(140, 306)}Z`));
det.push(path_(`M${P(176, 196)}L${P(190, 208)}L${P(176, 220)}`));
det.push(writing(200, 220, 120, 1, 0, 3));
det.push(writing(176, 252, 170, 2, 20, 5));
lbl.push(mono(270, 382, "YOUR MACHINE", { anchor: "middle", size: 20, ls: 4 }));

// ---------------------------------------------------------------- the hub: a small cylinder
{
  const cx = 1290, top = 150, rx = 190, ry = 34, bot = 360;
  let back = "", front = "", base = "";
  for (let i = 0; i <= 30; i++) {
    const a = Math.PI + (i / 30) * Math.PI, b = (i / 30) * Math.PI;
    back += `${i ? "L" : "M"}${P(cx + rx * Math.cos(a), top + ry * Math.sin(a))}`;
    front += `${i ? "L" : "M"}${P(cx + rx * Math.cos(b), top + ry * Math.sin(b))}`;
    base += `${i ? "L" : "M"}${P(cx + rx * Math.cos(b), bot + ry * Math.sin(b))}`;
  }
  main.push(path_(back), path_(front), line(cx - rx, top, cx - rx, bot), line(cx + rx, top, cx + rx, bot), path_(base));
  det.push(hatch(cx + rx - 24, top + 46, 20, bot - top - 46, 6, -60));
  lbl.push(mono(cx, 96, "THE HUB · SPACETIMEDB", { anchor: "middle", size: 20, ls: 4 }));
}

// ---------------------------------------------------------------- the branch before the push
const CY = 690, NODES = [300, 470, 640, 810];
for (let i = 0; i < NODES.length; i++) {
  main.push(circle(NODES[i], CY, 17));
  if (i) main.push(line(NODES[i - 1] + 17, CY, NODES[i] - 17, CY));
}
// "main" as it was: a flag over the last commit
const flag = (x, y) => path_(`M${P(x, CY - 24)}L${P(x, y)}L${P(x + 84, y)}L${P(x + 98, y + 17)}L${P(x + 84, y + 34)}L${P(x, y + 34)}`);
det.push(flag(810, 586));
lbl.push(mono(822, 610, "MAIN", { size: 18, ls: 3 }));
lbl.push(note(300, 760, "the branch on the hub", { anchor: "start", size: 24 }));

writePlate("push", "A push: objects uploaded in batches, re-hashed, and the branch moved by compare-and-swap", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- the keyed steps
const parcel = (x, y) => {
  const out = [rect(x, y, 96, 72, 7)];
  for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) out.push(rect(x + 12 + c * 26, y + 12 + r * 26, 20, 20, 3));
  return out;
};
const groups = {};
groups[1] = {
  w: 2.2,
  items: [
    ...parcel(500, 186),
    ...parcel(640, 186),
    ...parcel(780, 186),
    arrow(440, 300, 1080, 300, 14),
    mono(760, 344, "UPLOADS THE OBJECTS IN BATCHES OF ABOUT 4 MIB", { anchor: "middle", size: 18, ls: 2 }),
  ],
};
// K-2: inside the hub, each object checked
{
  const items = [];
  for (let r = 0; r < 2; r++)
    for (let c = 0; c < 3; c++) {
      const x = 1196 + c * 66, y = 214 + r * 66;
      items.push(rect(x, y, 46, 46, 5));
      items.push(path_(`M${P(x + 11, y + 24)}L${P(x + 20, y + 33)}L${P(x + 36, y + 13)}`));
    }
  items.push(mono(1290, 440, "SHA-1 OF EACH MUST MATCH ITS ID", { anchor: "middle", size: 18, ls: 2 }));
  groups[2] = { w: 2.2, items };
}
// K-3: the new commit and the branch moving to it
groups[3] = {
  w: 2.4,
  items: [
    line(827, CY, 963, CY),
    circle(980, CY, 17),
    path_(`M${P(908, 603)}Q${P(945, 570)} ${P(972, 594)}` + arrowHead(972, 594, Math.atan2(594 - 570, 972 - 945), 11)),
    flag(980, 586),
    mono(992, 610, "MAIN", { size: 18, ls: 3 }),
    mono(1100, 700, "UPDATE_REF MOVES THE BRANCH", { size: 18, ls: 2 }),
  ],
};
// K-4 (accent): compare-and-swap on the old head
groups[4] = {
  w: 3.2,
  items: [
    circle(810, CY, 31),
    path_(`M${P(832, 712)}L${P(868, 760)}L${P(900, 760)}`),
    mono(912, 767, "ONLY IF MAIN STILL HOLDS WHAT THE PUSHER LISTED", { size: 18, ls: 2 }),
  ],
};
// K-5: a push built on an older main is refused
groups[5] = {
  w: 2.2,
  items: [
    path_(`M${P(640, CY + 17)}Q${P(660, 800)} ${P(742, 814)}`),
    circle(758, 818, 15),
    path_(`M${P(747, 807)}L${P(769, 829)}M${P(769, 807)}L${P(747, 829)}`),
    note(790, 826, "someone pushed in between: refused, fetch first", { size: 24 }),
  ],
};
appendKeyed("push", groups);
