// The figures of this film, drawn with the engraving engine: an agent (one speaking machine, the
// same for all four), a translator at a desk, and the calculator. Each takes a sheet, the layer it
// draws into, a place and a scale. A face hides what was drawn before it.

import { arc, bez, circ, ell, hatch } from "./engrave.mjs";

const at = (X, Y, s) => (pts) => pts.map(([x, y]) => [X + s * x, Y + s * y]);
export const rr = (x, y, w, h, r) => [...arc(x + r, y + r, r, Math.PI, Math.PI * 1.5, 2.5), ...arc(x + w - r, y + r, r, Math.PI * 1.5, Math.PI * 2, 2.5), ...arc(x + w - r, y + h - r, r, 0, Math.PI / 2, 2.5), ...arc(x + r, y + h - r, r, Math.PI / 2, Math.PI, 2.5)];
const rc = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

/** The way each agent wants to be asked: the shape of its mouth. c: the middle, r: half its size. */
export const MOUTHS = [
  (x, y, r) => circ(x, y, r, 2),
  (x, y, r) => rc(x - r * 0.92, y - r * 0.92, r * 1.84, r * 1.84),
  (x, y, r) => [[x, y - r * 1.08], [x + r * 1.14, y + r * 0.86], [x - r * 1.14, y + r * 0.86]],
  (x, y, r) => [[x, y - r * 1.26], [x + r * 1.26, y], [x, y + r * 1.26], [x - r * 1.26, y]],
];
/** Where things are on an agent, in its own units (300 wide, 314 high, its foot at y 314). */
export const A = { eyes: [[112, 90], [188, 90]], eye: 21, mouth: [150, 136], mr: 14, hub: [276, 240], plate: [52, 234, 196, 50] };

/** An agent. (X, Y) is its top left, s its scale. Its name goes on the plate on its chest. */
export function agent(S, key, X, Y, s, { kind = 0, detail = key, shade = detail } = {}) {
  const t = at(X, Y, s), big = s > 0.7, M = big ? 2.6 : 1.9, D = big ? 1.4 : 1.05, dx = 24, dy = -15;
  const main = (p, c = true, w = M) => S.stroke(key, t(p), c, w);
  const det = (ls, w = D) => S.add(detail, ls.map(t), w);
  const tone = (p, g, a, w = big ? 1.1 : 0.9) => S.add(shade, hatch(t(p), big ? g : g * 0.72, a), w);
  const box = (x, y, w, h) => {
    const top = [[x, y], [x + dx, y + dy], [x + w + dx, y + dy], [x + w, y]], side = [[x + w, y], [x + w + dx, y + dy], [x + w + dx, y + h + dy], [x + w, y + h]];
    S.face(t(top)); S.face(t(side)); S.face(t(rc(x, y, w, h)));
    main(rc(x, y, w, h)); main([[x, y], [x + dx, y + dy], [x + w + dx, y + dy], [x + w, y]], false);
    main([[x + w + dx, y + dy], [x + w + dx, y + h + dy], [x + w, y + h]], false);
    tone(side, 6, -32);
  };
  // the foot, the body, the neck
  box(24, 298, 252, 16);
  box(38, 188, 224, 110);
  const neck = [[130, 158], [130, 181], [134, 184], [178, 184], [182, 181], [182, 158]];
  S.face(t(neck)); main(neck, false, big ? 2.2 : 1.6);
  if (big) det([[[130, 170], [182, 170]], [[130, 176], [182, 176]]]);
  tone([[162, 160], [181, 160], [181, 182], [162, 182]], 4.4, 90);
  // the chest: vents, and a plate for the name
  if (big) {
    det([0, 1, 2, 3].map((i) => [[62, 201 + i * 7], [146, 201 + i * 7]]));
    S.stroke(detail, t(circ(222, 211, 11, 2)), false, D); det([[[222, 211], [229, 204]]]);
    S.stroke(detail, t(circ(190, 211, 5, 2)), false, D);
  } else det([[[62, 204], [146, 204]], [[62, 216], [146, 216]]]);
  const [px, py, pw, ph] = A.plate;
  main(rr(px, py, pw, ph, 5), true, big ? 2 : 1.4);
  if (big) { S.stroke(detail, t(rr(px + 4, py + 4, pw - 8, ph - 8, 3)), true, D); det([px + 11, px + pw - 11].map((x) => circ(x, py + ph / 2, 2.4, 1.2))); }
  // the head
  const aer = [[164, 24], [164, 4]];
  main(aer, false); S.face(t(circ(164, -2, 7, 1.6))); main(circ(164, -2, 7, 1.6), false, big ? 2.2 : 1.6);
  const knob = rc(154, 17, 20, 10); S.face(t(knob)); main(knob, true, big ? 2 : 1.4);
  const ear = rr(45, 84, 18, 34, 6); S.face(t(ear)); main(ear, true, big ? 2.2 : 1.5);
  box(60, 38, 180, 126);
  if (big) S.stroke(detail, t(rr(69, 47, 162, 108, 6)), true, D);
  if (big) det([[78, 56], [222, 56], [78, 146], [222, 146]].map(([x, y]) => circ(x, y, 2.4, 1.2)));
  const ear2 = ell(253, 90, 7, 15, 0, Math.PI * 2, 1.6); S.face(t(ear2)); main(ear2, false, big ? 2.2 : 1.5);
  for (const [x, y] of A.eyes) { main(circ(x, y, A.eye, 2), false, big ? 2.4 : 1.7); if (big) S.stroke(detail, t(circ(x, y, A.eye - 5, 2)), false, D); }
  const [mx, my] = A.mouth, m = MOUTHS[kind](mx, my, A.mr);
  main(m, true, big ? 2.4 : 1.7); S.add(shade, hatch(t(m), big ? 3.2 : 1.6, -45), big ? 1.3 : 0.9);
}

