// flow: ONE SEARCH FROM THE CAMP. The valley again (field-geo.mjs), with the distance from the
// keep over open ground drawn as contours every 30 m: the game keeps one flow goal at the keep
// (nav_world.gd:74) and runs Dijkstra over the navmesh polygons from it
// (extension/src/detour_crowd.cpp:411 to :465); a soldier's path corridor is read straight off
// it (:548 to :616) instead of each one queueing an A* search, of which dtCrowd runs at most 8
// an update with 100 iterations between them (detour_crowd.h:7 to :11, which also quotes the
// repo's bench: 492 of 1,000 agents waiting 14 s for full paths). Contours here come from a 1 m
// grid stand-in for that search (field-geo.mjs flow()), so they are schematic.
// Keyed:
//   corr   the corridors from the two gates (steepest descent on the same field)
//   tower  the six defenses built in the film's left pass (captures of 10 Dec 2026, sites read
//          off the screen), each a cylinder obstacle padded by the 0.5 m agent radius
//          (nav_world.gd:143 to :152); the 14.4 m tiles they touch are rebuilt (8 an update,
//          detour_crowd.cpp:1033 to :1035) and the field is searched again (:501 to :525)
//   ring   a ring of towers sealing the camp: the last one is refused, the game's own words
//          (towers.gd:90; nav_world.gd:114 to :118, :148 to :151)
//
//   node assets/plates/src/flow.mjs

