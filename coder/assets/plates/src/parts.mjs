// The things this film draws more than once, each as one function, so the same thing is the same
// drawing in every plate: the program's house with its bell tower, a worker at a bench, the
// workspace (a closed container) and its disk, a table with rows, a person, a laptop.
// Every function works in its own units and is placed by a space(x, y, scale).

import { P, r1, path_, rect, circle, ellipse, line, mono, hatch } from "./lib.mjs";

/** Paper colour behind a shape that hides what is under it (the scene's CSS may override). */
export const PAPER = "var(--bg, #f7f5f0)";
export const SHEET = "var(--surface, #fffefb)";
/** Give a drawn shape a fill. */
export const filled = (svg, fill = PAPER) => svg.replace(/\/>$/, ` fill="${fill}"/>`);

/** A local drawing space: origin x, y; scale s; flip = -1 mirrors it. */
export function space(x, y, s = 1, flip = 1) {
  const X = (a) => x + a * s * flip, Y = (b) => y + b * s;
  /** Transform a path given in local units (M L H V Q C A Z, absolute). */
  const d = (str) => {
    const tok = str.match(/[MLHVQCAZ]|-?\d*\.?\d+/g);
    let out = "", i = 0, cmd = "M";
    const n = () => Number(tok[i++]);
    const pt = () => { const a = n(), b = n(); return P(X(a), Y(b)); };
    while (i < tok.length) {
      if (/[A-Z]/.test(tok[i])) cmd = tok[i++];
      if (cmd === "Z") { out += "Z"; continue; }
      if (cmd === "M" || cmd === "L") { out += cmd + pt(); if (cmd === "M") cmd = "L"; }
      else if (cmd === "H") out += "H" + r1(X(n()));
      else if (cmd === "V") out += "V" + r1(Y(n()));
      else if (cmd === "Q") out += "Q" + pt() + " " + pt();
      else if (cmd === "C") out += "C" + pt() + " " + pt() + " " + pt();
      else if (cmd === "A") {
        const rx = n() * s, ry = n() * s, rot = n(), big = n(), sweep = n();
        out += `A${r1(rx)},${r1(ry)} ${rot} ${big} ${flip < 0 ? 1 - sweep : sweep} ` + pt();
      }
    }
    return out;
  };
  return {
    X, Y, s,
    path: (str) => path_(d(str)),
    line: (a, b, c, e) => line(X(a), Y(b), X(c), Y(e)),
    rect: (a, b, w, h, r) => rect(flip < 0 ? X(a + w) : X(a), Y(b), w * s, h * s, r ? r * s : undefined),
    circle: (a, b, r) => circle(X(a), Y(b), r * s),
    ellipse: (a, b, rx, ry) => ellipse(X(a), Y(b), rx * s, ry * s),
    hatch: (a, b, w, h, gap = 7, ang = -45) => hatch(X(a), Y(b), w * s, h * s, gap * s, ang),
    mono: (a, b, t, o = {}) => mono(X(a), Y(b), t, { ...o, size: (o.size ?? 18) * s, ls: (o.ls ?? 2) * s }),
  };
}

// ------------------------------------------------------------------ a worker at a bench
// Origin: the middle of the bench top. The head is its own piece, so it can nod and wake.
export function worker(x, y, s = 1) {
  const a = space(x, y, s);
  return {
    body: [
      filled(a.path("M-36 0C-36 -24 -25 -34 -9 -38L9 -38C25 -34 36 -24 36 0Z")),
    ],
    bodyDet: [
      a.path("M-13 -36L-11 -1M13 -36L11 -1M-12 -19H12"),
      a.path("M-36 -1Q-30 -11 -17 -10M36 -1Q30 -11 17 -10"),
    ],
    head: [
      filled(a.circle(0, -55, 15)),
      filled(a.path("M-16 -57C-17 -73 -8 -77 0 -77C9 -77 17 -72 16 -57Z")),
      a.path("M-18 -57H21"),
    ],
    bench: [a.rect(-62, 0, 124, 9, 2), a.path("M-52 9V52M52 9V52"), a.path("M-52 38H52")],
    benchDet: [a.rect(-22, 14, 44, 15, 2), a.path("M-5 21H5"), a.path("M-46 9V38M46 9V38")],
    lamp: [a.path("M0 -128V-107"), a.path("M-20 -94Q-18 -107 0 -107Q18 -107 20 -94Z")],
    bulb: [filled(a.path("M-8 -94A8 8 0 0 0 8 -94Z"), "currentColor")],
    cone: [`<path d="M${P(a.X(-20), a.Y(-93))}L${P(a.X(20), a.Y(-93))}L${P(a.X(58), a.Y(-1))}L${P(a.X(-58), a.Y(-1))}Z" stroke="none" fill="currentColor" class="cone"/>`],
  };
}
/** The same worker as a small mark: head, cap and shoulders. Origin: bottom middle. */
export function badge(x, y, s = 1) {
  const a = space(x, y, s);
  return [
    filled(a.path("M-13 0C-13 -9 -8 -12 0 -12C8 -12 13 -9 13 0Z"), "currentColor"),
    filled(a.circle(0, -19, 5.6), "currentColor"),
    filled(a.path("M-7 -20C-7 -27 -3 -28 0 -28C4 -28 7 -26 7 -20Z"), "currentColor"),
    a.path("M-7.4 -20H9.4"),
  ];
}