/** A translator at a desk, seen from the front. (X, Y) is the middle of the desk's foot. */
export function translator(S, key, X, Y, s = 1, { detail = key } = {}) {
  const t = at(X, Y, s), main = (p, c = true, w = 1.9) => S.stroke(key, t(p), c, w), det = (ls, w = 1.05) => S.add(detail, ls.map(t), w);
  // the person: shoulders, neck, head, and the headphones
  const sh = [[-31, -44], ...bez([-31, -48], [-31, -64], [-21, -68], [-9, -71]), [9, -71], ...bez([9, -71], [21, -68], [31, -64], [31, -48]), [31, -44]];
  S.face(t(sh)); main(sh, false);
  det([[[-10, -70], [0, -58]], [[10, -70], [0, -58]]]);
  const neck = rc(-5.5, -78, 11, 9); S.face(t(neck)); main([[-5.5, -78], [-5.5, -70]], false, 1.6); main([[5.5, -78], [5.5, -70]], false, 1.6);
  const head = ell(0, -89, 12, 14, 0, Math.PI * 2, 2); S.face(t(head)); main(head, false);
  det([bez([-11.4, -93], [-6, -97], [5, -98], [11.4, -93])]);
  main(arc(0, -90, 16.5, Math.PI * 1.04, Math.PI * 1.96, 2), false, 2);
  for (const x of [-20, 14]) { const c = rr(x, -97, 6, 16, 3); S.face(t(c)); main(c, true, 1.7); }
  main(bez([-17, -82], [-17, -75], [-9, -76], [-5, -79.5], 8), false, 1.4);
  // the desk
  const top = rc(-64, -45, 128, 7), fr = rc(-58, -38, 116, 38);
  S.face(t(top)); S.face(t(fr)); main(top); main(fr);
  S.stroke(detail, t(rc(-51, -31, 102, 24)), true, 1.05);
  S.add(detail, hatch(t(rc(-58, -38, 116, 5)), 3.4, 90), 0.9);
  // a lamp and an open book
  det([[[-46, -45], [-46, -62]]], 1.4); const lamp = [[-57, -61], [-51, -71], [-41, -71], [-35, -61]]; S.face(t(lamp)); main(lamp, true, 1.5);
  const bk = [...bez([34, -48], [38, -52], [43, -52], [46, -48], 8), ...bez([46, -48], [49, -52], [54, -52], [58, -48], 8), [58, -45], [34, -45]];
  S.face(t(bk)); main(bk, true, 1.4); det([[[46, -48], [46, -45]]]);
}