import { circle, line, rect, path_, mono, note, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { VALLEY, NAV, TILE, GATES, KEEP, RIDGES, flow, contour, chain } from "./field-geo.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const corr = { tone: "acc", w: 3.4, items: [], texts: [] };
const tower = { tone: "acc", w: 2.6, items: [], texts: [] };
const ring = { tone: "acc", w: 2.2, items: [], texts: [] };
const goal = { tone: "main", items: [], texts: [] }, queue = { tone: "det", items: [], texts: [] };

const s = 2.2, OX = 110 + 150 * s, OY = 112 + 178 * s;
const X = (x) => OX + x * s, Y = (z) => OY + z * s;

main.push(rect(X(VALLEY.x0), Y(VALLEY.z0), (VALLEY.x1 - VALLEY.x0) * s, (VALLEY.z1 - VALLEY.z0) * s, 26));
for (const [x0, x1, z, hw] of RIDGES) {
  const a = Math.max(x0, VALLEY.x0), b = Math.min(x1, VALLEY.x1), r = (hw + 1.6) * s;
  const ya = Y(z) - r, yb = Y(z) + r;
  const capL = x0 > VALLEY.x0, capR = x1 < VALLEY.x1;
  let d = `M${P(X(a) + (capL ? r : 0), ya)}L${P(X(b) - (capR ? r : 0), ya)}`;
  d += capR ? `A${r} ${r} 0 0 1 ${P(X(b) - r, yb)}` : `L${P(X(b), yb)}`;
  d += `L${P(X(a) + (capL ? r : 0), yb)}`;
  d += capL ? `A${r} ${r} 0 0 1 ${P(X(a) + r, ya)}` : `L${P(X(a), ya)}`;
  main.push(path_(d));
  for (let x = X(a) + 8; x < X(b) - 6; x += 7) det.push(line(x, yb - 3, x + 6, ya + 3));
}
for (const [gx, gz] of GATES) main.push(path_(`M${P(X(gx) - 16, Y(gz) + 9)}L${P(X(gx) - 16, Y(gz) - 9)}A16 16 0 0 1 ${P(X(gx) + 16, Y(gz) - 9)}L${P(X(gx) + 16, Y(gz) + 9)}`));
main.push(circle(X(KEEP[0]), Y(KEEP[1]), 15), circle(X(KEEP[0]), Y(KEEP[1]), 7));

// the search: distance from the keep, contours every 30 m
const F = flow({ cell: 1 });
let maxD = 0;
for (const d of F.D) if (Number.isFinite(d) && d > maxD) maxD = d;
for (let lv = 30; lv < maxD; lv += 30) {
  for (const pl of chain(contour(F, lv))) {
    if (pl.length < 3) continue;
    const pts = pl.filter((_, i) => i % 2 === 0 || i === pl.length - 1);
    con.push(path_("M" + pts.map(([x, z]) => P(X(x), Y(z))).join("L")));
  }
}
lbl.push(mono(X(44), Y(KEEP[1]) + 6, "THE CAMP", { size: 17, ls: 4 }));
lbl.push(mono(1010, 846, "CONTOURS: DISTANCE FROM THE CAMP", { size: 15, ls: 2 }));
lbl.push(mono(1010, 872, "EVERY 30 m, SCHEMATIC", { size: 15, ls: 2 }));

// corridors from the two gates
for (const [gx, gz] of GATES) {
  const pts = F.path(gx, gz + 2);
  const thin = pts.filter((_, i) => i % 3 === 0 || i === pts.length - 1);
  // in pieces, so it draws on from the gate in steps
  for (let i = 0; i < thin.length - 1; i += 6) {
    const seg = thin.slice(i, Math.min(i + 7, thin.length));
    corr.items.push(path_("M" + seg.map(([x, z]) => P(X(x), Y(z))).join("L")));
  }
}

// the defenses built in the film's left pass, and the tiles they touch
const built = [[-82, 28], [-58, 28], [-92, 40], [-48, 40], [-70, 12], [-70, 45]];
const tiles = new Set();
for (const [x, z] of built) {
  const r = 1.6 + 0.5;
  tower.items.push(circle(X(x), Y(z), Math.max(r * s, 4.5)));
  for (const [dx, dz] of [[-r, -r], [r, -r], [-r, r], [r, r]]) {
    tiles.add(`${Math.floor((x + dx - NAV.x0) / TILE)},${Math.floor((z + dz - NAV.z0) / TILE)}`);
  }
}
for (const t of tiles) {
  const [i, j] = t.split(",").map(Number);
  tower.items.push(rect(X(NAV.x0 + i * TILE) + 2, Y(NAV.z0 + j * TILE) + 2, TILE * s - 4, TILE * s - 4, 3));
}
tower.texts.push(note(X(-150) + 4, Y(62), "their tiles rebuild,", { size: 25 }));
tower.texts.push(note(X(-150) + 4, Y(62) + 32, "the search runs again", { size: 25 }));

// a ring of towers round the camp, meeting the south wall; the last one is refused
const R = 34, gapAt = 2.05; // radians, where the last tower would go
const a0 = -Math.asin((VALLEY.z1 - KEEP[1]) / R), a1 = Math.PI - a0;
const n = Math.round(((a1 - a0) * R) / 4.4);
for (let k = 0; k <= n; k++) {
  const a = a0 + ((a1 - a0) * k) / n;
  const x = KEEP[0] + Math.cos(a) * R, z = KEEP[1] - Math.sin(a) * R;
  if (Math.abs(a - gapAt) < 0.06) {
    const cx = X(x), cy = Y(z);
    ring.items.push(line(cx - 9, cy - 9, cx + 9, cy + 9), line(cx - 9, cy + 9, cx + 9, cy - 9));
    continue;
  }
  ring.items.push(circle(X(x), Y(z), 4.2));
}

// the right column: one search instead of a queue of them
const cx = 1010;
goal.texts.push(mono(cx, 118, "ONE FLOW GOAL, AT THE CAMP", { size: 17, ls: 4 }));
goal.texts.push(note(cx, 164, "Dijkstra over the navmesh polygons;", { size: 28 }));
goal.texts.push(note(cx, 202, "every soldier reads its corridor off it", { size: 28 }));
queue.items.push(line(cx, 252, 1500, 252));
queue.texts.push(mono(cx, 300, "DTCROWD ON ITS OWN", { size: 17, ls: 4 }));
queue.texts.push(note(cx, 346, "queues at most 8 path searches", { size: 28 }));
queue.texts.push(note(cx, 384, "an update, 100 A* steps between them;", { size: 28 }));
queue.texts.push(note(cx, 422, "in the repo's bench, 492 of 1,000", { size: 28 }));
queue.texts.push(note(cx, 460, "agents waited 14 s for a path", { size: 28 }));
ring.texts.push(mono(cx, 640, "THE LAST WAY THROUGH", { size: 17, ls: 4 }));
ring.texts.push(note(cx, 686, "“That would cut the camp off: the", { size: 28 }));
ring.texts.push(note(cx, 724, "army must always have a way through”", { size: 28 }));
ring.texts.push(mono(cx, 770, "TOWERS.GD:90", { size: 15, ls: 3 }));

writePlate("flow", "One Dijkstra search from the camp gives every soldier its corridor", { con, main, det, acc, lbl });
appendKeyed("flow", { goal, corr, queue, tower, ring });
console.log("max distance", maxD.toFixed(0), "tiles touched", tiles.size, "ring towers", n);
