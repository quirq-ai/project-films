// camp: FIG. 6, the camp from above, north (-Z) up, everything where scripts/main.gd puts it:
// the fire and its 9 stones (0.85 m), 5 tents 12 m out facing the fire, 4 crates, the player 18 m
// south, the truck 12 m east and 14 m south facing east (:54-55, :237-306). The six villagers at
// their start places: Bram and Esme sit 2.4 m from the fire, the others start 7 m out (:67-80).
// The wanderers pick points up to 30 m from camp on each axis (npc.gd:9, :54-59). The inset is
// the navmesh's 220 m square (nav_baker.gd:7) with the real 2 m contours and trees
// (data/camp.json); trees keep 60 m clear of camp (build_world.gd:446).
//
// Keyed groups (scene 10): six, fire, wander, nav.
//
//   node assets/plates/src/camp.mjs

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { line, circle, rect, path_, mono, note, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const D = JSON.parse(fs.readFileSync(path.join(here, "data/camp.json"), "utf8"));

const V = 33; // the main view: 33 m each way from the fire
const k = 760 / (2 * V);
const MX = (x) => 740 + x * k, MY = (z) => 480 + z * k;

const con = [], main = [], det = [], acc = [], lbl = [];
const poly = (pts, close = true) => path_("M" + pts.map(([x, z]) => P(MX(x), MY(z))).join("L") + (close ? "Z" : ""));
const rot = (cx, cz, hw, hd, a) => {
  // a footprint hw x hd (half sizes) whose local z axis points along angle a (radians, x->z)
  const ux = Math.cos(a), uz = Math.sin(a), vx = -uz, vz = ux;
  return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([s, t]) => [cx + vx * hw * s + ux * hd * t, cz + vz * hw * s + uz * hd * t]);
};

// ---------------------------------------------------------------- frame and ground
con.push(path_(`M${P(MX(-V), MY(-V))}H${MX(V)}V${MY(V)}H${MX(-V)}Z`));
for (let m = -30; m <= 30; m += 10) {
  con.push(line(MX(m), MY(-V), MX(m), MY(-V) + 8), line(MX(m), MY(V), MX(m), MY(V) - 8));
  con.push(line(MX(-V), MY(m), MX(-V) + 8, MY(m)), line(MX(V), MY(m), MX(V) - 8, MY(m)));
}
// 2 m contours inside the view (the spawn was flattened, so few cross it)
for (const [L, lines] of Object.entries(D.contours)) {
  for (const pl of lines) {
    let run = [];
    const flush = () => { if (run.length > 1) con.push(poly(run, false)); run = []; };
    for (const p of pl) {
      if (Math.abs(p[0]) < V - 1 && Math.abs(p[1]) < V - 1) run.push(p);
      else flush();
    }
    flush();
  }
}
// scale bar
con.push(line(MX(-V), MY(V) + 34, MX(-V + 10), MY(V) + 34));
for (const m of [0, 5, 10]) con.push(line(MX(-V + m), MY(V) + 28, MX(-V + m), MY(V) + 40));
lbl.push(mono(MX(-V + 10) + 12, MY(V) + 40, "10 m", { size: 15, ls: 1 }));
lbl.push(mono(MX(V), MY(V) + 40, "N ↑", { size: 15, ls: 2, anchor: "end" }));

// ---------------------------------------------------------------- the camp
// fire and stones
main.push(circle(MX(0), MY(0), 0.85 * k + 3));
for (let i = 0; i < 9; i++) {
  const a = (Math.PI * 2 * i) / 9;
  det.push(circle(MX(Math.cos(a) * 0.85), MY(Math.sin(a) * 0.85), 0.22 * k));
}
det.push(path_(`M${P(MX(0), MY(0) + 5)}C${P(MX(0) - 6, MY(0) - 2)} ${P(MX(0) + 2, MY(0) - 8)} ${P(MX(0), MY(0) - 14)}C${P(MX(0) + 8, MY(0) - 6)} ${P(MX(0) + 5, MY(0) + 2)} ${P(MX(0), MY(0) + 5)}`));
// tents: 2.8 m wide, 3.4 m deep, ridge pointing at the fire
for (let i = 0; i < 5; i++) {
  const a = (Math.PI * 2 * i) / 5 + 0.3;
  const cx = Math.cos(a) * 12, cz = Math.sin(a) * 12;
  main.push(poly(rot(cx, cz, 1.4, 1.7, a)));
  det.push(poly([[cx - Math.cos(a) * 1.7, cz - Math.sin(a) * 1.7], [cx + Math.cos(a) * 1.7, cz + Math.sin(a) * 1.7]], false));
  // the navmesh keeps an agent's radius (0.5 m) clear of every obstacle
  con.push(poly(rot(cx, cz, 1.3 + 0.5, 1.7 + 0.5, a)));
}
// crates: 0.9 m, turned i × 0.4 rad
for (let i = 0; i < 4; i++) {
  const cx = -5.5 + i * 0.95, cz = -16 + (i % 2) * 0.5;
  main.push(poly(rot(cx, cz, 0.45, 0.45, i * 0.4 + Math.PI / 2)));
}
lbl.push(mono(MX(-4.1), MY(-16) - 22, "CRATES", { size: 15, ls: 2, anchor: "middle" }));
lbl.push(mono(MX(Math.cos(0.3) * 12) + 30, MY(Math.sin(0.3) * 12) + 6, "TENTS", { size: 15, ls: 2 }));
// the truck, facing east (vehicle +Z turned to world +X): 4.06 m by 2.17 m
main.push(poly(rot(12, 14, 1.085, 2.03, 0)));
det.push(...[[1.243, 0.92], [1.243, -0.92], [-0.953, 0.92], [-0.953, -0.92]].map(([f, s]) => poly(rot(12 + f, 14 + s, 0.2, 0.43, 0))));
lbl.push(mono(MX(12), MY(14) + 2.0 * k + 14, "TRUCK", { size: 15, ls: 2, anchor: "middle" }));
// the player, 18 m south; villagers cheer within 4 m
main.push(circle(MX(0), MY(18), 6));
det.push(circle(MX(0), MY(18), 4 * k));
lbl.push(mono(MX(0) - 4 * k - 12, MY(18) + 6, "YOU", { size: 15, ls: 2, anchor: "end" }));
lbl.push(mono(MX(0), MY(18) + 4 * k + 22, "CHEER WITHIN 4 m", { size: 14, ls: 2, anchor: "middle" }));

