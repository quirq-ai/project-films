// parts: the things that come back through the film, drawn once. Each takes a sheet (or an Art, for
// a thing that moves), where it stands, a scale, and the layers its lines (m) and its detail (d) go on.
//
//   shut, open, mark   the umbrella: hanging by its crook, open in the rain, and as a pin on the wall
//   tag                a luggage tag on a string
//   hat ... trombone   other things handed in

import { path_, place, line, poly, rect, rrect, circ, arc, hatch, ticks, r1 } from "./ink.mjs";

const P = (o) => (d) => path_(d, o);
const flat = (...a) => a.flat(3);

// ---------------------------------------------------------------- the umbrella
/** Hanging by its crook: (x, y) is the rail it hangs on. About 470 tall at s = 1. */
export function shut(sh, x, y, s = 1, { m = "main", d = "det", f = m, w = 2.4, dw = 1.3, flip = 1, rot = 0 } = {}) {
  const p = P({ x, y, s, flip, rot });
  const crook = p("M31.5 16.5C31.5 -.9 17.4 -15 0 -15C-17.4 -15 -31.5 -.9 -31.5 16.5L-31.5 31C-31.5 42 -16.5 42 -16.5 31L-16.5 16.5C-16.5 7.4 -9.1 0 0 0C9.1 0 16.5 7.4 16.5 16.5L16.5 96L31.5 96Z")[0];
  const body = p("M8 126C3 150 2 172 5 198C8 236 14 334 19.5 426L28.5 426C34 334 40 236 43 198C46 172 45 150 40 126C34 118 14 118 8 126Z")[0];
  sh.solid(f, p("M21 106L27 106L27 124L21 124Z")[0], { w });
  sh.solid(m, p("M20.5 424L27.5 424L26 462L22 462Z")[0], { w });
  sh.solid(f, body, { w });
  // the folds, wound round the stick
  sh.add(d, p("M15 122C10 160 12 250 21.5 424M24 120C31 172 28 262 24 426M34 122C40 168 35 250 26.5 424M9 128C22 176 37 214 37 248C36 306 31 372 28 420M4 172C13 226 18 300 21 372"), { w: dw });
  sh.add(d, hatch(p("M30 132C42 160 42 190 39 226C36 290 32 360 28 420L25 420C29 350 33 280 33 226C34 190 34 160 30 132Z")[0], 5 * s, -58), { w: dw * 0.8 });
  const strap = p("M4 188C16 198 32 198 44.5 186L44 201C32 212 16 212 5.5 203Z")[0];
  sh.solid(f, strap, { w: w * 0.8 });
  sh.add(m, place([circ(32, 201, 3.4)], { x, y, s, flip, rot }), { w: dw });
  for (const q of [10, 19, 29, 38]) sh.solid(m, place([circ(q, 121.5, 3)], { x, y, s, flip, rot })[0], { w: dw });
  sh.solid(f, crook, { w });
  sh.add(d, p("M27 22C27 4 15 -10 0 -10C-15 -10 -27 2 -27 18M21 18C20 4 10 -5 0 -5.5M27 30L27 88M21.5 34L21.5 70M24 60L24 92M-27 22L-27 30"), { w: dw });
  sh.solid(m, place([rrect(13.5, 94, 21, 14, 3)], { x, y, s, flip, rot })[0], { w: w * 0.8 });
  sh.add(d, p("M14 98.5L34 98.5M14 103.5L34 103.5"), { w: dw });
}

