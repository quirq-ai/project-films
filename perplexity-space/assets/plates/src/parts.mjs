// The things this film draws more than once. The small computer inside its wall is one drawing
// from frame 04 to frame 21: every plate takes it from box(), at whatever size it needs. Beside
// it: the gateway's booth, the website on its globe, the ground they all stand on.
//
// Places are in box-geo.mjs, so that the scenes can point at them.

import { line, circle, rect, path_, mono, P, rand } from "./lib.mjs";
import { B, at } from "./box-geo.mjs";

// ------------------------------------------------------------------ helpers
/** Hatching wherever inside(x, y) holds, sampled along each stroke and cut into `bands` paths. */
export function hatchIn(inside, [x0, y0, x1, y1], { spacing = 9, angle = -45, step = 1.2, bands = 5 } = {}) {
  const a = (angle * Math.PI) / 180, dx = Math.cos(a), dy = Math.sin(a), nx = -dy, ny = dx;
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, R = Math.hypot(x1 - x0, y1 - y0) / 2;
  const strokes = [];
  for (let o = -R; o <= R; o += spacing) {
    let open = null, last = null;
    const end = () => { if (open && Math.hypot(last[0] - open[0], last[1] - open[1]) > 3) strokes.push(`M${P(...open)}L${P(...last)}`); open = null; };
    for (let t = -R; t <= R; t += step) {
      const x = cx + nx * o + dx * t, y = cy + ny * o + dy * t;
      if (inside(x, y)) { open ??= [x, y]; last = [x, y]; } else end();
    }
    end();
  }
  const per = Math.max(9, Math.ceil(strokes.length / bands)), out = [];
  for (let i = 0; i < strokes.length; i += per) out.push(path_(strokes.slice(i, i + per).join("")));
  return out;
}

/** Inside a rounded rectangle (grow it with `g`). */
export const inRR = (x, y, [rx, ry, w, h], r, g = 0) => {
  const X0 = rx - g, Y0 = ry - g, X1 = rx + w + g, Y1 = ry + h + g, q = Math.max(0, r + g);
  if (x < X0 || x > X1 || y < Y0 || y > Y1) return false;
  const cx = x < X0 + q ? X0 + q : x > X1 - q ? X1 - q : x, cy = y < Y0 + q ? Y0 + q : y > Y1 - q ? Y1 - q : y;
  return (x - cx) ** 2 + (y - cy) ** 2 <= q * q || (cx === x || cy === y);
};

/** A polyline with the points that hide(x, y) says are behind something left out. */
export function masked(pts, hide) {
  let d = "", open = false;
  for (const [x, y] of pts) {
    if (hide(x, y)) { open = false; continue; }
    d += `${open ? "L" : "M"}${P(x, y)}`;
    open = true;
  }
  return path_(d);
}
export const arcPts = (cx, cy, rx, ry, a0 = 0, a1 = Math.PI * 2, n = 72) => Array.from({ length: n + 1 }, (_, i) => {
  const a = a0 + ((a1 - a0) * i) / n;
  return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)];
});

// ------------------------------------------------------------------ the ground
/** The line everything stands on, with short strokes under it. */
export function ground(x0, x1, y, seed = 1) {
  let d = "";
  for (let x = x0 + 8, i = 0; x < x1 - 14; i++) {
    const l = 10 + 12 * rand(i, seed);
    d += `M${P(x, y + 7)}L${P(x - l * 0.6, y + 7 + l * 0.6)}`;
    x += 15 + 20 * rand(i, seed + 3);
  }
  return { main: [line(x0, y, x1, y)], det: [path_(d)] };
}

// ------------------------------------------------------------------ the small computer in its wall
/**
 * b = { x, y, s }: the top left corner of the wall and the scale of the drawing (520 x 400 plus feet).
 * Returns { wall, main, det, lbl }: the wall is apart, because some frames draw it on its own word.
 */