// ------------------------------------------------------------------ the program's house
// 900 wide, its floor at y 0, the top of the tower at y -318. Left wing: the desk where a click
// arrives. Tower: bell and clock. Right wing: three bays under a sawtooth roof, one per worker.
export const BAY = [440, 620, 800]; // the workers' bench middles
export const TOWER = { x: 300, bell: -232, dial: -164, r: 34 };
export function house(x, y, s = 1) {
  const a = space(x, y, s);
  const wall = 13;
  const roof = (x0, y0, x1, y1) => `M${x0} ${y0}L${x1} ${y1}`;
  const main = [
    // left wing: wall with a letter slot, lean-to roof
    a.path(`M0 -152V-104H${wall}V-147`), a.path(`M0 -86V0H${wall}V-86Z`),
    a.path("M-20 -147L250 -194M-20 -138L250 -185M-20 -147V-138"),
    // tower
    a.path("M250 -262V0M350 -262V0M250 -262H350"),
    a.path("M240 -262H360"), a.path("M236 -270L300 -316L364 -270Z"), a.path("M300 -316V-328"), filled(a.circle(300, -331, 3.4), "currentColor"),
    // right wing: three teeth
    a.path("M350 -147V-196L530 -147V-196L710 -147V-196L890 -147"),
    a.path(`M900 -138V0H${900 - wall}V-138`),
    a.path("M350 -138H530H710H914V-147H890"),
    // floor
    a.path("M-6 0H906M-6 10H906M-6 0V10M906 0V10"),
  ];
  const det = [
    a.hatch(1.5, -84, wall - 3, 82, 6), a.hatch(1.5, -145, wall - 3, 40, 6), a.hatch(900 - wall + 1.5, -136, wall - 3, 134, 6),
    // roof boards
    a.path(Array.from({ length: 12 }, (_, i) => { const u = i / 12, xx = -10 + 258 * u, yy = -140 - 47 * u; return `M${xx} ${yy - 7}L${xx} ${yy + 1}`; }).join("")),
    ...[0, 1, 2].map((i) => a.path(Array.from({ length: 9 }, (_, j) => { const xx = 350 + i * 180 + 14 + j * 18, yy = -196 + (49 * (14 + j * 18)) / 180; return `M${xx} ${yy + 3}V-141`; }).join(""))),
    // belfry arch, louvre under it, tower courses
    a.path("M268 -206V-238Q268 -256 300 -256Q332 -256 332 -238V-206"), a.path("M262 -206H338"),
    a.path("M258 -120V-6M342 -120V-6"),
    a.path("M244 -278L300 -318M356 -278L300 -318M262 -288H338M282 -302H318"),
    a.hatch(-6, 1.5, 912, 7, 11),
  ];
  return { main, det, roof };
}
/** The bell, its own piece so it can swing. Pivot: its top, (TOWER.x, TOWER.bell - 18). */
export function bell(x, y, s = 1) {
  const a = space(x + TOWER.x * s, y + TOWER.bell * s, s);
  return [
    a.path("M-34 -19H34"),
    filled(a.path("M-18 16C-12 10 -13 -2 -11 -8C-9 -15 -4 -17 0 -17C4 -17 9 -15 11 -8C13 -2 12 10 18 16Z"), SHEET),
    filled(a.circle(0, 19.5, 3.6), "currentColor"), a.path("M0 -17V-21"),
  ];
}
/** The clock's face (no hands). */
export function dial(x, y, r, s = 1) {
  const a = space(x, y, s);
  const tick = (n, l, w0 = r - 4) => Array.from({ length: n }, (_, i) => { const t = (i / n) * Math.PI * 2; return `M${r1(Math.sin(t) * w0)} ${r1(-Math.cos(t) * w0)}L${r1(Math.sin(t) * (w0 - l))} ${r1(-Math.cos(t) * (w0 - l))}`; }).join("");
  return { ring: [filled(a.circle(0, 0, r), SHEET), a.circle(0, 0, r - 2.5)], ticks: [a.path(tick(12, r * 0.15))], minutes: [a.path(tick(60, r * 0.06))] };
}
/** The small copy of the program: the same tower and roof, no desk and no workers' hall. */
export function mini(x, y, s = 1) {
  const a = space(x, y, s);
  return [
    filled(a.path("M-34 0V-22L-11 -29V-46H11V-34L34 -29V0Z"), SHEET),
    filled(a.path("M-15 -46L0 -58L15 -46Z"), SHEET),
    a.path("M-11 -29V0M11 -34V0"),
    a.circle(0, -33, 5.2),
    a.path("M0 -33V-36.4M0 -33H2.6"),
    a.path("M0 -58V-62"),
  ];
}