/** The calculator: bc, drawn as the adding machine it never was. 440 wide, 372 high. */
export const C = { win: [106, 96, 232, 40], crank: [372, 222], plate: [146, 312, 128, 38] };
export function calculator(S, key, X, Y, s, { detail = key } = {}) {
  const t = at(X, Y, s), big = s > 0.6, M = big ? 2.6 : 1.8, D = big ? 1.4 : 1;
  const main = (p, c = true, w = M) => S.stroke(key, t(p), c, w), det = (ls, w = D) => S.add(detail, ls.map(t), w);
  const tone = (p, g, a, w = big ? 1.1 : 0.9) => S.add(detail, hatch(t(p), big ? g : g * 0.6, a), w);
  // the roll of paper behind it
  const paper = [[150, 66], [150, 6], ...bez([150, 6], [190, -6], [240, 16], [290, 2], 10), [290, 66]];
  S.face(t(paper)); main(paper, false, big ? 2 : 1.4);
  if (big) det([0, 1, 2].map((i) => [[166, 24 + i * 12], [166 + [84, 104, 62][i], 24 + i * 12]]), 1.2);
  const roll = rr(132, 48, 176, 34, 15); S.face(t(roll)); main(roll);
  if (big) det([[[148, 56], [292, 56]], [[140, 73], [300, 73]]]);
  // the housing: its top, the window for the figures
  const hood = [[72, 150], [88, 84], [356, 84], [372, 150]], hside = [[356, 84], [372, 76], [394, 142], [372, 150]];
  S.face(t(hside)); main([[356, 84], [372, 76], [394, 142]], false); tone(hside, 6, -60);
  S.face(t(hood)); main(hood);
  const [wx, wy, ww, wh] = C.win; main(rr(wx, wy, ww, wh, 6), true, big ? 2.2 : 1.5);
  if (big) { S.stroke(detail, t(rr(wx + 5, wy + 5, ww - 10, wh - 10, 3)), true, D); det([1, 2, 3, 4, 5, 6].map((i) => [[wx + 5 + (i * (ww - 10)) / 7, wy + 5], [wx + 5 + (i * (ww - 10)) / 7, wy + wh - 5]])); }
  // the keyboard slopes towards us
  const slope = [[72, 150], [372, 150], [412, 300], [32, 300]], side = [[372, 150], [394, 142], [436, 290], [412, 300]];
  S.face(t(side)); main([[394, 142], [436, 290], [412, 300]], false); tone(side, 6, -60);
  S.face(t(slope)); main(slope);
  if (big) S.stroke(detail, t([[84, 160], [360, 160], [395, 290], [49, 290]]), true, D);
  const rows = big ? 4 : 3, cols = big ? 7 : 5;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const v = (r + 0.6) / (rows + 0.2), y = 160 + 130 * v, x0 = 84 - 35 * v, x1 = 360 + 35 * v, x = x0 + ((c + 0.5) / cols) * (x1 - x0), q = (big ? 13 : 17) + 2.5 * v;
    if (big) S.stroke(detail, t(ell(x, y + 4.5, q, q * 0.66, 0.1, Math.PI - 0.1, 2)), false, D);
    S.stroke(key, t(ell(x, y, q, q * 0.66, 0, Math.PI * 2, 2)), true, big ? 1.9 : 1.3);
    if (big) S.stroke(detail, t(ell(x, y - 0.5, q - 4, (q - 4) * 0.62, 0, Math.PI * 2, 2)), true, 1);
  }
  // the base, with a plate for its name
  const base = rc(22, 300, 400, 62), bs = [[422, 300], [444, 291], [444, 352], [422, 362]];
  S.face(t(bs)); main([[436, 294], [444, 291], [444, 352], [422, 362]], false); tone(bs, 6, -60);
  S.face(t(base)); main(base);
  if (big) { S.stroke(detail, t(rc(31, 307, 382, 48)), true, D); const [x, y, w, h] = C.plate; S.face(t(rr(x, y, w, h, 5))); main(rr(x, y, w, h, 5), true, 2); det([circ(x + 11, y + h / 2, 2.4, 1.2), circ(x + w - 11, y + h / 2, 2.4, 1.2)]); }
  for (const x of [44, 376]) { const f = rc(x, 362, 24, 10); S.face(t(f)); main(f, true, big ? 2 : 1.3); }
}
/** Its crank, a part by itself, so that it can turn. */
export function crank(S, key, X, Y, s) {
  const t = at(X, Y, s), big = s > 0.6, [cx, cy] = C.crank, w = big ? 2.4 : 1.6;
  const arm = [[cx + 24, cy + 5], [cx + 60, cy - 84], [cx + 70, cy - 80], [cx + 38, cy + 10]], knob = rr(cx + 52, cy - 120, 24, 40, 10), hub = circ(cx + 30, cy + 6, 14, 2);
  S.face(t(arm)); S.stroke(key, t(arm), true, w); S.face(t(knob)); S.stroke(key, t(knob), true, w); S.face(t(hub)); S.stroke(key, t(hub), true, w); S.stroke(key, t(circ(cx + 30, cy + 6, 5, 1.5)), true, w * 0.7);
}
