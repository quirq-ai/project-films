// closed: EVERY PORT CLOSED. The hook (F01) and the close's ghost (F13). A machine drawn
// front-on, its six ports as sockets; a command outside with nowhere to go in. The sockets
// are a metaphor for the README's "without opening a port on it" (README.md:3); STORYBOARD.md
// says so. Keyed groups the scene draws on its words: K-cmd (the command and its stopped
// arrow, on "command"), K-shut (a shutter across each port, on "closed", in the accent) and
// K-stay (a boundary round the machine with a padlock, on "stay").
//
//   node assets/plates/src/closed.mjs

import { W, H, line, circle, rect, path_, centreLine, hatch, ticks, writing, register, mono, writePlate, P, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// the machine
const M = { x: 740, y: 270, w: 600, h: 380 };
const cx = M.x + M.w / 2;
// the six ports
const PORT = { y: 548, w: 62, h: 42, gap: 88 };
const px0 = cx - (PORT.gap * 5) / 2 - PORT.w / 2;
// the boundary round it (K-stay)
const B = { x: M.x - 56, y: M.y - 62, w: M.w + 112, h: M.h + 124 };
// the command, outside
const C = { x: 190, y: 402, w: 250, h: 128 };

// ---------------------------------------------------------------- construction
con.push(centreLine(cx, 150, cx, 800));
con.push(centreLine(110, M.y + M.h / 2, 1490, M.y + M.h / 2));
con.push(line(110, 806, 1490, 806));
con.push(ticks(110, 806, 1490, 806, 56, 5, 4, 1));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the machine
main.push(rect(M.x, M.y, M.w, M.h, 18));
main.push(line(M.x + 40, M.y + M.h, M.x + 40, M.y + M.h + 26));
main.push(line(M.x + M.w - 40, M.y + M.h, M.x + M.w - 40, M.y + M.h + 26));
det.push(line(M.x, M.y + 62, M.x + M.w, M.y + 62));
det.push(circle(M.x + M.w - 40, M.y + 31, 8));
det.push(circle(M.x + M.w - 72, M.y + 31, 5));
// two drive bays and a vent
for (let i = 0; i < 2; i++) {
  det.push(rect(M.x + 40, M.y + 92 + i * 62, 250, 44, 6));
  det.push(line(M.x + 60, M.y + 114 + i * 62, M.x + 150, M.y + 114 + i * 62));
  det.push(circle(M.x + 266, M.y + 114 + i * 62, 4));
}
det.push(hatch(M.x + 330, M.y + 92, 230, 106, 11, -45));
det.push(rect(M.x + 330, M.y + 92, 230, 106, 4));
det.push(line(M.x + 24, PORT.y - 30, M.x + M.w - 24, PORT.y - 30));
// the six ports: sockets with a latch notch
for (let i = 0; i < 6; i++) {
  const x = px0 + i * PORT.gap;
  main.push(rect(x, PORT.y, PORT.w, PORT.h, 5));
  det.push(path_(`M${P(x + 18, PORT.y + PORT.h)}L${P(x + 18, PORT.y + PORT.h - 9)}L${P(x + PORT.w - 18, PORT.y + PORT.h - 9)}L${P(x + PORT.w - 18, PORT.y + PORT.h)}`));
}
lbl.push(mono(cx, B.y + B.h + 46, "A MACHINE", { anchor: "middle", size: 22, ls: 5 }));
lbl.push(mono(M.x + 40, PORT.y - 44, "PORTS", { size: 17, ls: 4 }));

writePlate("closed", "A machine with every port closed, and a command outside", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed
const groups = {};
// the command and its arrow, stopped short of the machine
{
  const items = [
    rect(C.x, C.y, C.w, C.h, 12),
    line(C.x, C.y + 30, C.x + C.w, C.y + 30),
    circle(C.x + 18, C.y + 15, 4),
    circle(C.x + 34, C.y + 15, 4),
    circle(C.x + 50, C.y + 15, 4),
    path_(`M${P(C.x + 24, C.y + 58)}L${P(C.x + 40, C.y + 72)}L${P(C.x + 24, C.y + 86)}`),
    writing(C.x + 54, C.y + 72, 150, 2, 24, 3),
    path_(`M${P(C.x + C.w + 16, C.y + C.h / 2)}L${P(B.x - 34, C.y + C.h / 2)}` + arrowHead(B.x - 34, C.y + C.h / 2, 0, 14)),
    path_(`M${P(B.x - 22, C.y + C.h / 2 - 15)}L${P(B.x - 2, C.y + C.h / 2 + 15)}M${P(B.x - 2, C.y + C.h / 2 - 15)}L${P(B.x - 22, C.y + C.h / 2 + 15)}`),
    mono(C.x + C.w / 2, C.y - 24, "A COMMAND", { anchor: "middle", size: 22, ls: 5 }),
  ];
  groups.cmd = { w: 2.4, items };
}
// a shutter across each port
{
  const items = [];
  for (let i = 0; i < 6; i++) {
    const x = px0 + i * PORT.gap;
    items.push(rect(x - 4, PORT.y - 4, PORT.w + 8, PORT.h + 8, 6));
    items.push(hatch(x + 2, PORT.y + 2, PORT.w - 4, PORT.h - 4, 7, -45));
  }
  items.push(mono(cx, PORT.y + PORT.h + 40, "EVERY PORT CLOSED", { anchor: "middle", size: 20, ls: 4 }));
  groups.shut = { w: 3, items };
}
// the boundary, with a padlock where its top edge breaks
{
  const items = [];
  const dash = 16, gapL = 12;
  const lx = cx - 30, rx = cx + 30; // the gap for the padlock
  const seg = (x1, y1, x2, y2) => {
    const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
    let d = "";
    for (let t = 0; t < L; t += dash + gapL) {
      const e = Math.min(t + dash, L);
      d += `M${P(x1 + ux * t, y1 + uy * t)}L${P(x1 + ux * e, y1 + uy * e)}`;
    }
    return path_(d);
  };
  items.push(seg(B.x, B.y, lx, B.y));
  items.push(seg(rx, B.y, B.x + B.w, B.y));
  items.push(seg(B.x + B.w, B.y, B.x + B.w, B.y + B.h));
  items.push(seg(B.x + B.w, B.y + B.h, B.x, B.y + B.h));
  items.push(seg(B.x, B.y + B.h, B.x, B.y));
  // padlock
  items.push(rect(cx - 22, B.y - 8, 44, 36, 6));
  items.push(path_(`M${P(cx - 13, B.y - 8)}L${P(cx - 13, B.y - 22)}A13,13 0 0 1 ${P(cx + 13, B.y - 22)}L${P(cx + 13, B.y - 8)}`));
  items.push(circle(cx, B.y + 8, 4));
  groups.stay = { w: 2.6, items };
}
appendKeyed("closed", groups);
