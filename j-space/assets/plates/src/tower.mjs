// tower: THE AI, CUT OPEN. Twenty-five floors at the depths the paper read, each a row of
// unmarked dials; a shaft the question climbs; a sign on top for the answer; and on floor 67 one
// small room, 5% of its floor wide.
//
//   node assets/plates/src/tower.mjs      writes tower.svg and facade.svg

import { Q, line, rect, path_, hatch, rand, writePlate, join, M, O, solid, box } from "./sc.mjs";
import { appendKeyed } from "./keyed.mjs";
import { DEPTHS, T, yd, floorOf, ROOM, SIGN, INTAKE, dialsOf } from "./tower-geo.mjs";

// ------------------------------------------------------------------ what both fronts share
const ground = () => ({
  con: [line(112, T.ground, 536, T.ground)],
  det: [hatch(112, T.ground, 418, 13, 8, -55)],
});
const roof = [
  path_(`M${Q(118, 199)}H${498 - 160}M${Q(118, 199)}V${206 - 90}H${498 - 160}V${199 - 90}`),
  path_(`M${Q(125, 206)}V${212 - 90}H${491 - 160}V${206 - 90}`),
];
const sign = {
  main: [
    solid(box(SIGN.x, SIGN.y, SIGN.w, SIGN.h)),
    path_(`M${Q(486, 224)}H${588 - 160}`), path_(`M${Q(486, 262)}L${Q(512, 226)}`),
    path_(`M${Q(520, 224)}V${SIGN.y - 90}`), path_(`M${Q(568, 224)}V${SIGN.y - 90}`),
    rect(SIGN.x, SIGN.y, SIGN.w, SIGN.h, 3),
  ],
  det: [rect(SIGN.x + 5, SIGN.y + 5, SIGN.w - 10, SIGN.h - 10, 1), path_(O(588, 224, 3.4))],
};
const intake = {
  main: [path_(`M${Q(486, INTAKE.y)}H${522 - 160}V${850 - 90}`), path_(`M${Q(522, 801)}H${514 - 160}V${845 - 90}H${522 - 160}`)],
  det: [hatch(490, 796, 20, 50, 5, -45), path_(`M${Q(486, INTAKE.y - 6)}H${526 - 160}V${INTAKE.y - 90}`)],
};

// ------------------------------------------------------------------ the section
{
  const con = [...ground().con], main = [], det = [...ground().det];
  // walls, cut through
  for (const x of [T.out0, T.in1]) main.push(rect(x, T.ceil, 18, T.ground - T.ceil));
  det.push(hatch(T.out0, T.ceil, 18, T.ground - T.ceil, 5.5, -50), hatch(T.in1, T.ceil, 18, T.ground - T.ceil, 5.5, -50));
  main.push(...roof, ...sign.main, ...intake.main);
  det.push(...sign.det, ...intake.det, hatch(148, 206, 320, 6, 5, -50));
  // floors
  for (const d of DEPTHS) {
    const y = yd(d), [a, b] = T.shaft;
    main.push(join([M(T.in0, y, a, y), M(b, y, T.in1, y)]));
    det.push(join([M(T.in0, y + 3.4, a, y + 3.4), M(b, y + 3.4, T.in1, y + 3.4)]));
    const dots = dialsOf(d);
    det.push(join(dots.map(([x, cy]) => O(x, cy, 6.6))));
    det.push(`<path class="pt" d="${dots.map(([x, cy], i) => {
      const a0 = (-140 + 280 * rand(i + 1, d + 3)) * (Math.PI / 180);
      return M(x, cy, x + 5.4 * Math.sin(a0), cy - 5.4 * Math.cos(a0));
    }).join("")}"/>`);
    det.push(join(dots.map(([x, cy]) => M(x - 4, cy + 8.6, x + 4, cy + 8.6))));
  }
  // the basement, under floor 0
  det.push(hatch(148, 840, 320, 10, 6, 45));
  // the shaft
  main.push(line(T.shaft[0], 214, T.shaft[0], 850), line(T.shaft[1], 214, T.shaft[1], 850));
  writePlate("tower", "The AI, cut open", { con, main, det, acc: [], lbl: [] });
  // the room: its wall, its door to the floor, and the light, which the scenes switch
  const r = ROOM;
  appendKeyed("tower", {
    light: { w: 0, items: [solid(box(r.x0, r.y0, r.x1 - r.x0, r.y1 - r.y0), "light")] },
    room: { w: 2.2, items: [line(r.x0, r.y0, r.x0, r.y0 + 6), line(r.x0, r.y1 - 2, r.x0, r.y1), rect(r.x0, r.y0, r.x1 - r.x0, r.y1 - r.y0)] },
  });
}

// ------------------------------------------------------------------ the front, closed
// The wall itself is a pair of keyed groups, so that frame 02 can swing it open.
{
  const con = [...ground().con], front = [], fd = [];
  front.push(solid(box(T.out0, T.ceil, T.out1 - T.out0, T.ground - T.ceil)), rect(T.out0, T.ceil, T.out1 - T.out0, T.ground - T.ceil));
  const cols = [156, 227, 298, 369, 440], W = 36;
  // piers between the windows
  for (const x of [T.out0 + 12, ...cols.slice(1).map((c) => c - 17.5), T.out1 - 8]) fd.push(line(x - 3, 222, x - 3, 812), line(x + 3, 222, x + 3, 812));
  for (const d of DEPTHS) {
    const { y0, y1 } = floorOf(d);
    front.push(`<path class="thin" d="${M(T.out0, y1 + 1.5, T.out1, y1 + 1.5)}"/>`);
    if (d === 0) continue;
    // closed shutters
    const hh = y1 - y0 - 5, n = 4;
    fd.push(join(cols.map((x) => `M${Q(x, y0 + 1)}h${W}v${hh}h${-W}Z`)));
    fd.push(join(cols.flatMap((x) => Array.from({ length: n }, (_, i) => M(x + 3, y0 + 1 + ((i + 1) * hh) / (n + 1), x + W - 3, y0 + 1 + ((i + 1) * hh) / (n + 1))))));
  }
  // the ground floor: dressed stone
  fd.push(line(130, 825, 486, 825), line(130, 844, 486, 844));
  fd.push(join(Array.from({ length: 14 }, (_, i) => M(140 + i * 25, 815 + (i % 2) * 10, 140 + i * 25, 825 + (i % 2) * 10))));
  fd.push(join(Array.from({ length: 8 }, (_, i) => M(152 + i * 44, 838, 152 + i * 44, 850))));
  writePlate("facade", "The AI, closed", { con, main: [...roof, ...sign.main, ...intake.main], det: [...ground().det, ...sign.det, ...intake.det], acc: [], lbl: [] });
  appendKeyed("facade", { front: { w: 2, items: front }, frontd: { w: 1.3, items: fd } });
}