/** Open: (x, y) is the hand that holds it. About 340 wide and 330 tall at s = 1. */
export function open(sh, x, y, s = 1, { m = "main", d = "det", f = m, f2 = f, w = 2.4, dw = 1.3, flip = 1, rot = 0 } = {}) {
  const p = P({ x, y, s, flip, rot });
  const shaft = p("M-3.2 -184L3.2 -184L3.2 -40L-3.2 -40Z")[0];
  sh.solid(f, shaft, { w: w * 0.8 });
  sh.add(d, p("M-2 -150C-18 -158 -40 -164 -62 -170M2 -150C18 -158 40 -164 62 -170"), { w: dw * 1.2 });
  sh.solid(m, place([rrect(-7, -156, 14, 11, 2)], { x, y, s, flip, rot })[0], { w: dw * 1.2 });
  const crook = p("M7.5 -42L7.5 20C7.5 38 -6 52 -22 52C-38 52 -51.5 38 -51.5 20L-51.5 12C-51.5 2 -36.5 2 -36.5 12L-36.5 20C-36.5 29 -30 37 -22 37C-14 37 -7.5 29 -7.5 20L-7.5 -42Z")[0];
  sh.solid(f, crook, { w });
  sh.add(d, p("M3 -34L3 20C3 36 -9 47 -22 47C-35 47 -46 38 -47 22M-3 -30L-3 18C-3 32 -12 42 -22 42"), { w: dw });
  sh.solid(m, p("M0 -270L2.4 -302L-2.4 -302L0 -270Z")[0], { w });
  const rim = "M-170 -172C-160 -236 -86 -274 0 -274C86 -274 160 -236 170 -172Q142 -191 108 -164Q74 -184 38 -160Q0 -181 -38 -160Q-74 -184 -108 -164Q-142 -191 -170 -172Z";
  sh.solid(f, p(rim)[0], { w });
  const panel = {
    l2: "M0 -274C-86 -274 -160 -236 -170 -172Q-142 -191 -108 -164C-100 -222 -60 -270 0 -274Z",
    l1: "M0 -274C-60 -270 -100 -222 -108 -164Q-74 -184 -38 -160C-38 -222 -20 -268 0 -274Z",
    c: "M0 -274C-20 -268 -38 -222 -38 -160Q0 -181 38 -160C38 -222 20 -268 0 -274Z",
    r1: "M0 -274C20 -268 38 -222 38 -160Q74 -184 108 -164C100 -222 60 -270 0 -274Z",
    r2: "M0 -274C60 -270 100 -222 108 -164Q142 -191 170 -172C160 -236 86 -274 0 -274Z",
  };
  for (const k of ["l1", "r1"]) sh.add(f2, p(panel[k]), { w: dw });
  sh.add(m, p("M0 -274C-20 -268 -38 -222 -38 -160M0 -274C20 -268 38 -222 38 -160M0 -274C-60 -270 -100 -222 -108 -164M0 -274C60 -270 100 -222 108 -164"), { w: w * 0.75 });
  sh.add(d, hatch(p(panel.r2)[0], 7 * s, -34), { w: dw });
  sh.add(d, hatch(p(panel.r1)[0], 11 * s, -60, { from: 0.45 }), { w: dw * 0.9 });
  sh.add(d, p("M-146 -196C-130 -230 -96 -252 -62 -262M-132 -190C-118 -220 -92 -242 -66 -254M-84 -186C-78 -216 -62 -244 -40 -262M-14 -184C-13 -214 -9 -242 -4 -260"), { w: dw });
  for (const [a, b] of [[-170, -172], [-108, -164], [-38, -160], [38, -160], [108, -164], [170, -172]]) sh.solid(m, place([circ(a, b, 3.2)], { x, y, s, flip, rot })[0], { w: dw });
}

/** The pin: the same umbrella, small. (x, y) is the middle; about 46 wide at s = 1. */
export const mark = (x, y, s = 1) =>
  `<g transform="translate(${r1(x)} ${r1(y)}) scale(${s})"><path class="af" stroke-width="2.2" d="M-23 1C-21 -15 -11 -22 0 -22C11 -22 21 -15 23 1Q18 -4 12.5 1Q6.5 -4 0 1Q-6.5 -4 -12.5 1Q-18 -4 -23 1Z"/><path class="a" stroke-width="1.5" d="M0 -22C-6 -18 -12 -9 -12.5 1M0 -22C6 -18 12 -9 12.5 1M0 -22V-26"/><path class="a" stroke-width="2.4" d="M0 0V18C0 25 -10 25 -10 18"/></g>`;

/** A luggage tag on a string, as markup: the string starts at (x, y), the tag hangs under it. */
export const tag = (x, y, text, { s = 1, rot = 0, dx = 14, dy = 34, cls = "kf", font = 21, w = 78 } = {}) =>
  `<g transform="translate(${r1(x)} ${r1(y)}) scale(${s})"><path class="a" stroke-width="1.5" d="M0 0C${dx * 0.1} ${dy * 0.5} ${dx * 0.6} ${dy * 0.6} ${dx} ${dy}"/><g transform="translate(${dx} ${dy}) rotate(${rot})"><path class="${cls}" stroke-width="2" d="M-${w / 2 - 10} -6L-${w / 2} 6V34H${w / 2}V6L${w / 2 - 10} -6Z"/><circle class="a" stroke-width="1.4" cx="0" cy="1" r="3.4"/><text x="0" y="27" text-anchor="middle" font-size="${font}" font-weight="600" class="mono ta" letter-spacing=".5">${text}</text></g></g>`;

