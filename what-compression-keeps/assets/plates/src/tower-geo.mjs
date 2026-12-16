// The lighthouse, drawn once and used at any size: cut open by day (frame 02), its lamp room from
// close by (08), dark over the sea (16), small on the horizon (12, 13) and in the photograph (20).
// Left of the middle line is the outside, right of it the inside. Local units: X from the middle
// line, Z up from the ground. (x, y) is where the middle of its foot stands on the plate.

import { hatch, arc, circ, bez } from "./engrave.mjs";

export const T = { foot: 40, neck: 520, gal: 536, sill: 562, eave: 650, dome: 662, cap: 712, rod: 768, mast: 694, r0: 122, r1: 70, gw: 112, lw: 56 };
/** Half the shaft's width at height z. */
export const R = (z) => T.r1 + (T.r0 - T.r1) * Math.pow(1 - Math.min(1, Math.max(0, (z - T.foot) / (T.neck - T.foot))), 1.7);
const wall = (z) => 30 - 14 * ((z - T.foot) / (T.neck - T.foot));
export const at = ({ x, y, s }) => (X, Z) => [x + s * X, y - s * Z];
const steps = (a, b, d) => Array.from({ length: Math.floor((b - a) / d + 1e-6) + 1 }, (_, i) => a + i * d);

