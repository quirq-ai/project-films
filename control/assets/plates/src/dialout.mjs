// dialout: BOTH REACH OUT (F04). The controller (alice, as in the local run) and the node
// (box) at either side, the shared queue above them (README.md:5-9; DESIGN.md:42-47). The two
// outbound connections are the accent. Keyed groups the scene draws on its words: K-no (a
// direct line between the two ends, struck out, on "Neither"), K-git and K-dir (the queue's
// two forms, on "git" and "folder"), K-poll (a clock at the node, every 15 s, on "fifteen";
// src/config.js:33).
//
//   node assets/plates/src/dialout.mjs

import { W, H, line, circle, rect, path_, hatch, ticks, writing, register, mono, note, file, folder, writePlate, P, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

const Q = { x: 610, y: 120, w: 380, h: 200 }; // the queue
const L = { x: 170, y: 500, w: 230, h: 140 }; // the laptop's screen
const N = { x: 1190, y: 470, w: 230, h: 190 }; // the node
const NB = { x: N.x - 40, y: N.y - 40, w: N.w + 80, h: N.h + 80 }; // the node's boundary

// a dashed path along a straight line, one path of short subpaths
const dashed = (x1, y1, x2, y2, dash = 14, gap = 11) => {
  const len = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / len, uy = (y2 - y1) / len;
  let d = "";
  for (let t = 0; t < len; t += dash + gap) {
    const e = Math.min(t + dash, len);
    d += `M${P(x1 + ux * t, y1 + uy * t)}L${P(x1 + ux * e, y1 + uy * e)}`;
  }
  return path_(d);
};

// ---------------------------------------------------------------- construction
con.push(line(110, 790, 1490, 790));
con.push(ticks(110, 790, 1490, 790, 56, 5, 4, 1));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the queue: a box of job and result files
main.push(rect(Q.x, Q.y, Q.w, Q.h, 14));
det.push(line(Q.x, Q.y + 44, Q.x + Q.w, Q.y + 44));
for (let i = 0; i < 3; i++) det.push(file(Q.x + 40 + i * 50, Q.y + 70, 38, 50));
for (let i = 0; i < 2; i++) det.push(file(Q.x + 236 + i * 50, Q.y + 70, 38, 50));
det.push(writing(Q.x + 40, Q.y + 150, 140, 1, 0, 2));
det.push(writing(Q.x + 236, Q.y + 150, 100, 1, 0, 5));
lbl.push(mono(Q.x + Q.w / 2, Q.y + 30, "SHARED QUEUE", { anchor: "middle", size: 21, ls: 5 }));
lbl.push(mono(Q.x + 40, Q.y + 182, "JOBS", { size: 15, ls: 3 }));
lbl.push(mono(Q.x + 236, Q.y + 182, "RESULTS", { size: 15, ls: 3 }));

// ---------------------------------------------------------------- the controller: a laptop
main.push(rect(L.x, L.y, L.w, L.h, 10));
main.push(path_(`M${P(L.x - 26, L.y + L.h + 6)}L${P(L.x + L.w + 26, L.y + L.h + 6)}L${P(L.x + L.w + 44, L.y + L.h + 28)}L${P(L.x - 44, L.y + L.h + 28)}Z`));
det.push(path_(`M${P(L.x + 26, L.y + 34)}L${P(L.x + 42, L.y + 48)}L${P(L.x + 26, L.y + 62)}`));
det.push(writing(L.x + 56, L.y + 48, 140, 3, 24, 7));
lbl.push(mono(L.x + L.w / 2, L.y + L.h + 72, "CONTROLLER", { anchor: "middle", size: 21, ls: 5 }));
lbl.push(note(L.x + L.w / 2, L.y + L.h + 106, "alice, signs the jobs", { anchor: "middle", size: 23 }));

// ---------------------------------------------------------------- the node: a machine with its ports shut, inside its boundary
main.push(rect(N.x, N.y, N.w, N.h, 14));
det.push(line(N.x, N.y + 40, N.x + N.w, N.y + 40));
det.push(circle(N.x + N.w - 26, N.y + 20, 6));
for (let i = 0; i < 2; i++) det.push(rect(N.x + 24, N.y + 60 + i * 38, 120, 26, 4));
for (let i = 0; i < 4; i++) {
  const x = N.x + 24 + i * 48;
  det.push(rect(x, N.y + 144, 36, 26, 4));
  det.push(hatch(x + 2, N.y + 146, 32, 22, 6, -45));
}
det.push(dashed(NB.x, NB.y, NB.x + NB.w, NB.y));
det.push(dashed(NB.x + NB.w, NB.y, NB.x + NB.w, NB.y + NB.h));
det.push(dashed(NB.x + NB.w, NB.y + NB.h, NB.x, NB.y + NB.h));
det.push(dashed(NB.x, NB.y + NB.h, NB.x, NB.y));
lbl.push(mono(N.x + N.w / 2, NB.y + NB.h + 42, "CONTROLLED NODE", { anchor: "middle", size: 21, ls: 5 }));
lbl.push(note(N.x + N.w / 2, NB.y + NB.h + 76, "box, no port open", { anchor: "middle", size: 23 }));

// ---------------------------------------------------------------- the accent: both ends connect out to the queue
{
  const a = [L.x + L.w / 2 + 10, L.y - 22], b = [Q.x - 14, Q.y + Q.h - 40];
  const c = [N.x + N.w / 2 - 10, NB.y - 14], d = [Q.x + Q.w + 14, Q.y + Q.h - 40];
  const ang = (p, q) => Math.atan2(q[1] - p[1], q[0] - p[0]);
  acc.push(path_(`M${P(...a)}Q${P(a[0], b[1])} ${P(...b)}` + arrowHead(b[0], b[1], ang([a[0], b[1]], b), 15)));
  acc.push(path_(`M${P(...c)}Q${P(c[0], d[1])} ${P(...d)}` + arrowHead(d[0], d[1], ang([c[0], d[1]], d), 15)));
}

writePlate("dialout", "Both ends connect out to a shared queue; neither calls the other", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed
const groups = {};
{
  const y = 590, x1 = L.x + L.w + 70, x2 = NB.x - 22;
  const mx = (x1 + x2) / 2;
  groups.no = {
    w: 2.4,
    items: [
      dashed(x1, y, x2, y),
      path_(arrowHead(x2, y, 0, 13) + arrowHead(x1, y, Math.PI, 13)),
      path_(`M${P(mx - 20, y - 20)}L${P(mx + 20, y + 20)}M${P(mx + 20, y - 20)}L${P(mx - 20, y + 20)}`),
      mono(mx, y + 52, "NEITHER CALLS THE OTHER", { anchor: "middle", size: 18, ls: 3 }),
    ],
  };
}
// the queue's two forms, either side of it
{
  // git: three commits on a line, with a branch
  const gx = 250, gy = 142;
  groups.git = {
    w: 2.2,
    items: [
      circle(gx, gy, 11), circle(gx + 70, gy, 11), circle(gx + 140, gy, 11),
      line(gx + 11, gy, gx + 59, gy), line(gx + 81, gy, gx + 129, gy),
      path_(`M${P(gx + 70, gy + 11)}Q${P(gx + 70, gy + 52)} ${P(gx + 120, gy + 52)}`),
      circle(gx + 131, gy + 52, 11),
      mono(gx + 70, gy + 104, "A GIT REPOSITORY", { anchor: "middle", size: 18, ls: 3 }),
      note(gx + 70, gy + 132, "any host, kept private", { anchor: "middle", size: 21 }),
    ],
  };
  const fx = 1250, fy = 130;
  groups.dir = {
    w: 2.2,
    items: [
      folder(fx, fy, 100, 72),
      writing(fx + 18, fy + 38, 64, 2, 16, 9),
      mono(fx + 50, fy + 116, "OR A FOLDER", { anchor: "middle", size: 18, ls: 3 }),
      note(fx + 50, fy + 144, "disk, shared mount, synced", { anchor: "middle", size: 21 }),
    ],
  };
}
// the poll: a clock beside the node
{
  const cx = 1520, cy = 322, r = 34;
  let tk = "";
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    tk += `M${P(cx + Math.cos(a) * (r - 7), cy + Math.sin(a) * (r - 7))}L${P(cx + Math.cos(a) * r, cy + Math.sin(a) * r)}`;
  }
  groups.poll = {
    w: 2.2,
    items: [
      circle(cx, cy, r),
      path_(tk),
      path_(`M${P(cx, cy)}L${P(cx, cy - r + 10)}M${P(cx, cy)}L${P(cx + 16, cy + 9)}`),
      path_(`M${P(cx - r - 14, cy - 18)}A${r + 14},${r + 14} 0 0 1 ${P(cx + 4, cy - r - 14)}` + arrowHead(cx + 4, cy - r - 14, 0.05, 10)),
      mono(cx, cy + r + 40, "EVERY 15 S", { anchor: "middle", size: 17, ls: 2 }),
    ],
  };
}
// the accent's labels, shown with it
groups.outlbl = {
  w: 2,
  items: [
    mono(380, 380, "CONNECTS OUT", { size: 17, ls: 3 }),
    mono(1220, 380, "CONNECTS OUT", { anchor: "end", size: 17, ls: 3 }),
    note(380, 412, "pull, then push", { size: 21 }),
    note(1220, 412, "pull, then push", { anchor: "end", size: 21 }),
  ],
};
// the footnote: DESIGN.md:197-198
groups.foot = { w: 2, items: [note(800, 842, "The queue only moves files. It never decides what runs.", { anchor: "middle", size: 24 })] };
appendKeyed("dialout", groups);