export function box(b, { labels = true, screen = true } = {}) {
  const { s } = b, X = (u) => b.x + u * s, Y = (v) => b.y + v * s;
  const R = (x, y, w, h, r) => rect(X(x), Y(y), w * s, h * s, r === undefined ? undefined : r * s);
  const L = (x1, y1, x2, y2) => line(X(x1), Y(y1), X(x2), Y(y2));
  const C = (x, y, r) => circle(X(x), Y(y), r * s);
  const D = (d) => path_(d.replace(/(-?[\d.]+),(-?[\d.]+)/g, (_, x, y) => P(X(+x), Y(+y))));
  const { W, H, T, RO, RI, SLOT: [s0, s1] } = B;
  const wall = { main: [], det: [] }, parts = { mon: [[], [], []], sys: [[], [], []], mem: [[], [], []], dsk: [[], [], []] };
  let [main, det, lbl] = parts.mon;
  const arc = (r) => `A${P(r * s, r * s)} 0 0 1 `;

  // the wall in section: two halves that leave one slot on each side
  const half = (o, r, top) => (top
    ? path_(`M${P(X(o), Y(s0))}L${P(X(o), Y(o + r))}${arc(r)}${P(X(o + r), Y(o))}L${P(X(W - o - r), Y(o))}${arc(r)}${P(X(W - o), Y(o + r))}L${P(X(W - o), Y(s0))}`)
    : path_(`M${P(X(W - o), Y(s1))}L${P(X(W - o), Y(H - o - r))}${arc(r)}${P(X(W - o - r), Y(H - o))}L${P(X(o + r), Y(H - o))}${arc(r)}${P(X(o), Y(H - o - r))}L${P(X(o), Y(s1))}`));
  wall.main.push(half(0, RO, true), half(0, RO, false), half(T, RI, true), half(T, RI, false));
  for (const x of [0, W - T]) wall.main.push(L(x, s0, x + T, s0), L(x, s1, x + T, s1));
  for (const x of [-9, W]) wall.main.push(R(x, s0 - 11, 9, s1 - s0 + 22, 2));
  const bolts = [[15, 15], [W / 2, 15], [W - 15, 15], [15, H - 15], [W / 2, H - 15], [W - 15, H - 15], [15, H * 0.66], [W - 15, H * 0.66]];
  for (const [x, y] of bolts) wall.det.push(C(x, y, 4.6));
  wall.det.push(...hatchIn((x, y) => {
    const u = (x - b.x) / s, v = (y - b.y) / s;
    if (!inRR(u, v, [0, 0, W, H], RO, -2.5) || inRR(u, v, [T, T, W - 2 * T, H - 2 * T], RI, 2.5)) return false;
    if (v > s0 - 3 && v < s1 + 3) return false;
    return !bolts.some(([bx, by]) => (u - bx) ** 2 + (v - by) ** 2 < 81);
  }, [X(0), Y(0), X(W), Y(H)], { spacing: Math.max(6.5, 7.5 * s), bands: 8 }));
  wall.main.push(R(56, H, 74, 14, 2), R(W - 130, H, 74, 14, 2));

  // the screen
  const [mx, my, mw, mh] = B.MON, [sx, sy, sw, sh] = B.SCR;
  main.push(R(mx, my, mw, mh, 10), R(sx, sy, sw, sh, 6));
  main.push(D(`M${mx + 92},${my + mh}L${mx + 86},${my + mh + 20}L${mx + 154},${my + mh + 20}L${mx + 148},${my + mh}`));
  main.push(R(mx + 56, my + mh + 20, 128, 12, 4));
  det.push(C(mx + mw - 16, my + mh - 11, 3.2), D(`M${mx + 16},${my + mh - 11}L${mx + 62},${my + mh - 11}`));
  if (screen) det.push(D(`M${sx + sw - 34},${sy + 8}L${sx + sw - 8},${sy + 34}M${sx + sw - 22},${sy + 8}L${sx + sw - 8},${sy + 22}`));

  // the system: the case everything is plugged into
  [main, det, lbl] = parts.sys;
  const [cx, cy, cw, ch] = B.SYS;
  main.push(R(cx, cy, cw, ch, 6));
  det.push(R(cx + 14, cy + 14, 152, ch - 28, 3), C(cx + cw - 26, cy + ch / 2, 11), C(cx + cw - 26, cy + ch / 2, 5.5));
  for (let i = 0; i < 16; i++) det.push(L(cx + 190 + i * 11, cy + 16, cx + 190 + i * 11, cy + ch - 16));

  // the memory: a bar of chips
  [main, det, lbl] = parts.mem;
  const [ax, ay, aw, ah] = B.MEM;
  main.push(R(ax, ay, aw, ah, 5));
  det.push(R(ax + 10, ay + 30, aw - 20, 34, 2));
  for (let i = 0; i < 8; i++) det.push(R(ax + 16 + i * 15.6, ay + 35, 11.5, 19));
  let teeth = "";
  for (let i = 0; i < 25; i++) teeth += `M${ax + 15 + i * 5.2},${ay + 64}L${ax + 15 + i * 5.2},${ay + 71}`;
  det.push(D(teeth));

  // the disk: a platter and its arm
  [main, det, lbl] = parts.dsk;
  const [dx, dy, dw, dh] = B.DSK;
  main.push(R(dx, dy, dw, dh, 5));
  det.push(C(dx + 40, dy + 56, 29), C(dx + 40, dy + 56, 21), C(dx + 40, dy + 56, 8), C(dx + 40, dy + 56, 2.5));
  det.push(D(`M${dx + 84},${dy + 78}L${dx + 56},${dy + 50}`), C(dx + 84, dy + 78, 5));

  if (labels) {
    const t = (x, y, w) => mono(X(x), Y(y), w, { size: 15 * s, ls: 2.4 * s, weight: 500 });
    parts.mem[2].push(t(ax + 10, ay + 20, "MEMORY"));
    parts.dsk[2].push(t(dx + 10, dy + 19, "DISK"));
    parts.sys[2].push(t(cx + 30, cy + ch / 2 + 5.5, "SYSTEM"));
  }
  const all = (i) => Object.values(parts).flatMap((p) => p[i]);
  return { wall, parts, main: all(0), det: all(1), lbl: all(2) };
}