writePlate("camp", "The camp from above: fire, tents, crates, truck and the player, where main.gd puts them", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed
const NPC = [
  ["ADA", 0, false], ["BRAM", 1, true], ["CLEO", 2, false], ["DOV", 3, false], ["ESME", 4, true], ["FINN", 5, false],
];
const six = { items: [], texts: [] };
const fire = { items: [], texts: [] };
for (const [name, i, sit] of NPC) {
  const a = (Math.PI * 2 * i) / 6, r = sit ? 2.4 : 7;
  const x = Math.cos(a) * r, z = Math.sin(a) * r;
  six.items.push(circle(MX(x), MY(z), 7));
  const ox = Math.cos(a), oz = Math.sin(a);
  const lx = MX(x) + ox * (sit ? 40 : 22), ly = MY(z) + oz * (sit ? 40 : 22) + 6;
  six.texts.push(mono(lx, ly, name, { size: 16, ls: 2, anchor: ox > 0.3 ? "start" : ox < -0.3 ? "end" : "middle" }));
  if (sit) fire.items.push(circle(MX(x), MY(z), 13));
}
fire.items.push(circle(MX(0), MY(0), 3.4 * k));
fire.texts.push(note(MX(-9), MY(-26.5), "two sit by the fire", { size: 28 }));
fire.items.push(path_(`M${P(MX(-0.8), MY(-24.6))}L${P(MX(-0.5), MY(-3.6))}`));

const wander = { items: [], texts: [] };
// the wander box, 30 m each way, as short dashes
for (const [x0, z0, x1, z1] of [[-30, -30, 30, -30], [30, -30, 30, 30], [30, 30, -30, 30], [-30, 30, -30, -30]]) {
  const n = 20;
  for (let j = 0; j < n; j++) {
    const t0 = j / n, t1 = (j + 0.55) / n;
    wander.items.push(line(MX(x0 + (x1 - x0) * t0), MY(z0 + (z1 - z0) * t0), MX(x0 + (x1 - x0) * t1), MY(z0 + (z1 - z0) * t1)));
  }
}
wander.texts.push(mono(MX(-29), MY(30) - 14, "WANDER: UP TO 30 m EACH WAY · 1.6 m/s", { size: 15, ls: 2 }));

// the navmesh inset: the 220 m square, real contours and trees
const IX = (x) => 1385 + x * 1.5, IY = (z) => 270 + z * 1.5;
const nav = { items: [], texts: [] };
nav.items.push(path_(`M${P(IX(-110), IY(-110))}H${IX(110)}V${IY(110)}H${IX(-110)}Z`));
nav.items.push(path_(`M${P(IX(-V), IY(-V))}H${IX(V)}V${IY(V)}H${IX(-V)}Z`));
const navDet = { items: [], texts: [] };
for (const lines of Object.values(D.contours)) for (const pl of lines) navDet.items.push(path_("M" + pl.map(([x, z]) => P(IX(x), IY(z))).join("L")));
for (const [x, z] of D.trees) navDet.items.push(circle(IX(x), IY(z), 2.2));
navDet.items.push(circle(IX(0), IY(0), 60 * 1.5));
nav.texts.push(mono(IX(-110), IY(110) + 34, "NAVMESH, BAKED ONCE", { size: 16, ls: 2 }));
nav.texts.push(mono(IX(-110), IY(110) + 62, "220 m SQUARE · CELLS 0.25 m", { size: 15, ls: 2 }));
nav.texts.push(mono(IX(-110), IY(110) + 88, "AGENT 1.75 m TALL, 0.5 m RADIUS", { size: 15, ls: 2 }));
nav.texts.push(mono(IX(-110), IY(110) + 114, "CLIMB 0.5 m · SLOPE UP TO 38°", { size: 15, ls: 2 }));
navDet.texts.push(mono(IX(0), IY(-60) - 10, "TREES 60 m CLEAR", { size: 13, ls: 2, anchor: "middle" }));
appendKeyed("camp", {
  six: { tone: "main", w: 2.6, ...six },
  fire: { tone: "acc", w: 2.6, ...fire },
  wander: { tone: "acc", w: 2.4, ...wander },
  navd: { tone: "det", w: 1.1, ...navDet },
  nav: { tone: "acc", w: 2.6, ...nav },
});