export function tower(sh, o) {
  const { s, cut = true, fine = true, room = true, shaft = true, cups = false, lens = "main", stone = "det" } = o, p = at(o);
  const prof = (side, z0 = T.foot, z1 = T.neck, inset = () => 0) => steps(z0, z1, (z1 - z0) / 24).map((z) => p(side * (R(z) - inset(z)), z));
  const box = (x0, x1, z0, z1, layer = "main", w) => { const q = [p(x0, z0), p(x1, z0), p(x1, z1), p(x0, z1)]; sh.face(q); sh.stroke(layer, q, true, w); };

  if (shaft) {
    box(-152, 152, 0, 20);
    box(-138, 138, 20, T.foot);
    if (fine) sh.add("det", hatch([p(40, 0), p(152, 0), p(152, 20), p(40, 20)], 5, -60));
    const L = prof(-1), Rr = prof(1);
    sh.face([...L, ...[...Rr].reverse()]);
    // the outside: two painted bands, courses of stone, the shade down the left edge
    const half = (z0, z1) => [...prof(-1, z0, z1), ...steps(z0, z1, (z1 - z0) / 4).reverse().map((z) => p(cut ? 0 : R(z), z))];
    for (const [a, b] of [[214, 306], [396, 470]]) {
      sh.add("det", hatch(half(a, b), fine ? 4.4 : 4, 0));
      sh.stroke("det", [p(-R(a), a), p(cut ? 0 : R(a), a)]);
      sh.stroke("det", [p(-R(b), b), p(cut ? 0 : R(b), b)]);
    }
    if (fine) {
      const bricks = [];
      steps(58, 200, 17).concat(steps(322, 386, 16)).forEach((z, j) => {
        for (let X = -R(z) + 12 + (j % 2) * 16; X < -6; X += 32) if ((j * 7 + Math.round(X)) % 3) bricks.push([p(X, z), p(Math.min(X + 24, -4), z)]);
      });
      sh.add(stone, bricks);
      sh.add(stone, steps(0, 3, 1).map((i) => prof(-1, 46, 516, () => 5 + i * 5.5).filter((_, k) => (k + i) % 7 !== 3)).map((l) => l));
    } else sh.add("det", steps(0, 2, 1).map((i) => prof(-1, 46, 516, () => 5 + i * 6)));
    // the inside: the wall in section, three floors, the ladders between them
    if (cut) {
      const inner = prof(1, T.foot, T.neck, wall);
      sh.add("det", hatch([...inner, ...[...Rr].reverse()], fine ? 5 : 4.4, -45));
      sh.stroke("main", inner, false, 1.9);
      sh.add("main", [[p(0, T.foot), p(0, T.neck)]], 1.9);
      const floors = [T.foot, 176, 300, 412, T.neck], ri = (z) => R(z) - wall(z);
      for (const z of floors.slice(1, 4)) { sh.add("main", [[p(0, z), p(ri(z), z)]], 1.9); sh.add("det", [[p(0, z - 7), p(ri(z - 7), z - 7)]]); }
      for (let i = 0; i < 4; i++) {
        const z0 = floors[i], z1 = floors[i + 1] - (i < 3 ? 0 : 0), a = i % 2 ? 40 : 14, b = i % 2 ? 14 : 40;
        const X = (t) => a + (b - a) * t, n = fine ? 9 : 5;
        sh.add("det", [[p(X(0) - 7, z0), p(X(1) - 7, z1)], [p(X(0) + 7, z0), p(X(1) + 7, z1)]]);
        sh.add("det", steps(1, n - 1, 1).map((k) => { const t = k / n, z = z0 + (z1 - z0) * t; return [p(X(t) - 7, z), p(X(t) + 7, z)]; }));
      }
      if (fine) {
        // oil, a chest, a bed, a shelf of logs
        for (const [bx, bz] of [[68, 40], [68, 72]]) { box(bx - 15, bx + 15, bz, bz + 30, "det"); sh.add("det", [[p(bx - 15, bz + 9), p(bx + 15, bz + 9)], [p(bx - 15, bz + 21), p(bx + 15, bz + 21)]]); }
        box(46, 76, 176, 204, "det"); sh.add("det", [[p(46, 195), p(76, 195)]]);
        sh.add("det", [[p(34, 312), p(62, 312), p(62, 322), p(34, 318)], [p(34, 300), p(34, 330)]]);
      }
    }
    sh.stroke("main", L); sh.stroke("main", Rr);
    sh.add("main", [[p(-T.r1, T.neck), p(T.r1, T.neck)]]);
    // the door, shut, and two windows
    const dx = cut ? -56 : -10, door = [p(dx - 22, 40), p(dx - 22, 106), ...arc(...p(dx, 106), 22 * s, Math.PI, Math.PI * 2, 3), p(dx + 22, 40)];
    sh.face(door); sh.stroke("main", door, true);
    if (fine) { sh.add("det", [-11, 0, 11].map((k) => [p(dx + k, 42), p(dx + k, 120)])); sh.stroke("main", circ(...p(dx + 13, 76), 3.4 * s, 2), false, 1.9); }
    for (const [wx, wz] of [[-52, 168], [-44, 342]]) {
      const win = [p(wx - 9, wz), p(wx - 9, wz + 20), ...arc(...p(wx, wz + 20), 9 * s, Math.PI, Math.PI * 2, 2), p(wx + 9, wz)];
      sh.face(win); sh.stroke("main", win, true, 1.9); sh.add("det", [[p(wx, wz), p(wx, wz + 28)], [p(wx - 9, wz + 14), p(wx + 9, wz + 14)]]);
    }
  }
  if (!room) return;

  // the lamp room: gallery, glass, lens and dome
  const br = (d) => [p(d * 70, 488), ...bez([d * 70, 488], [d * 74, 508], [d * 92, 512], [d * 106, 520], 8).map(([a, b]) => p(a, b)), p(d * 70, 520)];
  for (const d of [-1, 1]) { sh.face(br(d)); sh.stroke("main", br(d), true, 1.9); }
  box(-T.gw, T.gw, T.neck, T.gal);
  if (fine) sh.add("det", hatch([p(-T.gw, T.neck), p(T.gw, T.neck), p(T.gw, T.neck + 5), p(-T.gw, T.neck + 5)], 5, -60));
  box(-62, 62, T.gal, T.sill);
  if (fine) sh.add("det", [[p(-62, 549), p(62, 549)], ...[-40, -14, 14, 40].map((k) => [p(k, 536), p(k, 562)])]);
  box(-T.lw, T.lw, T.sill, T.eave);
  // the lens, a beehive of glass rings round the lamp
  const hive = [...bez([-16, 566], [-34, 580], [-34, 632], [-16, 646], 14), ...bez([16, 646], [34, 632], [34, 580], [16, 566], 14)].map(([a, b]) => p(a, b));
  sh.face(hive); sh.stroke(lens, hive, true, 1.9);
  const hw = (z) => 16 + 13.6 * Math.sin((Math.PI * (z - 566)) / 80);
  sh.add("det", (s > 1.5 ? [570, 574, 578, 582, 586, 590, 620, 624, 628, 632, 636, 640] : [572, 578, 585, 625, 632, 639]).map((z) => [p(-hw(z), z), p(hw(z), z)]));
  sh.stroke("det", circ(...p(0, 605), 15 * s, 2)); sh.stroke("det", circ(...p(0, 605), 10.5 * s, 2));
  // the panes in front of it
  sh.add("main", [-48.5, -28, 28, 48.5].map((k) => [p(k, T.sill), p(k, T.eave)]), 1.5);
  sh.add("det", [[p(-T.lw, 592), p(-hw(592) - 3, 592)], [p(hw(592) + 3, 592), p(T.lw, 592)], [p(-T.lw, 621), p(-hw(621) - 3, 621)], [p(hw(621) + 3, 621), p(T.lw, 621)]]);
  box(-68, 68, T.eave, T.dome);
  const dome = [...bez([-66, T.dome], [-58, 694], [-30, 708], [-9, T.cap], 14), ...bez([9, T.cap], [30, 708], [58, 694], [66, T.dome], 14)].map(([a, b]) => p(a, b));
  sh.face(dome); sh.stroke("main", dome, true);
  for (const k of [0.3, 0.66]) for (const d of [-1, 1]) sh.add("det", [bez([d * 66 * k, T.dome], [d * 58 * k, 694], [d * 30 * k, 708], [d * 9 * k, T.cap], 10).map(([a, b]) => p(a, b))]);
  if (fine) sh.add("det", steps(0, 4, 1).map((i) => bez([-62 + i * 5, T.dome + 2], [-54 + i * 5, 691], [-30 + i * 4, 703], [-11 + i * 2, 709], 10).slice(0, 10 - i).map(([a, b]) => p(a, b))));
  sh.add("main", [[p(0, 732), p(0, T.rod)]], 1.9);
  sh.face(circ(...p(0, 722), 10 * s, 3)); sh.stroke("main", circ(...p(0, 722), 10 * s, 3), false, 1.9);
  // the rail in front
  const posts = steps(-T.gw + 4, T.gw - 4, (2 * T.gw - 8) / (fine ? 14 : 10));
  sh.add("det", posts.map((X) => [p(X, T.gal), p(X, 582)]));
  sh.add("main", [[p(-T.gw, 583), p(T.gw, 583)]], 1.9);
  sh.add("det", [[p(-T.gw, 560), p(T.gw, 560)]]);
  // the mast for the wind cups, on the right of the gallery
  sh.add("main", [[p(96, T.gal), p(96, T.mast)]], 1.9);
  sh.add("det", [[p(96, 560), p(80, 536)], [p(96, 560), p(112, 536)]]);
  if (cups) for (const [c, o2] of [[-30, -1], [20, 1], [8, 1]]) {
    const [cx, cy] = p(96 + c, T.mast);
    sh.add("main", [[p(96, T.mast), [cx, cy]]], 1.9); sh.stroke("main", [...arc(cx, cy, 12 * s, o2 > 0 ? -Math.PI / 2 : Math.PI / 2, o2 > 0 ? Math.PI / 2 : Math.PI * 1.5, 2)], true, 1.9);
  }
}
/** Where things are, for the scenes: the lens, the top of the wind mast, the door. */
export const spots = (o) => { const p = at(o); return { lamp: p(0, 605), cups: p(96, T.mast), door: p((o.cut ?? true) ? -56 : -10, 80), gallery: p(T.gw, T.gal), r: o.s }; };