/** The nameplate on top of the wall: two posts and a plate. */
export function nameplate(b, text = "SANDBOX", w = 168) {
  const { s } = b, x = b.x + (B.W / 2 - w / 2) * s, y = b.y - 44 * s;
  return {
    main: [line(x + 26 * s, b.y - 10 * s, x + 26 * s, b.y), line(x + (w - 26) * s, b.y - 10 * s, x + (w - 26) * s, b.y), rect(x, y, w * s, 34 * s, 4 * s)],
    lbl: [mono(b.x + (B.W / 2) * s + 1.5 * s, y + 23.5 * s, text, { anchor: "middle", size: 18 * s, ls: 4 * s, weight: 600 })],
  };
}

// ------------------------------------------------------------------ the gateway: a booth outside the wall
/** o = { x, g, y, s }: its left side, the ground, the height at which the line arrives, its scale. */
export function booth(o, { name = true, post = true } = {}) {
  const s = o.s ?? 1, X = (u) => o.x + u * s, G = o.g;
  const main = [], det = [], lbl = [];
  const top = o.y - 52 * s, counter = o.y + 50 * s;
  main.push(rect(X(-10), G - 12, 150 * s, 12, 2), rect(X(2), counter + 14, 126 * s, G - 12 - counter - 14));
  main.push(rect(X(-12), counter, 154 * s, 14, 3));
  main.push(line(X(8), top, X(8), counter), line(X(122), top, X(122), counter));
  // the roof
  main.push(path_(`M${P(X(-22), top)}L${P(X(152), top)}L${P(X(130), top - 36 * s)}L${P(X(0), top - 36 * s)}Z`));
  main.push(path_(`M${P(X(30), top - 36 * s)}Q${P(X(65), top - 62 * s)} ${P(X(100), top - 36 * s)}`));
  det.push(line(X(-16), top - 9 * s, X(146), top - 9 * s));
  // the keeper: a cap, a face, shoulders
  const cx = X(65), cy = o.y + 2 * s, q = (n) => n * s;
  main.push(path_(`M${P(cx - q(12.5), cy - q(8))}A${P(q(15), q(15))} 0 1 0 ${P(cx + q(12.5), cy - q(8))}`));
  main.push(path_(`M${P(cx - q(18), cy - q(8))}L${P(cx + q(18), cy - q(8))}L${P(cx + q(13), cy - q(24))}L${P(cx - q(13), cy - q(24))}Z`));
  main.push(path_(`M${P(cx - q(34), counter)}C${P(cx - q(34), cy + q(26))} ${P(cx - q(14), cy + q(22))} ${P(cx, cy + q(22))}C${P(cx + q(14), cy + q(22))} ${P(cx + q(34), cy + q(26))} ${P(cx + q(34), counter)}`));
  det.push(line(cx - q(15), cy - q(13), cx + q(15), cy - q(13)), path_(`M${P(cx, cy + q(24))}L${P(cx, counter - 3)}`), circle(cx, cy - q(18), 2 * s));
  // the front: two panels, shaded
  const p0 = counter + 28, p1 = G - 26, mid = (p0 + p1) / 2;
  for (const [a, z] of [[p0, mid - 6], [mid + 6, p1]]) {
    det.push(rect(X(14), a, 102 * s, z - a, 2));
    det.push(...hatchIn((x, y) => x > X(14) + 4 && x < X(116) - 4 && y > a + 4 && y < z - 4, [X(14), a, X(116), z], { spacing: 8, bands: 2 }));
  }
  // a signal post on the roof; its arm is apart, because it moves
  if (post) main.push(path_(`M${P(X(61), top - 50 * s)}L${P(X(61), top - 112 * s)}L${P(X(69), top - 112 * s)}L${P(X(69), top - 50 * s)}`), circle(X(65), top - 118 * s, 5.5 * s));
  if (name) lbl.push(mono(X(66), top - 16 * s, "GATEWAY", { anchor: "middle", size: 17 * s, ls: 2.6 * s, weight: 600 }));
  return { main, det, lbl };
}