// ---------------------------------------------------------------- other things handed in
// (x, y) is the middle of the base unless it says otherwise.
export function hat(sh, x, y, s = 1, { m = "main", d = "det" } = {}) {
  const p = P({ x, y, s });
  sh.solid(m, p("M-58 -8C-40 4 40 4 58 -8C50 -16 34 -16 30 -18L26 -58C10 -66 -10 -66 -26 -58L-30 -18C-34 -16 -50 -16 -58 -8Z")[0]);
  sh.add(d, p("M-30 -18C-14 -10 14 -10 30 -18M-29 -27C-14 -19 14 -19 29 -27M-20 -60C-8 -54 8 -54 20 -60M-28 -25L-26 -20M-18 -21L-17 -16M-6 -19L-6 -14M6 -19L6 -14M18 -21L17 -16M18 -50L22 -30M12 -52L15 -30M-48 -8C-30 -1 30 -1 48 -8"));
}
export function bear(sh, x, y, s = 1, { m = "main", d = "det" } = {}) {
  const q = { x, y, s }, p = P(q), c = (...a) => place([circ(...a)], q)[0];
  sh.solid(m, c(-19, -88, 10)); sh.solid(m, c(19, -88, 10));
  sh.solid(m, p("M-24 -46C-34 -20 -30 0 0 0C30 0 34 -20 24 -46Z")[0]);
  sh.solid(m, c(-30, -32, 9, 17)); sh.solid(m, c(30, -32, 9, 17));
  sh.solid(m, c(-19, -6, 12, 9)); sh.solid(m, c(19, -6, 12, 9));
  sh.solid(m, c(0, -66, 27, 25));
  sh.add(d, [c(0, -57, 12, 9), c(0, -25, 15, 16), c(-19, -88, 5), c(19, -88, 5), c(-19, -6, 6, 4), c(19, -6, 6, 4)]);
  sh.add(m, p("M-4 -62L4 -62L0 -57ZM0 -57L0 -53M-5 -51C-2 -49 2 -49 5 -51"), { w: 1.6 });
  sh.add(m, [c(-10, -71, 2.2), c(10, -71, 2.2)]);
}
export function bag(sh, x, y, s = 1, { m = "main", d = "det" } = {}) {
  const p = P({ x, y, s });
  sh.solid(m, p("M-22 -62C-22 -92 22 -92 22 -62L15 -62C15 -82 -15 -82 -15 -62Z")[0]);
  sh.solid(m, p("M-54 -62L54 -62L60 0L-60 0Z")[0]);
  sh.add(m, p("M-54 -62C-40 -28 40 -28 54 -62"), { w: 1.8 });
  sh.solid(m, p("M-11 -44L11 -44L11 -28L-11 -28Z")[0], { w: 1.8 });
  sh.add(d, p("M-50 -8L50 -8M-52 -4L52 -4M0 -40L0 -32M-46 -50C-36 -26 36 -26 46 -50M-56 -16L-40 -16M56 -16L40 -16"));
  sh.add(d, hatch(poly(p("M34 -40L56 -46L60 0L38 0Z")[0].pts, true), 7 * s, -50));
}
export function bottle(sh, x, y, s = 1, { m = "main", d = "det" } = {}) {
  const p = P({ x, y, s });
  sh.solid(m, p("M-15 0L-15 -56C-15 -68 -8 -68 -8 -78L8 -78C8 -68 15 -68 15 -56L15 0Z")[0]);
  sh.solid(m, p("M-9 -78L-9 -90L9 -90L9 -78Z")[0]);
  sh.add(d, p("M-15 -44L15 -44M-15 -16L15 -16M-9 -84L9 -84M10 -54L10 -4M-10 -38L4 -38M-10 -32L6 -32M-10 -26L2 -26"));
}
export function books(sh, x, y, s = 1, { m = "main", d = "det" } = {}) {
  const p = P({ x, y, s });
  for (const [a, b, h, t] of [[-34, -8, 80, 0], [-8, 12, 70, 0], [14, 40, 76, 8]]) {
    const b1 = p(`M${a} 0L${a + t} -${h}L${b + t} -${h}L${b} 0Z`)[0];
    sh.solid(m, b1);
    sh.add(d, p(`M${a + t * 0.8} -${h * 0.82}L${b + t * 0.8} -${h * 0.82}M${a + t * 0.74} -${h * 0.76}L${b + t * 0.74} -${h * 0.76}M${a + t * 0.14} -${h * 0.14}L${b + t * 0.14} -${h * 0.14}M${(a + b) / 2 + t * 0.62} -${h * 0.62}L${(a + b) / 2 + t * 0.3} -${h * 0.3}`));
  }
}
export function glove(sh, x, y, s = 1, { m = "main", d = "det", flip = 1 } = {}) {
  const p = P({ x, y, s, flip });
  sh.solid(m, p("M-18 0L-18 -14L-20 -40C-30 -46 -38 -60 -34 -64C-28 -68 -24 -58 -18 -54L-18 -78C-18 -86 -8 -86 -8 -78L-7 -60L-5 -86C-4 -94 6 -94 6 -86L6 -60L10 -82C11 -90 20 -88 19 -80L17 -56L21 -72C23 -78 30 -76 29 -70C28 -50 24 -34 18 -14L18 0Z")[0]);
  sh.add(d, p("M-18 -14L18 -14M-18 -9L18 -9M-8 -58L-8 -48M6 -58L6 -48M17 -54L15 -46M-14 -4L14 -4"));
}
export function skateboard(sh, x, y, s = 1, { m = "main", d = "det" } = {}) {
  const q = { x, y, s }, p = P(q);
  for (const a of [-38, 38]) { sh.solid(m, place([circ(a, -9, 9)], q)[0]); sh.add(d, place([circ(a, -9, 3.5)], q)); sh.add(m, p(`M${a - 8} -20L${a + 8} -20`), { w: 1.8 }); }
  sh.solid(m, p("M-72 -32C-64 -24 -54 -22 -44 -22L44 -22C54 -22 64 -24 72 -32L75 -27C66 -17 56 -15 44 -15L-44 -15C-56 -15 -66 -17 -75 -27Z")[0]);
  sh.add(d, p("M-44 -18.5L44 -18.5"));
}
export function scarf(sh, x, y, s = 1, { m = "main", d = "det" } = {}) {
  const p = P({ x, y, s });
  sh.solid(m, p("M-52 0C-60 -10 -58 -22 -46 -24L46 -24C58 -22 60 -10 52 0Z")[0]);
  sh.solid(m, p("M-46 -24C-56 -34 -52 -44 -42 -46L42 -46C52 -44 56 -34 46 -24Z")[0]);
  sh.add(d, p("M-30 -46L-34 -24M-18 -46L-20 -24M18 -46L20 -24M30 -46L34 -24M-34 -24L-30 0M-20 -24L-18 0M20 -24L18 0M34 -24L30 0M-44 -12L44 -12M-40 -35L40 -35"));
  for (let i = 0; i < 6; i++) sh.add(d, p(`M${44 + i * 1.5} ${-22 + i * 4}L${62 + i} ${-24 + i * 5}`));
}
export function keys(sh, x, y, s = 1, { m = "main", d = "det" } = {}) { // hanging from (x, y)
  const q = { x, y, s }, p = P(q);
  sh.add(m, place([circ(0, 16, 16)], q), { w: 2 });
  for (const [a, r] of [[-5, 0.2], [2, -0.06], [8, -0.34]]) {
    const k = path_("M-9 0C-9 -12 9 -12 9 0C9 8 4 10 3.5 12L3.5 46L-3.5 46L-3.5 12C-4 10 -9 8 -9 0Z", { x: x + a * s, y: y + 34 * s, s, rot: r });
    sh.solid(m, k[0], { w: 1.8 });
    sh.add(d, path_("M3.5 34L9 34L9 38L3.5 38M3.5 41L7 41L7 45L3.5 45", { x: x + a * s, y: y + 34 * s, s, rot: r }));
  }
}
/** The trombone in its case: the case is shut, and one of its two latches hangs open. */
export function trombone(sh, x, y, s = 1, { m = "main", d = "det" } = {}) {
  const q = { x, y, s }, p = P(q);
  const body = p("M-168 0C-174 0 -176 -4 -176 -10L-176 -44C-176 -52 -172 -56 -164 -57L70 -64C96 -66 112 -84 138 -88C162 -90 176 -78 176 -58L176 -10C176 -4 174 0 168 0Z")[0];
  sh.solid(m, p("M-40 -60C-40 -86 30 -88 30 -62L20 -62C20 -76 -30 -76 -30 -60Z")[0]);
  sh.solid(m, body);
  sh.add(m, p("M-176 -28L176 -28"), { w: 1.8 });
  sh.add(d, p("M-170 -24L170 -24M-168 -6L168 -6M-166 -50L72 -57C98 -59 114 -77 138 -81C158 -83 168 -74 168 -60"));
  sh.add(d, hatch(p("M120 -76C150 -86 172 -80 174 -58L174 -32L120 -32Z")[0], 8 * s, -48));
  // the good latch, and the broken one
  sh.solid(m, p("M-112 -38L-92 -38L-92 -16L-112 -16Z")[0], { w: 1.8 });
  sh.add(d, p("M-112 -28L-92 -28M-106 -33L-98 -33M-102 -24L-102 -19"));
  sh.solid(m, p("M62 -24L82 -24L82 -16L62 -16Z")[0], { w: 1.8 });
  sh.solid(m, p("M70 -18L90 -12L84 8L64 2Z")[0], { w: 1.8 });
  sh.add(d, p("M72 -11L85 -7M64 -44L80 -44L80 -34L64 -34Z"));
  for (const a of [-150, 150]) sh.add(m, p(`M${a - 8} 0L${a - 6} 5L${a + 6} 5L${a + 8} 0`), { w: 1.8 });
}
export { flat };