/** Rocks along a ground line, from x0 to x1, h high at their highest. */
export function rocks(sh, x0, x1, y, h, seed = 1, dense = 1) {
  const rnd = (i) => ((Math.sin(i * 127.1 + seed * 311.7) * 43758.5453) % 1 + 1) % 1;
  const n = Math.max(2, Math.round((x1 - x0) / (h * 1.5))), w = (x1 - x0) / n;
  for (const row of [0, 1]) for (let i = 0; i < n - row; i++) {
    const a = x0 + (i + row * 0.5) * w - w * 0.12, b = a + w * (1.12 + 0.2 * rnd(i + 9 * row)), H = h * (row ? 0.62 : 1) * (0.62 + 0.38 * rnd(i * 3 + row));
    const q = [[a, y], [a + w * 0.1, y - H * 0.5], [a + w * (0.26 + 0.1 * rnd(i + 20)), y - H * (0.86 + 0.14 * rnd(i + 30))], [a + w * (0.58 + 0.08 * rnd(i + 40)), y - H], [a + w * 0.9, y - H * 0.56], [b, y]];
    sh.face(q); sh.stroke("main", q, false, 1.9);
    const ridge = [q[3], [q[3][0] + w * 0.06, y - H * 0.5], [q[3][0] - w * 0.05, y]];
    sh.stroke("det", ridge);
    sh.add("det", hatch([q[3], q[4], q[5], ridge[2], ridge[1]], 6.5 / dense, -62));
    sh.stroke("det", [q[2], [q[2][0] + w * 0.05, y - H * 0.4], [q[2][0] - w * 0.04, y - H * 0.12]]);
  }
}

