// switch: START, STOP, RESTART. What the controls do to one app (FACTS.md, Start, stop,
// restart; src/compiled.mjs:133-159). Innernet's build on disk, its prepared runtime in
// Euler's process, and its route, joined by a switch: the route's handler. Start checks the
// build (inspectBuild), prepares the runtime once (item.prepared ||= ...) and points the
// route at it; Stop sets the handler to null and keeps the runtime; Restart points the route
// at the same runtime again. The base layers draw the three stations; the scene reveals keyed
// groups on its words:
//   K-on      the closed blade ("mounts"; again on "restart")
//   K-prep    the build feeding the runtime ("mounts")
//   K-check   the build found ("exists")
//   K-off     the open blade and the 503 a request now gets ("route")
//   K-kept    the ring round the runtime ("ready")
//   K-l1, K-l2, K-l3   the legend lines for start, stop and restart
// Nothing below y 850: the film's captions sit under the plate.
//
//   node assets/plates/src/switch.mjs

import { W, H, line, circle, rect, path_, centreLine, ticks, register, mono, note, writePlate, P, arrow, writing } from "./lib.mjs";
import { gear, stack } from "./glyphs.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const CY = 420;
const A = 250, B = 640, C = 1340; // station centres
const HINGE = 800, FAR = 1020; // the switch's two contacts
const RB = { x: 1180, y: CY - 55, w: 320, h: 110 }; // the route box

// ---------------------------------------------------------------- construction
con.push(centreLine(60, CY, 1550, CY));
for (const x of [A, B, C]) con.push(centreLine(x, 250, x, 630, [18, 8, 3, 8]));
con.push(line(110, 238, 1500, 238));
con.push(ticks(110, 238, 1500, 238, 70, 5, 5, -1));
con.push(line(110, 652, 1500, 652));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- heads
for (const [x, h, s] of [[A, "THE BUILD", "on disk"], [B, "THE RUNTIME", "in Euler's process"], [910, "THE SWITCH", "the route's handler"], [C, "THE ROUTE", "what a request reaches"]]) {
  lbl.push(mono(x, 180, h, { anchor: "middle", size: 19, ls: 3 }));
  lbl.push(mono(x, 210, s, { anchor: "middle", size: 15, ls: 0.5 }));
}

// ---------------------------------------------------------------- the build on disk
const st = stack(152, CY - 104, 160, 200, 9);
main.push(...st.main);
det.push(...st.det);
det.push(writing(192, CY - 50, 104, 6, 22, 3));
lbl.push(mono(A, CY + 160, "app/innernet/.next-euler/", { anchor: "middle", size: 15, ls: 0 }));
lbl.push(mono(A, CY + 186, "BUILD_ID · quirq-build.json", { anchor: "middle", size: 15, ls: 0 }));

// ---------------------------------------------------------------- the runtime
const g = gear(B, CY, 86, 12);
main.push(...g.main);
det.push(...g.det);
lbl.push(mono(B, CY + 160, "next({ dev: false })", { anchor: "middle", size: 15, ls: 0 }));
lbl.push(mono(B, CY + 186, "prepare(), once", { anchor: "middle", size: 15, ls: 0 }));

// ---------------------------------------------------------------- the switch and the route
det.push(line(B + 96, CY, HINGE - 9, CY));
main.push(circle(HINGE, CY, 9));
main.push(circle(FAR, CY, 9));
det.push(line(FAR + 9, CY, RB.x, CY));
main.push(rect(RB.x, RB.y, RB.w, RB.h, 14));
lbl.push(mono(C, CY + 8, "/app/innernet/", { anchor: "middle", size: 24, ls: 0 }));
det.push(arrow(1572, CY, RB.x + RB.w + 12, CY, 10));
lbl.push(mono(1544, CY - 16, "GET", { anchor: "middle", size: 13, ls: 1 }));
lbl.push(mono(910, CY + 52, "item.handler", { anchor: "middle", size: 15, ls: 0 }));
lbl.push(mono(1500, 840, "src/compiled.mjs:133-159", { anchor: "end", size: 13, ls: 0.5 }));

// ---------------------------------------------------------------- keyed
const keyed = {
  on: { w: 4.4, items: [] }, prep: { w: 2.6, items: [] }, check: { w: 3, items: [] }, off: { w: 4.4, items: [] },
  kept: { w: 2.6, items: [] }, l1: { w: 2, items: [] }, l2: { w: 2, items: [] }, l3: { w: 2, items: [] },
};
keyed.on.items.push(line(HINGE + 9, CY, FAR - 10, CY));
keyed.prep.items.push(arrow(352, CY, B - 106, CY, 12));
keyed.check.items.push(circle(330, CY - 112, 21));
keyed.check.items.push(path_(`M${P(320, CY - 112)}L${P(327, CY - 104)}L${P(341, CY - 121)}`));
keyed.check.items.push(mono(330, CY - 146, "inspectBuild()", { anchor: "middle", size: 15, ls: 0 }));
const ang = (-32 * Math.PI) / 180, len = 212;
keyed.off.items.push(line(HINGE + 6 * Math.cos(ang), CY + 6 * Math.sin(ang), HINGE + len * Math.cos(ang), CY + len * Math.sin(ang)));
keyed.off.items.push(mono(C, RB.y + RB.h + 36, "503 · innernet is stopped", { anchor: "middle", size: 16, ls: 0 }));
keyed.kept.items.push(path_(`M${P(B - 128, CY)}A128 128 0 1 1 ${P(B + 128, CY)}A128 128 0 1 1 ${P(B - 128, CY)}`));
keyed.kept.items.push(note(B, CY - 142, "kept, ready", { anchor: "middle", size: 26 }));
const legend = [
  ["l1", 710, "START", "build found · runtime prepared once · route points at it"],
  ["l2", 760, "STOP", "handler = null · runtime kept · requests get 503"],
  ["l3", 810, "RESTART", "route points at the same runtime again"],
];
for (const [k, y, h, s] of legend) {
  keyed[k].items.push(mono(152, y, h, { size: 17, ls: 3, weight: 600 }));
  keyed[k].items.push(mono(300, y, s, { size: 17, ls: 0 }));
}

writePlate("switch", "Start, stop, restart: the route's handler between a build and its prepared runtime", { con, main, det, acc, lbl });
appendKeyed("switch", keyed);
