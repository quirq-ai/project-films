// wires: who can reach whom. The closed container and its disk stand where the crane put them; the
// program's house stands on the same ground. Arrows from outside bounce off; the container's own
// wire goes out to the house, and a small copy of the house comes back along it. In frame 11 the
// house stands between your laptop and the container, then steps aside, and one straight wire is
// left. Under the ground, the three tables, where nothing new lands.
//
//   node assets/plates/src/wires.mjs

import { path_, rect, mono, circle, hatch, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { space, filled, SHEET, PAPER, house, bell, dial, worker, container, mini, BOX, TOWER, BAY } from "./parts.mjs";
import { GY, BX, BS, DISK, HS, HX0, WY, LAP, VT } from "./wires-geo.mjs";

const X = (x) => Math.round((x - 160) * 10) / 10, Y = (y) => Math.round((y - 108) * 10) / 10;
const p = (d) => path_(d.replace(/([MLHVQC])([^MLHVQC]*)/g, (m, c, a) => {
  const n = a.trim().split(/[ ,]+/).map(Number);
  if (c === "H") return `H${X(n[0])}`;
  if (c === "V") return `V${Y(n[0])}`;
  return c + n.map((v, i) => (i % 2 ? Y(v) : X(v))).join(" ");
}));
const K = {};
const add = (key, w, items) => { K[key] = { w, items }; };

// ---------------------------------------------------------------- the ground, the container, the disk
add("ground", 2, [p(`M110,${GY}H1812`)]);
let t = "";
for (let x = 114; x < 1800; x += 14) if (x < DISK.x - 16 || x > DISK.x + 10) t += `M${x + 9},${GY + 2}L${x},${GY + 12}`;
add("groundd", 1, [p(t)]);
const { x: dx, y: dy, rx, ry, h } = DISK;
add("disk", 2, [
  p(`M${dx - 7},${GY + 2}V${dy - ry + 1}M${dx + 7},${GY + 2}V${dy - ry + 1}`),
  filled(path_(`M${X(dx - rx)},${Y(dy)}V${Y(dy + h)}A${rx},${ry} 0 0 0 ${X(dx + rx)},${Y(dy + h)}V${Y(dy)}`), PAPER),
  filled(`<ellipse cx="${X(dx)}" cy="${Y(dy)}" rx="${rx}" ry="${ry}"/>`, PAPER),
]);
add("diskd", 1, [
  path_(`M${X(dx - rx)},${Y(dy + h / 3)}A${rx},${ry} 0 0 0 ${X(dx + rx)},${Y(dy + h / 3)}M${X(dx - rx)},${Y(dy + (2 * h) / 3)}A${rx},${ry} 0 0 0 ${X(dx + rx)},${Y(dy + (2 * h) / 3)}`),
  `<ellipse cx="${X(dx)}" cy="${Y(dy)}" rx="${rx * 0.32}" ry="${ry * 0.32}"/>`, `<ellipse cx="${X(dx)}" cy="${Y(dy)}" rx="${rx * 0.72}" ry="${ry * 0.72}"/>`,
]);
const b = container(X(BX), Y(GY), BS), [wx, wy, ww, wh] = BOX.win;
add("box", 2.2, b.main); add("boxd", 1, b.det); add("win", 2, b.win); add("eye", 2, b.eye);
add("winfill", 0, [`<rect x="${X(BX + (wx + 5) * BS)}" y="${Y(GY + (wy + 5) * BS)}" width="${(ww - 10) * BS}" height="${(wh - 10) * BS}" rx="4" stroke="none" fill="currentColor" class="tint"/>`]);
add("prompt", 1, [mono(X(BX + (wx + 17) * BS), Y(GY + (wy + 43) * BS), ">_", { size: 40, ls: 0, weight: 600 })]);

// ---------------------------------------------------------------- arrows from outside, and no door
const head = (x, y, a, s = 13) => `M${x + s * Math.cos(a - 0.4)},${y + s * Math.sin(a - 0.4)}L${x},${y}L${x + s * Math.cos(a + 0.4)},${y + s * Math.sin(a + 0.4)}`;
const bounce = (a, hit, c, d) => {
  // from a to the wall at `hit`, rounded, and away to d
  const u = (P0, P1, k) => [P1[0] + (P0[0] - P1[0]) * k, P1[1] + (P0[1] - P1[1]) * k];
  const i = u(a, hit, 0.07), o = u(d, hit, 0.12), ang = Math.atan2(hit[1] - d[1], hit[0] - d[0]);
  return [p(`M${a}L${i}Q${hit} ${o}L${d}`), p(head(d[0], d[1], ang)), p(c.map(([x0, y0, x1, y1]) => `M${x0},${y0}L${x1},${y1}`).join(""))];
};
add("no1", 2.4, bounce([806, 600], [1287, 590], [[1280, 566, 1270, 552], [1280, 612, 1270, 626]], [1150, 556]));
add("no2", 2.4, bounce([930, 300], [1287, 462], [[1280, 440, 1268, 428], [1282, 484, 1268, 494]], [1140, 520]));
add("no3", 2.4, bounce([1640, 226], [1600, 424], [[1578, 418, 1566, 406], [1622, 418, 1634, 406]], [1556, 250]));
const door = [BX + 20, GY - 132, 66, 128];
let dd = "";
for (let v = 0; v < door[3]; v += 13) dd += `M${door[0]},${door[1] + v}V${Math.min(GY - 4, door[1] + v + 8)}M${door[0] + door[2]},${door[1] + v}V${Math.min(GY - 4, door[1] + v + 8)}`;
for (let v = 0; v < door[2]; v += 13) dd += `M${door[0] + v},${door[1]}H${Math.min(door[0] + door[2], door[0] + v + 8)}`;
add("door", 2, [filled(rect(X(door[0]), Y(door[1]), door[2], door[3]), SHEET).replace("<rect", '<rect stroke="none"'), p(dd), circle(X(door[0] + 53), Y(door[1] + 68), 4)]);
add("nodoor", 4.4, [p(`M${door[0] - 8},${door[1] + 8}L${door[0] + door[2] + 8},${GY - 10}`), p(`M${door[0] + door[2] + 8},${door[1] + 8}L${door[0] - 8},${GY - 10}`)]);

// ---------------------------------------------------------------- the program's house
const hy = Y(GY), hx = X(HX0), hs = house(hx, hy, HS), H = space(hx, hy, HS);
const d0 = dial(hx + TOWER.x * HS, hy + TOWER.dial * HS, TOWER.r * HS);
const crew = BAY.map((bx) => worker(hx + bx * HS, hy - 52 * HS, HS));
const hand = (deg, l, back = 0.16) => { const a = (deg * Math.PI) / 180, r = TOWER.r; return H.path(`M${TOWER.x - Math.sin(a) * r * back} ${TOWER.dial + Math.cos(a) * r * back}L${TOWER.x + Math.sin(a) * r * l} ${TOWER.dial - Math.cos(a) * r * l}`); };
add("srv", 1.8, [...hs.main, ...d0.ring, hand(270.5, 0.48), hand(6, 0.76), H.path("M62 -84H158L124 -50V0M96 0V-50L62 -84"), H.path("M42 0V-38H88M132 -38H178V0"), ...crew.flatMap((w) => [...w.bench, ...w.body, ...w.head, ...w.lamp])]);
add("srvd", 0.9, [...hs.det, ...d0.ticks, ...crew.flatMap((w) => [...w.benchDet, ...w.bodyDet])]);
add("bell", 1.8, bell(hx, hy, HS));

// ---------------------------------------------------------------- the wires
const wall = HX0 + 902 * HS;
add("out", 3, [p(`M${BX},${WY}H${wall + 4}`), p(head(wall + 4, WY, 0, 15))]);
// the small copy: in the container's window here, and on your laptop in frame 11
const win = [BX + (wx + ww / 2) * BS, GY + (wy + wh - 5) * BS - 3];
add("copy", 1.9, mini(X(win[0]), Y(win[1]), 1.12));

// ---------------------------------------------------------------- frame 11: your laptop, the two ends
const L = LAP;
add("lap", 2.2, [
  filled(rect(X(L.x), Y(L.y), L.w, L.h, 14), SHEET), rect(X(L.x + 11), Y(L.y + 11), L.w - 22, L.h - 22, 5),
  filled(path_(`M${X(L.x - 16)},${Y(L.y + L.h + 4)}H${X(L.x + L.w + 16)}L${X(L.x + L.w + 26)},${Y(GY - 10)}Q${X(L.x + L.w + 26)},${Y(GY - 1)} ${X(L.x + L.w + 14)},${Y(GY - 1)}H${X(L.x - 14)}Q${X(L.x - 26)},${Y(GY - 1)} ${X(L.x - 26)},${Y(GY - 10)}Z`), PAPER),
]);
add("lapd", 1, [p(`M${L.x + L.w / 2 - 46},${L.y + L.h + 5}V${L.y + L.h + 12}H${L.x + L.w / 2 + 46}V${L.y + L.h + 5}`), p(`M${L.x - 6},${L.y + L.h + 20}H${L.x + L.w + 6}`)]);
add("copy2", 1.9, mini(X(L.x + L.w - 66), Y(L.y + L.h - 24), 1.12));
const le = L.x + L.w + 30, HW = 640, hr = HW + 902 * HS;
add("end1", 3, [p(`M${le},${WY}H${HW - 10}`)]);
add("end2", 3, [p(`M${hr + 6},${WY}H${BX}`)]);
add("dots", 0, [filled(circle(X(le), Y(WY), 8), "currentColor"), filled(circle(X(BX), Y(WY), 8), "currentColor")]);
add("straight", 3.4, [p(`M${le},${WY}H${BX}`)]);

// ---------------------------------------------------------------- the three tables
const V = VT, names = ["workspaces", "workspace_builds", "provisioner_jobs"], tw = V.w, th = V.head + 2 * V.row;
const tx = (i) => V.x + i * (tw + V.gap);
add("vault", 1.9, [rect(X(V.x - 14), Y(V.y - 13), 3 * tw + 2 * V.gap + 28, th + 26, 3)]);
add("vaultd", 0.9, [hatch(X(V.x - 13), Y(V.y - 12), 3 * tw + 2 * V.gap + 26, 6, 9), hatch(X(V.x - 13), Y(V.y + th + 6), 3 * tw + 2 * V.gap + 26, 6, 9)]);
add("tabs", 1.6, names.flatMap((n, i) => [filled(rect(X(tx(i)), Y(V.y), tw, th, 3), SHEET), p(`M${tx(i)},${V.y + V.head}H${tx(i) + tw}`), mono(X(tx(i) + 10), Y(V.y + 22), n, { size: 16, ls: 0, weight: 600 })]));
add("tabsd", 0.9, names.map((_, i) => p(`M${tx(i)},${V.y + V.head + V.row}H${tx(i) + tw}`)));
const ry0 = V.y + V.head + 22;
add("rows", 1, [
  mono(X(tx(0) + 10), Y(ry0), "my-ws", { size: 17, ls: 0 }),
  mono(X(tx(1) + 10), Y(ry0), "1 start", { size: 17, ls: 0 }), mono(X(tx(1) + tw - 10), Y(ry0), "17:00:00", { size: 17, ls: 0, anchor: "end" }),
  mono(X(tx(2) + 10), Y(ry0), "build 1", { size: 17, ls: 0 }), mono(X(tx(2) + tw - 10), Y(ry0), "succeeded", { size: 17, ls: 0, anchor: "end" }),
]);
let ed = "";
for (let i = 0; i < 3; i++) for (let x = tx(i) + 10; x < tx(i) + tw - 14; x += 14) ed += `M${x},${V.y + V.head + V.row * 1.5}H${x + 7}`;
add("empty", 2.2, [p(ed)]);

writePlate("wires", "Who can reach whom: the closed workspace calls out, and the server introduces", { con: [], main: [], det: [], acc: [], lbl: [] });
appendKeyed("wires", K);