/** The signal's arm: level means stop. Turn it around armAt(o). */
export const armAt = (o) => [o.x + 65 * (o.s ?? 1), o.y - (52 + 100) * (o.s ?? 1)];
export function arm(o) {
  const s = o.s ?? 1, [x, y] = armAt(o);
  return [rect(x - 14 * s, y - 7 * s, 78 * s, 14 * s, 3), path_(`M${P(x + 40 * s, y - 7 * s)}L${P(x + 32 * s, y + 7 * s)}M${P(x + 50 * s, y - 7 * s)}L${P(x + 42 * s, y + 7 * s)}`), circle(x, y, 3.4 * s)];
}

/** A notice board on two legs. */
export function sign([x, y, w, h], g, title) {
  return {
    main: [rect(x, y, w, h, 5), line(x + 24, y + h, x + 24, g), line(x + w - 24, y + h, x + w - 24, g)],
    det: [line(x + 14, y + 38, x + w - 14, y + 38), line(x + 24, (y + h + g) / 2, x + w - 24, (y + h + g) / 2)],
    lbl: [mono(x + w / 2 + 1.3, y + 25.5, title, { anchor: "middle", size: 16, ls: 2.6, weight: 600 })],
  };
}

// ------------------------------------------------------------------ what is yours: files, mail, passwords
/** Three things that stand for what a program on your computer can reach; (x, y) is the middle of the foot. */
export function files(x, y, s = 1) {
  const X = (u) => x + u * s, Y = (v) => y + v * s, main = [], det = [];
  // a drawer of hanging folders
  for (let i = 2; i >= 0; i--) {
    const dx = i * 16, dy = -i * 13, w = 118, h = 62, x0 = -75 + dx, y0 = -h - 14 + dy;
    if (i === 0) main.push(path_(`M${P(X(x0), Y(-14))}L${P(X(x0), Y(y0 - 12))}L${P(X(x0 + 40), Y(y0 - 12))}L${P(X(x0 + 50), Y(y0))}L${P(X(x0 + w), Y(y0))}L${P(X(x0 + w), Y(-14))}Z`));
    else main.push(path_(`M${P(X(x0), Y(y0 + 1))}L${P(X(x0), Y(y0 - 12))}L${P(X(x0 + 40), Y(y0 - 12))}L${P(X(x0 + 50), Y(y0))}L${P(X(x0 + w), Y(y0))}L${P(X(x0 + w), Y(-14 + dy))}L${P(X(x0 + w - 16), Y(-14 + dy))}`));
  }
  det.push(line(X(-60), Y(-52), X(6), Y(-52)), line(X(-60), Y(-40), X(-18), Y(-40)));
  main.push(line(X(-92), Y(-14), X(92), Y(-14)), path_(`M${P(X(-92), Y(-14))}L${P(X(-84), Y(0))}L${P(X(84), Y(0))}L${P(X(92), Y(-14))}`));
  return { main, det };
}
export function mail(x, y, s = 1) {
  const X = (u) => x + u * s, Y = (v) => y + v * s, main = [], det = [];
  main.push(path_(`M${P(X(-46), Y(-84))}L${P(X(-46), Y(-106))}L${P(X(86), Y(-106))}L${P(X(86), Y(-26))}L${P(X(68), Y(-26))}`));
  main.push(rect(X(-68), Y(-84), 134 * s, 82 * s, 3 * s));
  main.push(path_(`M${P(X(-68), Y(-82))}L${P(X(-1), Y(-34))}L${P(X(66), Y(-82))}`));
  det.push(line(X(-66), Y(-4), X(-18), Y(-42)), line(X(64), Y(-4), X(16), Y(-42)), path_(`M${P(X(-44), Y(-104))}L${P(X(-22), Y(-86))}M${P(X(84), Y(-104))}L${P(X(62), Y(-86))}`));
  return { main, det };
}
export function keys(x, y, s = 1) {
  const X = (u) => x + u * s, Y = (v) => y + v * s, main = [], det = [];
  main.push(rect(X(-84), Y(-112), 168 * s, 24 * s, 4 * s));
  for (let i = 0; i < 4; i++) {
    const c = -60 + i * 40, r = 11, l = [44, 34, 48, 38][i];
    det.push(line(X(c), Y(-92), X(c), Y(-80)));
    main.push(circle(X(c), Y(-69), r * s), path_(`M${P(X(c), Y(-58))}L${P(X(c), Y(-58 + l))}M${P(X(c), Y(-58 + l - 4))}L${P(X(c + 9), Y(-58 + l - 4))}M${P(X(c), Y(-58 + l - 14))}L${P(X(c + 7), Y(-58 + l - 14))}`));
    det.push(circle(X(c), Y(-69), 4 * s), circle(X(c), Y(-100), 2.4 * s));
  }
  return { main, det };
}

