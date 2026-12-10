// truck: FIG. 5, the truck as Jolt sees it. The side elevation is the Kenney mesh's own crease
// edges (art/kenney/vehicle-truck-yellow.glb at the scene's 1.45 scale, data/truck.json); over
// it, from scenes/vehicle.tscn: the two collision boxes (dashed), the centre of mass 0.15 m up,
// wheels of 0.435 m on a 2.20 m wheelbase, the headlight cone (32°, 80 m). The graph is
// scripts/vehicle.gd: engine force per wheel = 2,400 N × (1 - speed / 33 m/s) (:5, :59, :67)
// and the steering limit = 0.5 rad × lerp(1, 0.22, speed / 33) (:8, :77).
//
// Keyed groups (scene 09): mass, drive, steer.
//
//   node assets/plates/src/truck.mjs

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { line, circle, rect, path_, mono, note, arrow, dimLine, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const T = JSON.parse(fs.readFileSync(path.join(here, "data/truck.json"), "utf8"));

// side elevation: centimetres -> plate units, front (+z) to the right, ground at GY
const U = 1.5, GX = 600, GY = 520;
const X = (zcm) => GX + zcm * U;
const Y = (ycm) => GY - ycm * U;

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- ground and boxes
con.push(line(X(-330), GY, X(560), GY));
for (let z = -320; z <= 550; z += 22) con.push(line(X(z), GY + 2, X(z) - 12, GY + 14));
const box = (z0, z1, y0, y1) => rect(X(z0), Y(y1), (z1 - z0) * U, (y1 - y0) * U);
con.push(box(-200, 200, 62.5, 137.5)); // chassis 4.0 x 0.75 at y 1.0
con.push(box(-75, 95, 132.5, 217.5)); // cab 1.7 x 0.85 at (y 1.75, z 0.1)

// ---------------------------------------------------------------- the mesh (crease edges)
const wheelish = ([z0, y0, z1, y1]) => [[124.3, 43.5], [-95.3, 43.5]].some(([wz, wy]) => Math.hypot(z0 - wz, y0 - wy) < 46 && Math.hypot(z1 - wz, y1 - wy) < 46);
const body = T.side.filter((e) => !wheelish(e));
const wheelEdges = T.side.filter(wheelish);
for (let i = 0; i < body.length; i += 6) main.push(path_(body.slice(i, i + 6).map(([z0, y0, z1, y1]) => `M${P(X(z0), Y(y0))}L${P(X(z1), Y(y1))}`).join("")));
for (let i = 0; i < wheelEdges.length; i += 8) det.push(path_(wheelEdges.slice(i, i + 8).map(([z0, y0, z1, y1]) => `M${P(X(z0), Y(y0))}L${P(X(z1), Y(y1))}`).join("")));
// physics wheels (vehicle.tscn): radius 0.435 at z 1.247 and -0.957
for (const z of [124.7, -95.7]) {
  det.push(circle(X(z), Y(43.5), 43.5 * U));
  det.push(path_(`M${P(X(z) - 8, Y(43.5))}H${X(z) + 8}M${P(X(z), Y(43.5) - 8)}V${Y(43.5) + 8}`));
}
// wheelbase and radius dimensions
con.push(dimLine(X(-95.7), GY + 58, X(124.7), GY + 58));
lbl.push(mono((X(-95.7) + X(124.7)) / 2, GY + 88, "2.20 m", { size: 18, ls: 1, anchor: "middle" }));
con.push(line(X(-95.7), Y(43.5), X(-95.7) - 43.5 * U * 0.7, Y(43.5) + 43.5 * U * 0.7));
lbl.push(mono(X(-95.7) - 80, Y(43.5) + 6, "r 0.435 m", { size: 16, ls: 1, anchor: "end" }));
lbl.push(mono(X(-200), Y(137.5) - 44, "COLLISION BOXES", { size: 15, ls: 2 }));

// ---------------------------------------------------------------- headlights: 32° spot, 80 m
const hz = 215, hy = 105, tilt = Math.atan(1.3 / 10); // aimed 1.3 m down at 10 m (vehicle.gd:43)
const ray = (a, len) => [X(hz) + len * Math.cos(a), Y(hy) + len * Math.sin(a)];
// plate y grows downward: a positive angle points down
const [ux, uy] = ray(-(32 * Math.PI) / 180 + tilt, 330);
const lowLen = (GY - Y(hy)) / Math.sin((32 * Math.PI) / 180 + tilt);
const [lx, ly] = ray((32 * Math.PI) / 180 + tilt, lowLen);
const [mx, my] = ray(tilt, 330);
det.push(line(X(hz), Y(hy), ux, uy), line(X(hz), Y(hy), lx, ly));
con.push(line(X(hz), Y(hy), mx, my));
det.push(path_(`M${P(ux, uy)}A330 330 0 0 1 ${P(mx, my)}`));
lbl.push(mono(mx + 18, my - 8, "HEADLIGHTS", { size: 16, ls: 2 }));
lbl.push(mono(mx + 18, my + 18, "32° · 80 m", { size: 16, ls: 2 }));


// ---------------------------------------------------------------- keyed: mass
const cx = X(0), cy = Y(15);
const mass = {
  items: [
    circle(cx, cy, 13),
    path_(`M${P(cx, cy - 13)}A13 13 0 0 1 ${P(cx + 13, cy)}L${P(cx, cy)}Z`),
    path_(`M${P(cx, cy + 13)}A13 13 0 0 1 ${P(cx - 13, cy)}L${P(cx, cy)}Z`),
    line(cx, cy + 13, cx, GY + 24),
  ],
  texts: [
    mono(cx - 14, GY + 34, "CENTRE OF MASS 0.15 m UP", { size: 15, ls: 2, anchor: "end" }),
  ],
};

// ---------------------------------------------------------------- graph: force and steering vs speed
const G = { x: 760, y: 660, w: 640, h: 240 };
const gx = (v) => G.x + (v / 33) * G.w; // m/s
const gf = (n) => G.y + G.h - (n / 2400) * G.h; // newtons
const gs = (deg) => G.y + G.h - (deg / 30) * G.h; // degrees, right axis
const axes = [
  line(G.x, G.y, G.x, G.y + G.h),
  line(G.x, G.y + G.h, G.x + G.w, G.y + G.h),
  line(G.x + G.w, G.y, G.x + G.w, G.y + G.h),
  ...[0, 40, 80, 120].map((kmh) => line(gx(kmh / 3.6), G.y + G.h, gx(kmh / 3.6), G.y + G.h + 8)),
];
con.push(...axes);
for (const kmh of [0, 40, 80, 120]) lbl.push(mono(gx(kmh / 3.6), G.y + G.h + 30, `${kmh}`, { size: 15, ls: 1, anchor: "middle" }));
lbl.push(mono(gx(33), G.y + G.h + 56, "km/h · TOP 33 m/s", { size: 15, ls: 2, anchor: "end" }));
writePlate("truck", "The truck in Jolt: mesh, boxes, wheels, headlights; engine and steering against speed", { con, main, det, acc, lbl });
const deg = (r) => (r * 180) / Math.PI;
const drive = {
  items: [
    line(gx(0), gf(2400), gx(33), gf(0)),
    // wheel arrows at both visible contact points
    arrow(X(124.7) - 30, GY - 12, X(124.7) + 50, GY - 12, 10),
    arrow(X(-95.7) - 30, GY - 12, X(-95.7) + 50, GY - 12, 10),
  ],
  texts: [
    mono(G.x - 12, gf(2400) + 6, "2,400 N", { size: 16, ls: 1, anchor: "end" }),
    mono(G.x - 12, gf(0) + 6, "0", { size: 16, ls: 1, anchor: "end" }),
    note(gx(5), G.y + G.h - 18, "engine force, each wheel", { size: 24 }),
    mono(X(124.7) + 30, GY + 64, "ALL FOUR DRIVEN", { size: 15, ls: 2 }),
  ],
};
const steer = {
  items: [line(gx(0), gs(deg(0.5)), gx(33), gs(deg(0.5 * 0.22)))],
  texts: [
    mono(G.x + G.w + 12, gs(deg(0.5)) + 6, `${deg(0.5).toFixed(1)}°`, { size: 16, ls: 1 }),
    mono(G.x + G.w + 12, gs(deg(0.11)) + 6, `${deg(0.11).toFixed(1)}°`, { size: 16, ls: 1 }),
    note(gx(17), gs(deg(0.5) * (1 - 0.78 * 17 / 33)) - 22, "steering limit", { size: 24 }),
    mono(X(124.7) + 30, GY + 40, "FRONT PAIR STEERS", { size: 15, ls: 2 }),
  ],
};
appendKeyed("truck", {
  mass: { tone: "main", w: 2, ...mass },
  drive: { tone: "main", w: 2.6, ...drive },
  steer: { tone: "acc", w: 3.4, ...steer },
});
