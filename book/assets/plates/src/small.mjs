// small: THE WHOLE THING. One Node process (the six files in src/, README:147-156) inside one
// Docker container (Dockerfile: node:22-alpine, port 3000, data at /app/data), writing two
// JSON files (src/store.js:20-21) atomically: a temporary file, then a rename
// (src/store.js:10-14). No dependencies, no build step (README:25, package.json).
// Keyed groups land on the narrator's words; the rename arrow is the accent.
//
//   node assets/plates/src/small.mjs

import { W, H, line, ellipse, rect, path_, P, file, writing, ticks, arrow, register, mono, note, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const K = { process: [], deps: [], build: [], json: [], atomic: [], docker: [] };

// ---------------------------------------------------------------- construction
con.push(line(120, 806, 1480, 806));
con.push(ticks(120, 806, 1480, 806, 40, 5, 5, 1));
for (const [px, py] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(px, py, 14));

// ---------------------------------------------------------------- the container
main.push(rect(120, 170, 1360, 610, 16));
let ribs = "";
for (let x = 150; x <= 1450; x += 26) ribs += `M${P(x, 176)}L${P(x, 196)}M${P(x, 754)}L${P(x, 774)}`;
det.push(path_(ribs));

// ---------------------------------------------------------------- one Node process, six files
main.push(rect(200, 250, 640, 450, 12));
lbl.push(mono(230, 324, "node src/server.js", { size: 17, ls: 1 }));
lbl.push(mono(812, 292, "714 LINES", { anchor: "end", size: 16, ls: 2 }));
const FILES = ["server.js", "booking.js", "slots.js", "tz.js", "store.js", "config.js"];
FILES.forEach((n, i) => {
  const fx = 262 + (i % 3) * 190, fy = 360 + Math.floor(i / 3) * 170;
  main.push(file(fx, fy, 92, 112));
  det.push(writing(fx + 16, fy + 40, 58, 4, 15, i + 2));
  lbl.push(mono(fx + 46, fy + 138, n, { anchor: "middle", size: 17, ls: 0.5 }));
});

// ---------------------------------------------------------------- the data volume
const VX = 1180, VT = 262, VB = 682, RX = 190, RY = 32;
main.push(ellipse(VX, VT, RX, RY));
main.push(path_(`M${P(VX - RX, VT)}L${P(VX - RX, VB)}A${RX} ${RY} 0 0 0 ${P(VX + RX, VB)}L${P(VX + RX, VT)}`));
det.push(ellipse(VX, VT, RX - 26, RY - 9));
// the two JSON files
for (const [n, fx] of [["requests.json", 1040], ["availability.json", 1226]]) {
  main.push(file(fx, 360, 82, 100));
  det.push(writing(fx + 14, 396, 52, 3, 15, fx));
  lbl.push(mono(fx + 41, 488, n, { anchor: "middle", size: 15, ls: 0 }));
}
// how each is written: a temporary file, then a rename over the old one
{
  let d = "";
  const dash = (ax, ay, bx, by) => {
    const L = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / L, uy = (by - ay) / L;
    for (let t = 0; t < L; t += 11) {
      const e = Math.min(L, t + 6);
      d += `M${P(ax + ux * t, ay + uy * t)}L${P(ax + ux * e, ay + uy * e)}`;
    }
  };
  const tx = 1048, ty = 548, tw = 66, th = 82;
  dash(tx, ty, tx + tw, ty); dash(tx + tw, ty, tx + tw, ty + th); dash(tx + tw, ty + th, tx, ty + th); dash(tx, ty + th, tx, ty);
  det.push(path_(d));
  lbl.push(mono(tx + tw / 2, ty + th + 26, ".tmp", { anchor: "middle", size: 16, ls: 1 }));
  main.push(file(1234, ty, 66, 82));
  acc.push(arrow(1128, ty + 41, 1222, ty + 41, 13));
  K.atomic.push(mono(1176, ty + 22, "RENAME", { anchor: "middle", size: 15, ls: 2, weight: 600 }));
}
// the process writes into the volume
det.push(arrow(846, 470, 978, 470, 11));
lbl.push(note(912, 456, "writes", { anchor: "middle", size: 22 }));

// ---------------------------------------------------------------- keyed: on the narrator's words
K.process.push(mono(230, 294, "ONE NODE PROCESS", { size: 21, ls: 3, weight: 600 }));
K.deps.push(mono(230, 742, "0 DEPENDENCIES", { size: 20, ls: 3, weight: 600 }));
K.build.push(mono(560, 742, "NO BUILD STEP", { size: 20, ls: 3, weight: 600 }));
K.json.push(mono(VX, 330, "/app/data", { anchor: "middle", size: 21, ls: 1, weight: 600 }));
K.docker.push(rect(120, 122, 520, 48, 8));
K.docker.push(mono(142, 154, "DOCKER", { size: 21, ls: 4, weight: 600 }));
K.docker.push(mono(278, 153, "node:22-alpine · port 3000", { size: 16, ls: 0.5 }));

writePlate("small", "The whole thing: one Node process, JSON files written atomically, one Docker container", { con, main, det, acc, lbl });
appendKeyed("small", {
  process: { w: 1.4, items: K.process },
  deps: { w: 1.4, items: K.deps },
  build: { w: 1.4, items: K.build },
  json: { w: 1.4, items: K.json },
  atomic: { w: 1.4, items: K.atomic },
  docker: { w: 2.4, items: K.docker },
});