// ------------------------------------------------------------------ the workspace
// A closed container on the ground (front left bottom corner at the origin), 270 x 144, and under
// the ground the disk for its files. No door on any side: that is the point of frame 10.
export const BOX = { w: 270, h: 144, dx: 46, dy: -26, win: [78, -116, 114, 68] };
export function container(x, y, s = 1) {
  const a = space(x, y, s);
  const { w, h, dx, dy, win } = BOX;
  const [wx, wy, ww, wh] = win;
  const ribs = [];
  for (let i = 1; i < 18; i++) {
    const xx = (w / 18) * i;
    if (xx > wx - 10 && xx < wx + ww + 10) ribs.push(`M${r1(xx)} ${-h + 9}V${wy - 9}M${r1(xx)} ${wy + wh + 9}V-9`);
    else ribs.push(`M${r1(xx)} ${-h + 9}V-9`);
  }
  const side = [];
  for (let i = 1; i < 6; i++) { const u = i / 6, xx = w + dx * u, yy = dy * u; side.push(`M${r1(xx)} ${r1(yy - h + 9)}V${r1(yy - 9)}`); }
  const top = [];
  for (let i = 1; i < 9; i++) { const xx = (w / 9) * i; top.push(`M${r1(xx)} ${-h}L${r1(xx + dx)} ${-h + dy}`); }
  return {
    main: [
      filled(a.path(`M0 0V${-h}L${dx} ${-h + dy}H${w + dx}V${dy}L${w} 0Z`)),
      a.path(`M0 ${-h}H${w}V0`), a.path(`M${w} ${-h}L${w + dx} ${-h + dy}`),
    ],
    det: [
      a.path(ribs.join("")), a.path(side.join("")), a.path(top.join("")),
      a.path(`M0 -9H${w}L${w + dx} ${dy - 9}M0 ${-h + 9}H${w}L${w + dx} ${-h + dy + 9}`),
      a.rect(0, -9, 10, 9), a.rect(w - 10, -9, 10, 9), a.rect(0, -h, 10, 9), a.rect(w - 10, -h, 10, 9),
    ],
    win: [filled(a.rect(wx, wy, ww, wh, 5), SHEET), a.rect(wx + 5, wy + 5, ww - 10, wh - 10, 3)],
    eye: [a.path(`M${w / 2 + dx / 2 - 12} ${-h + dy / 2}V${-h + dy / 2 - 8}H${w / 2 + dx / 2 + 12}V${-h + dy / 2}`), a.circle(w / 2 + dx / 2, -h + dy / 2 - 14, 5.5)],
  };
}
/** Where the crane's hook takes it. */
export const EYE = { x: BOX.w / 2 + BOX.dx / 2, y: -BOX.h + BOX.dy / 2 - 14 };
/** The disk under the ground; origin as the container's. */
export function disk(x, y, s = 1) {
  const a = space(x, y, s);
  const cx = 135, t = 96, rx = 80, ry = 17, h = 108;
  return {
    main: [
      filled(a.path(`M${cx - rx} ${t}V${t + h}A${rx} ${ry} 0 0 0 ${cx + rx} ${t + h}V${t}`)),
      filled(a.ellipse(cx, t, rx, ry)),
    ],
    det: [
      a.path(`M${cx - rx} ${t + h / 3}A${rx} ${ry} 0 0 0 ${cx + rx} ${t + h / 3}M${cx - rx} ${t + (2 * h) / 3}A${rx} ${ry} 0 0 0 ${cx + rx} ${t + (2 * h) / 3}`),
      a.ellipse(cx, t, rx * 0.32, ry * 0.32), a.ellipse(cx, t, rx * 0.72, ry * 0.72),
    ],
    cable: [a.path(`M${cx - 6} 2V${t - 15}M${cx + 6} 2V${t - 15}`)],
  };
}
/** The plot before anything stands on it: pegs, a string and the outline of what is to come. */
export function plot(x, y, s = 1) {
  const a = space(x, y, s);
  const { w, h, dx, dy } = BOX;
  const dash = (x0, y0, x1, y1, on = 9, off = 8) => {
    const L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L;
    let o = "";
    for (let t = 0; t < L; t += on + off) o += `M${r1(x0 + ux * t)} ${r1(y0 + uy * t)}L${r1(x0 + ux * Math.min(L, t + on))} ${r1(y0 + uy * Math.min(L, t + on))}`;
    return o;
  };
  return {
    outline: [a.path(dash(0, 0, 0, -h) + dash(0, -h, w, -h) + dash(w, -h, w, 0)), a.path(dash(0, -h, dx, -h + dy) + dash(dx, -h + dy, w + dx, -h + dy) + dash(w, -h, w + dx, -h + dy) + dash(w + dx, -h + dy, w + dx, dy))],
    pegs: [a.path("M-8 6V-22L-12 -28M-8 -22L-4 -28"), a.path(`M${w + 8} 6V-22L${w + 4} -28M${w + 8} -22L${w + 12} -28`), a.path(`M-8 -12Q${w / 2} -3 ${w + 8} -12`)],
  };
}