// ---------------------------------------------------------------- where it stands in this film
/** Frame 02: the tower, the recorder it is wired to, and the three wires. */
export const TOWER = { x: 318, y: 834, s: 0.93 };
export const REC = { x: 700, y: 772, w: 450, h: 72, slot: 762, plugs: [[700, 788], [700, 808], [700, 828]], keys: [[782, 794], [872, 794], [962, 794]], clock: [1086, 808, 27] };
const S2 = spots(TOWER);
export const WIRES = {
  wind: `M${S2.cups[0] + 3} ${S2.cups[1] + 44}H652Q666 ${S2.cups[1] + 44} 666 ${S2.cups[1] + 58}V774Q666 788 680 788H688`,
  lamp: `M${S2.lamp[0] + 40} ${S2.lamp[1] + 6}H632Q646 ${S2.lamp[1] + 6} 646 ${S2.lamp[1] + 20}V794Q646 808 660 808H688`,
  door: `M${S2.door[0] + 22} ${S2.door[1] + 18}H${S2.door[0] + 40}V822Q${S2.door[0] + 40} 828 ${S2.door[0] + 46} 828H688`,
};
/** Frame 08: the lamp room from close by, and where its light is. */
export const LANTERN = { x: 112, y: 1936, s: 2.2, shaft: false };
export const LENS = spots(LANTERN).lamp;
/** Frames 12 and 13: the board on the quay. Its rows, where a tin plate hangs in each, and its title. */
export const BOARD = { x: 660, y: 196, w: 640, h: 432, rows: [322, 425, 528], label: 704, slot: { x: 930, w: 324, h: 78 }, title: 251, quay: 782 };
/** Frame 16: the dark lighthouse, the boat on the rocks, the skipper who points at the lamp. */
export const SEA = { tower: { x: 196, y: 628, s: 0.62, cut: false }, boat: [704, 688], skipper: [997, 671] };
/** Frame 19: the cabinet of old nights. hole(c, r) is one pigeonhole; ours is the empty one. */
export const SHELF = { x: 792, y: 156, cols: 4, rows: 3, w: 212, h: 188, d: 18, empty: [1, 1] };
export const hole = (c, r) => ({ x: SHELF.x + SHELF.d + c * (SHELF.w + SHELF.d), y: SHELF.y + SHELF.d + r * (SHELF.h + SHELF.d) });
/** Frame 20: the photograph, and the glass that looks at its wall from close by. */
export const PHOTO = { x: -88, y: 276, w: 560, h: 430, tower: { x: 214, y: 640, s: 0.44, cut: false } };
export const GLASS = { x: 566, y: 590, r: 128, tower: { x: 682, y: 890, s: 2, cut: false, room: false } };