/** A sheet with the program's six lines; (x, y) is its top left corner. */
export const LINES = [[0, 7], [0, 12], [0, 2], [2, 20], [2, 19], [0, 4]]; // [indent, length] of the real lines
export function sheet(x, y, w, h) {
  const f = w * 0.2, main = [path_(`M${P(x, y)}L${P(x + w - f, y)}L${P(x + w, y + f)}L${P(x + w, y + h)}L${P(x, y + h)}Z`), path_(`M${P(x + w - f, y)}L${P(x + w - f, y + f)}L${P(x + w, y + f)}`)];
  const u = (w * 0.76) / 22, g = (h - f - h * 0.16) / 6, det = [];
  LINES.forEach(([ind, len], i) => det.push(line(x + w * 0.12 + ind * u, y + f + h * 0.05 + (i + 0.5) * g, x + w * 0.12 + (ind + len) * u, y + f + h * 0.05 + (i + 0.5) * g)));
  return { main, det };
}

// ------------------------------------------------------------------ the web: a globe, and one page in front of it
/** o = { x, y, r, g, win: [x, y, w, h] }: the globe's middle and size, the ground, and the page. */
export function web(o) {
  const main = [], det = [], lbl = [];
  const [wx, wy, ww, wh] = o.win;
  const hide = (x, y) => x > wx - 5 && x < wx + ww + 5 && y > wy - 5 && y < wy + wh + 5;
  main.push(masked(arcPts(o.x, o.y, o.r, o.r, -Math.PI / 2, Math.PI * 1.5, 160), hide));
  for (const k of [0.36, 0.72]) det.push(masked(arcPts(o.x, o.y, o.r * k, o.r, -Math.PI / 2, Math.PI * 1.5, 140), hide));
  det.push(masked(Array.from({ length: 80 }, (_, i) => [o.x, o.y - o.r + (2 * o.r * i) / 79]), hide));
  for (const k of [-0.78, -0.42, 0, 0.42, 0.78]) {
    const half = o.r * Math.sqrt(1 - k * k), y = o.y + o.r * k;
    det.push(masked(Array.from({ length: 80 }, (_, i) => [o.x - half + (2 * half * i) / 79, y]), hide));
  }
  // its stand
  main.push(path_(`M${P(o.x - 9, o.y + o.r + 2)}L${P(o.x - 9, o.g - 22)}M${P(o.x + 9, o.y + o.r + 2)}L${P(o.x + 9, o.g - 22)}`));
  main.push(path_(`M${P(o.x - 66, o.g)}L${P(o.x - 50, o.g - 22)}L${P(o.x + 50, o.g - 22)}L${P(o.x + 66, o.g)}`));
  det.push(line(o.x - 56, o.g - 10, o.x + 56, o.g - 10));
  // the page
  main.push(rect(wx, wy, ww, wh, 8), line(wx, wy + 30, wx + ww, wy + 30));
  for (let i = 0; i < 3; i++) det.push(circle(wx + 15 + i * 13, wy + 15, 3.8));
  return { main, det, lbl };
}