// ------------------------------------------------------------------ a table of the database
export const HEAD = 36, ROW = 36;
export function table(x, y, w, name, rows = 5) {
  const h = HEAD + rows * ROW;
  let rule = "";
  for (let i = 1; i < rows; i++) rule += `M${P(x, y + HEAD + i * ROW)}L${P(x + w, y + HEAD + i * ROW)}`;
  return {
    main: [filled(rect(x, y, w, h, 4), SHEET), line(x, y + HEAD, x + w, y + HEAD)],
    det: [path_(rule)],
    lbl: [mono(x + 14, y + 24, name, { size: 18, ls: 0.4, weight: 600 })],
  };
}
export const rowY = (y, i) => y + HEAD + i * ROW;

// ------------------------------------------------------------------ you
/** A person sitting at a small table with a laptop, seen from the side. Ground at the origin. */
export function sitting(x, y, s = 1) {
  const a = space(x, y, s);
  return {
    main: [
      filled(a.circle(50, -122, 14.5)),
      filled(a.path("M38 -104C28 -94 26 -66 31 -44H62C65 -62 65 -86 57 -103C52 -107 43 -107 38 -104Z")),
      filled(a.path("M33 -46C33 -56 44 -58 56 -55L94 -50C101 -48 102 -42 100 -36L92 -4H81L85 -34L40 -35C35 -36 33 -40 33 -46Z")),
      filled(a.path("M44 -96C50 -98 56 -92 58 -86L70 -66L96 -68V-60L66 -56C62 -56 59 -58 57 -62L43 -84C40 -90 40 -94 44 -96Z")),
      a.path("M81 -4H101C101 0 99 0 99 0H81Z"),
    ],
    det: [
      a.path("M36 -124C35 -137 45 -141 53 -139C62 -138 66 -131 64 -125C58 -127 55 -130 52 -134C47 -130 42 -128 36 -124Z"),
      a.path("M26 -32H66M32 -32L26 0M60 -32L66 0M29 -16H63"),
    ],
    desk: [a.path("M78 -58H170M84 -58V0M164 -58V0"), a.path("M84 -44H164")],
    laptop: [filled(a.path("M102 -62H146L162 -100H120Z"), SHEET), a.path("M96 -60H148")],
  };
}
