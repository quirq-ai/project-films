// day: THE WORLD. One picture for the whole film. Above the ground line is everything that runs:
// you, the program's house, the plot where your workspace will stand. Below it is everything that
// is kept: the database's three tables, and the disk with your files. All of it is in keyed
// groups (_world.mjs in src/scenes places them), so a scene shows only what it needs.
//
//   node assets/plates/src/day.mjs

import { line, path_, rect, mono, hatch, arrowHead, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { space, filled, SHEET, worker, badge, house, bell, dial, container, disk, plot, table, rowY, HEAD, ROW, sitting, BOX } from "./parts.mjs";
import { G, HX, BENCH, T, TY, TW, PX } from "./day-geo.mjs";

const K = {};
const add = (key, w, items) => { K[key] = { w, items }; };
const ticksUnder = (x0, x1) => { let d = ""; for (let x = x0; x < x1; x += 13) d += `M${P(x + 9, G + 2)}L${P(x, G + 12)}`; return path_(d); };

// ---------------------------------------------------------------- the ground
add("groundl", 2, [line(0, G, HX - 6, G)]); add("groundld", 1, [ticksUnder(0, HX - 12)]);
add("groundr", 2, [line(HX + 906, G, 1600, G)]); add("groundrd", 1, [ticksUnder(HX + 912, PX + 118), ticksUnder(PX + 152, 1600)]);

// ---------------------------------------------------------------- the program
const h = house(HX, G);
add("house", 2.1, h.main); add("housed", 1, h.det);
add("bell", 2, bell(HX, G));
const d = dial(HX + 300, G - 164, 34);
add("dial", 2, d.ring); add("diald", 1.2, [...d.ticks, ...d.minutes]);
// the desk: a click drops into the funnel and comes out of the pipes as rows
const a = space(HX, G);
add("desk", 2, [a.path("M62 -84H158L124 -50V0M96 0V-50L62 -84"), a.path("M54 -84H166"), a.path("M42 0V-38H88M132 -38H178V0")]);
add("deskd", 1, [a.path("M72 -76H148M82 -67H138"), a.path("M50 -30H80M50 -20H80M140 -30H170M140 -20H170")]);
BENCH.forEach((bx, i) => {
  const w = worker(bx, G - 52);
  const n = i + 1;
  add("bench" + n, 2, w.bench); add("benchd" + n, 1, w.benchDet);
  add("cone" + n, 0, w.cone);
  add("body" + n, 2, w.body); add("bodyd" + n, 1, w.bodyDet);
  add("head" + n, 2, w.head);
  add("lamp" + n, 1.8, w.lamp); add("bulb" + n, 1, w.bulb);
});

// ---------------------------------------------------------------- the pipes down to the tables
const c = T.map((x) => x + TW / 2);
const py = G + 31; // the pipe's middle
add("pipes", 1.8, [
  path_(`M${P(HX + 103, G + 10)}L${P(HX + 103, py + 7)}L${P(c[0] - 7, py + 7)}L${P(c[0] - 7, TY - 8)}`),
  path_(`M${P(c[0] + 7, TY - 8)}L${P(c[0] + 7, py + 7)}L${P(c[1] - 7, py + 7)}L${P(c[1] - 7, TY - 8)}`),
  path_(`M${P(c[1] + 7, TY - 8)}L${P(c[1] + 7, py + 7)}L${P(c[2] - 7, py + 7)}L${P(c[2] - 7, TY - 8)}`),
  path_(`M${P(HX + 117, G + 10)}L${P(HX + 117, py - 7)}L${P(c[2] + 7, py - 7)}L${P(c[2] + 7, TY - 8)}`),
  ...c.map((x) => filled(rect(x - 12, TY - 24, 24, 7, 1.5), SHEET)),
  filled(rect(HX + 98, G + 14, 24, 7, 1.5), SHEET),
]);

// ---------------------------------------------------------------- the database
const V = { x: T[0] - 22, y: TY - 18, w: T[2] + TW - T[0] + 44, h: HEAD + 5 * ROW + 36 };
add("vault", 2, [rect(V.x, V.y, V.w, V.h, 3), rect(V.x + 9, V.y + 9, V.w - 18, V.h - 18, 2)]);
add("vaultd", 1, [hatch(V.x + 1, V.y + 1, 7, V.h - 2, 8), hatch(V.x + V.w - 8, V.y + 1, 7, V.h - 2, 8), hatch(V.x + 10, V.y + V.h - 8, V.w - 20, 7, 11)]);
["workspaces", "workspace_builds", "provisioner_jobs"].forEach((name, i) => {
  const t = table(T[i], TY, TW, name);
  add("t" + (i + 1), 1.8, [...t.main, ...t.lbl]); add("td" + (i + 1), 1, t.det);
});
// other people's rows: there, and not ours to read
const scribble = (x, y, w, seed) => {
  let o = "", xx = x, i = 0;
  while (xx < x + w) { const l = 16 + ((seed * 37 + i * 53) % 34); o += `M${P(xx, y)}L${P(Math.min(x + w, xx + l), y)}`; xx += l + 9; i++; }
  return path_(o);
};
add("old1", 5, [0, 1].map((r) => scribble(T[0] + 18, rowY(TY, r) + ROW / 2, 92 + r * 26, 3 + r)));
add("old2", 5, [0, 1].flatMap((r) => [scribble(T[1] + 18, rowY(TY, r) + ROW / 2, 84, 5 + r), scribble(T[1] + 186, rowY(TY, r) + ROW / 2, 74, 9 + r)]));
add("old3", 5, [0, 1].flatMap((r) => [scribble(T[2] + 56, rowY(TY, r) + ROW / 2, 72, 7 + r), scribble(T[2] + 176, rowY(TY, r) + ROW / 2, 84, 11 + r)]));
add("old3b", 0.8, [0, 1].flatMap((r) => badge(T[2] + 27, rowY(TY, r) + 31, 0.9)));

// our rows: a card each, so it can fall into its line
const card = (i, r) => filled(rect(T[i] + 3, rowY(TY, r) + 3, TW - 6, ROW - 6, 4), SHEET);
const word = (i, r, dx, s, o = {}) => mono(T[i] + dx, rowY(TY, r) + 24.8, s, { size: 19.5, ls: 0, weight: 500, ...o });
const right = { anchor: "end" };
add("r1", 2.2, [card(0, 2), word(0, 2, 16, "my-ws")]);
add("r2", 2.2, [card(1, 2), word(1, 2, 16, "1"), word(1, 2, 48, "start")]);
add("r2t", 1, [word(1, 2, TW - 14, "17:00:00", right)]);
add("r2z", 1, [word(1, 2, TW - 14, "18:27:30", right)]);
add("r3", 2.2, [card(2, 2), word(2, 2, 54, "build 1")]);
add("r3p", 1, [word(2, 2, TW - 14, "pending", right)]);
add("r3r", 1, [word(2, 2, TW - 14, "running", right)]);
add("r3s", 1, [word(2, 2, TW - 14, "succeeded", right)]);
add("r3b", 0.8, badge(T[2] + 27, rowY(TY, 2) + 31, 0.9));
// nobody yet: the empty place for a name, a dashed square
const nobody = (r) => {
  const x0 = T[2] + 14, y0 = rowY(TY, r) + 6, w = 26, hh = 24;
  let o = "";
  for (let t = 0; t < w; t += 8) o += `M${P(x0 + t, y0)}H${x0 + Math.min(w, t + 4.5)}M${P(x0 + t, y0 + hh)}H${x0 + Math.min(w, t + 4.5)}`;
  for (let t = 4; t < hh; t += 8) o += `M${P(x0, y0 + t)}V${y0 + Math.min(hh, t + 4.5)}M${P(x0 + w, y0 + t)}V${y0 + Math.min(hh, t + 4.5)}`;
  return path_(o);
};
add("r3e", 1.3, [nobody(2)]);
add("r5e", 1.3, [nobody(3)]);
add("r4", 2.2, [card(1, 3),word(1, 3, 16, "2"), word(1, 3, 48, "stop")]);
add("r5", 2.2, [card(2, 3), word(2, 3, 54, "build 2")]);
add("r5p", 1, [word(2, 3, TW - 14, "pending", right)]);
add("r5r", 1, [word(2, 3, TW - 14, "running", right)]);
add("r5s", 1, [word(2, 3, TW - 14, "succeeded", right)]);
add("r5b", 0.8, badge(T[2] + 27, rowY(TY, 3) + 31, 0.9));

// last night's copy: a box beside the vault, with other people's rows in it (frame 16)
add("crate", 2, [filled(rect(28, 530, 156, 82, 3)), filled(rect(64, 552, 84, 36, 3), SHEET)]);
add("crated", 3.4, [path_("M74 564H102M110 564H138M74 576H94M102 576H126")]);
add("lid", 2, [filled(rect(22, 508, 168, 22, 3)), path_("M94 519H118")]);

// the worker's question: from the bench down into the table of jobs, and the frame that looks
// along its rows from the top
const bx = BENCH[2] + 32;
add("ask", 2.8, [path_(`M${P(bx, G - 42)}L${P(bx, TY - 3)}` + arrowHead(bx, TY - 3, Math.PI / 2, 13))]);
add("scan", 2.8, [rect(T[2] + 3, rowY(TY, 0) + 3, TW - 6, ROW - 6, 4)]);

// the workers' hall, shut: one shutter a bay (frame 05 rolls them up)
[[HX + 355, 173], [HX + 530, 180], [HX + 712, 173]].forEach(([x, w], i) => {
  add("shut" + (i + 1), 1.6, [filled(rect(x, G - 136, w, 135))]);
  add("shutd" + (i + 1), 1, [path_(Array.from({ length: 13 }, (_, j) => `M${P(x + 5, G - 126 + j * 9.4)}L${P(x + w - 5, G - 126 + j * 9.4)}`).join("")), rect(x + w / 2 - 12, G - 17, 24, 6, 2)]);
});

// ---------------------------------------------------------------- your workspace
const pl = plot(PX, G);
add("plot", 1.6, pl.outline); add("pegs", 1.8, pl.pegs);
const b = container(PX, G);
add("box", 2.2, b.main); add("boxd", 1, b.det); add("win", 2, b.win); add("eye", 1.8, b.eye);
const [wx, wy, ww, wh] = BOX.win;
add("winfill", 0, [`<rect x="${PX + wx + 5}" y="${G + wy + 5}" width="${ww - 10}" height="${wh - 10}" rx="3" stroke="none" fill="currentColor" class="tint"/>`]);
add("prompt", 1, [mono(PX + 92, G - 74, ">_", { size: 30, ls: 0, weight: 600 })]);
const k = disk(PX, G);
add("disk", 2.2, k.main); add("disk2", 2.6, k.main); // the second one in the accent: it stays
add("diskd", 1, k.det); add("cable", 1.8, k.cable);

// ---------------------------------------------------------------- you
const p = sitting(8, G);
add("you", 2.1, p.main); add("youd", 1.4, p.det); add("table", 1.8, p.desk); add("laptop", 2, p.laptop);

// ---------------------------------------------------------------- names
add("n-program", 1, [mono(HX - 2, 96, "THE PROGRAM", { size: 17, ls: 4 })]);
add("n-database", 1, [mono(T[0] - 38, TY + 10, "THE", { anchor: "end", size: 17, ls: 4 }), mono(T[0] - 34, TY + 34, "DATABASE", { anchor: "end", size: 17, ls: 4 })]);
add("n-you", 1, [mono(60, G - 156, "YOU", { anchor: "middle", size: 17, ls: 4 })]);
add("n-box", 1, [mono(PX, G - 186, "YOUR WORKSPACE", { size: 17, ls: 4 })]);
add("n-disk", 1, [mono(PX + 232, G + 152, "YOUR", { size: 17, ls: 4 }), mono(PX + 232, G + 176, "FILES", { size: 17, ls: 4 })]);

writePlate("day", "One day of one workspace: you, the program, its database, the plot", { con: [], main: [], det: [], acc: [], lbl: [] });
appendKeyed("day", K);