// ------------------------------------------------------------------ an empty place
/** The dashed outline of something that is not there. */
export function dashed([x, y, w, h], d = 15, g = 10) {
  let out = "";
  const run = (x0, y0, x1, y1) => {
    const L = Math.hypot(x1 - x0, y1 - y0), n = Math.round(L / (d + g)), st = L / n;
    for (let i = 0; i < n; i++) {
      const a = (i * st + g / 2) / L, e = (i * st + g / 2 + d) / L;
      out += `M${P(x0 + (x1 - x0) * a, y0 + (y1 - y0) * a)}L${P(x0 + (x1 - x0) * e, y0 + (y1 - y0) * e)}`;
    }
  };
  run(x, y, x + w, y); run(x + w, y, x + w, y + h); run(x + w, y + h, x, y + h); run(x, y + h, x, y);
  return path_(out);
}
/** Thin strokes inside a keyed group, which has one width of its own. */
export const thin = (a) => a.map((x) => x.replace(/\/>$/, ' stroke-width="1.3"/>'));

// ------------------------------------------------------------------ putting layers together
/** Join parts into the five layers of a plate. The wall goes first. */
export function layers(...parts) {
  const L = { con: [], main: [], det: [], acc: [], lbl: [] };
  for (const p of parts) {
    if (p.wall) { L.main.push(...p.wall.main); L.det.push(...p.wall.det); }
    for (const k in L) if (p[k]) L[k].push(...p[k]);
  }
  return L;
}
export { at };
