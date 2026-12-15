// The parts every plate of this film is made of, so that a thing looks the same each time it
// comes back: the three houses on the quay, the open ledger, container 7, the small program, the
// three signatures, the bill of sale. Each part is drawn with a pen that has its own origin,
// scale and turn, and returns its strokes by weight: { main, det, lbl, ... }.

import { display, line, mono, path_, r1 } from "./lib.mjs";

/** A pen at (ox, oy), scaled by s and turned by deg. Paths are written in local units
 *  (absolute M L H V C Q Z). */
export function pen(ox = 0, oy = 0, s = 1, deg = 0) {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), n = Math.sin(a);
  const at = (x, y) => [ox + s * (x * c - y * n), oy + s * (x * n + y * c)];
  const pt = (x, y) => at(x, y).map(r1).join(" ");
  const d = (str) => {
    const tok = str.match(/[A-Za-z]|-?\d*\.?\d+/g) ?? [];
    let out = "", i = 0, cmd = "", cx = 0, cy = 0, sx = 0, sy = 0;
    const num = () => Number(tok[i++]);
    while (i < tok.length) {
      if (/[A-Za-z]/.test(tok[i])) cmd = tok[i++];
      if (cmd === "Z") { out += "Z"; [cx, cy] = [sx, sy]; cmd = ""; continue; }
      if (cmd === "M" || cmd === "L") { cx = num(); cy = num(); out += cmd + pt(cx, cy); if (cmd === "M") { [sx, sy] = [cx, cy]; cmd = "L"; } }
      else if (cmd === "H") { cx = num(); out += "L" + pt(cx, cy); }
      else if (cmd === "V") { cy = num(); out += "L" + pt(cx, cy); }
      else if (cmd === "C") { const q = [num(), num(), num(), num(), num(), num()]; out += `C${pt(q[0], q[1])} ${pt(q[2], q[3])} ${pt(q[4], q[5])}`; [cx, cy] = [q[4], q[5]]; }
      else if (cmd === "Q") { const q = [num(), num(), num(), num()]; out += `Q${pt(q[0], q[1])} ${pt(q[2], q[3])}`; [cx, cy] = [q[2], q[3]]; }
      else throw new Error(`pen: ${cmd} in ${str.slice(0, 40)}`);
    }
    return out;
  };
  const K = 0.5523;
  const oval = (x, y, rx, ry = rx) => `M${x + rx} ${y}C${x + rx} ${y + ry * K} ${x + rx * K} ${y + ry} ${x} ${y + ry}C${x - rx * K} ${y + ry} ${x - rx} ${y + ry * K} ${x - rx} ${y}C${x - rx} ${y - ry * K} ${x - rx * K} ${y - ry} ${x} ${y - ry}C${x + rx * K} ${y - ry} ${x + rx} ${y - ry * K} ${x + rx} ${y}Z`;
  const box = (x, y, w, h) => `M${x} ${y}H${x + w}V${y + h}H${x}Z`;
  return {
    s, at, d,
    path: (str) => path_(d(str)),
    line: (x1, y1, x2, y2) => line(...at(x1, y1), ...at(x2, y2)),
    circle: (x, y, r) => path_(d(oval(x, y, r))),
    oval: (x, y, rx, ry) => path_(d(oval(x, y, rx, ry))),
    rect: (x, y, w, h) => path_(d(box(x, y, w, h))),
    /** Parallel strokes across a local box: n lines from (x1..x2) at each y, or vertical. */
    rows: (x1, x2, ys) => path_(ys.map((y) => d(`M${x1} ${y}L${x2} ${y}`)).join("")),
    cols: (y1, y2, xs) => path_(xs.map((x) => d(`M${x} ${y1}L${x} ${y2}`)).join("")),
    mono: (x, y, t, o = {}) => mono(...at(x, y), t, o),
    display: (x, y, t, o = {}) => display(...at(x, y), t, o),
  };
}

export const range = (a, b, step) => Array.from({ length: Math.max(0, Math.floor((b - a) / step + 1e-6) + 1) }, (_, i) => r1(a + i * step));

/** A smooth path through points (Catmull-Rom as cubics). */
export function smooth(pts) {
  let d = `M${r1(pts[0][0])} ${r1(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    d += `C${r1(p1[0] + (p2[0] - p0[0]) / 6)} ${r1(p1[1] + (p2[1] - p0[1]) / 6)} ${r1(p2[0] - (p3[0] - p1[0]) / 6)} ${r1(p2[1] - (p3[1] - p1[1]) / 6)} ${r1(p2[0])} ${r1(p2[1])}`;
  }
  return d;
}

// ------------------------------------------------------------------ who is who
export const WHO = {
  grower: { name: "GROWER" },
  roaster: { name: "ROASTER" },
  importer: { name: "IMPORTER" },
  service: { name: "ORDERING SERVICE" },
};

/** The sign each company hangs out: a coffee bean, a cup, an anchor; the service has a wheel. */
export function emblem(p, who, x, y, r) {
  const q = (dx, dy) => `${r1(x + dx * r)} ${r1(y + dy * r)}`;
  if (who === "grower") {
    // a bean, leaning, with its crease
    const a = -0.6, c = Math.cos(a), n = Math.sin(a), t = (u, v) => q(u * c - v * n, u * n + v * c), k = 0.5523, A = 1, B = 0.68;
    return [p.path(`M${t(0, -A)}C${t(B * k * 1.1, -A)} ${t(B, -A * k)} ${t(B, 0)}C${t(B, A * k)} ${t(B * k, A)} ${t(0, A)}C${t(-B * k, A)} ${t(-B, A * k)} ${t(-B, 0)}C${t(-B, -A * k)} ${t(-B * k, -A)} ${t(0, -A)}Z`), p.path(`M${t(0.08, -0.94)}C${t(-0.5, -0.4)} ${t(0.5, 0.35)} ${t(-0.08, 0.94)}`)];
  }
  if (who === "roaster")
    return [p.path(`M${q(-0.78, -0.2)}L${q(0.5, -0.2)}L${q(0.36, 0.72)}Q${q(0.3, 0.92)} ${q(0.08, 0.92)}L${q(-0.36, 0.92)}Q${q(-0.58, 0.92)} ${q(-0.64, 0.72)}Z`), p.path(`M${q(0.46, 0)}C${q(1.02, -0.08)} ${q(1.02, 0.56)} ${q(0.38, 0.56)}`), p.path(`M${q(-0.36, -0.42)}C${q(-0.56, -0.62)} ${q(-0.16, -0.76)} ${q(-0.36, -1)}`), p.path(`M${q(0.08, -0.42)}C${q(-0.12, -0.62)} ${q(0.28, -0.76)} ${q(0.08, -1)}`)];
  if (who === "importer")
    return [p.circle(x, y - 0.74 * r, 0.22 * r), p.path(`M${q(0, -0.52)}L${q(0, 0.94)}`), p.path(`M${q(-0.42, -0.24)}L${q(0.42, -0.24)}`), p.path(`M${q(-0.86, 0.22)}C${q(-0.74, 0.8)} ${q(-0.3, 0.94)} ${q(0, 0.94)}C${q(0.3, 0.94)} ${q(0.74, 0.8)} ${q(0.86, 0.22)}`), p.path(`M${q(-0.98, 0.46)}L${q(-0.86, 0.2)}L${q(-0.62, 0.38)}`), p.path(`M${q(0.98, 0.46)}L${q(0.86, 0.2)}L${q(0.62, 0.38)}`)];
  // the service: a numbering wheel
  const teeth = Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return `M${q(0.8 * Math.cos(a), 0.8 * Math.sin(a))}L${q(Math.cos(a), Math.sin(a))}`; }).join("");
  return [p.circle(x, y, 0.8 * r), p.path(teeth), p.circle(x, y, 0.22 * r)];
}

// ------------------------------------------------------------------ the houses
// Every house has the same front: a window 300 x 172 with its middle at (0, WIN.y) and a name
// board above it. What stands over and beside it tells them apart.
export const WIN = { x: -150, y: -200, w: 300, h: 172 };

function front(p, who, w2, top) {
  const main = [], det = [], lbl = [];
  main.push(p.path(`M${-w2} 0V${top}M${w2} ${top}V0`));
  main.push(p.rect(WIN.x, WIN.y, WIN.w, WIN.h));
  det.push(p.rect(WIN.x - 9, WIN.y - 9, WIN.w + 18, WIN.h + 18));
  det.push(p.path(`M${WIN.x - 20} ${WIN.y + WIN.h + 9}H${WIN.x + WIN.w + 20}V${WIN.y + WIN.h + 17}H${WIN.x - 20}Z`));
  // the name board
  const by = WIN.y - 56;
  main.push(p.rect(-104, by, 208, 36));
  const [tx, ty] = p.at(0, by + 25);
  lbl.push(mono(tx, ty, WHO[who].name, { anchor: "middle", size: 21, ls: 5, weight: 500 }));
  // plinth
  det.push(p.path(`M${-w2} -11H${w2}`));
  return { main, det, lbl, by };
}

export function house(who, ox, oy, s = 1) {
  const p = pen(ox, oy, s);
  const disc = (x, y, r) => { f.solid.push(p.circle(x, y, r * 1.4)); f.det.push(p.circle(x, y, r * 1.4)); f.main.push(...emblem(p, who, x, y, r)); };
  let f;
  if (who === "grower") {
    // a barn with a silo
    const w2 = 190, top = -262;
    f = front(p, who, w2, top);
    f.solid = [p.path(`M${-w2} 0V${top}L0 -418L${w2} ${top}V0Z`)];
    f.main.push(p.path(`M${-w2 - 26} ${top + 14}L0 -418L${w2 + 26} ${top + 14}`));
    f.det.push(p.path(`M${-w2 - 12} ${top + 24}L0 -398L${w2 + 12} ${top + 24}`));
    // planks: over the board and the window they stop, beside them they run to the ground
    const gable = (x) => -398 + (Math.abs(x) / (w2 + 12)) * (top + 24 + 398);
    f.det.push(path_(range(-176, 176, 16).map((x) => {
      const y0 = gable(x) + 5, n = Math.abs(x), y1 = n < 112 ? f.by - 8 : n < 174 ? WIN.y - 17 : -14;
      if (y1 <= y0 + 4) return "";
      if (n >= 40) return p.d(`M${x} ${y0}V${y1}`);
      const h = Math.sqrt(40 * 40 - x * x);
      return (-322 - h > y0 + 3 ? p.d(`M${x} ${y0}V${-322 - h}`) : "") + (y1 > -322 + h + 3 ? p.d(`M${x} ${-322 + h}V${y1}`) : "");
    }).join("")));
    disc(0, -322, 25);
    // the silo
    f.main.push(p.path(`M${-w2 - 62} 0V-318C${-w2 - 62} -346 ${-w2 - 46} -362 ${-w2 - 31} -362C${-w2 - 16} -362 ${-w2} -346 ${-w2} -318V-236`));
    f.det.push(path_(range(-304, -24, 28).map((y) => p.d(`M${-w2 - 62} ${y}C${-w2 - 44} ${y + 7} ${-w2 - 18} ${y + 7} ${-w2} ${y}`)).join("")));
    f.det.push(p.path(`M${-w2 - 31} -362V-378`));
    return f;
  }
  if (who === "roaster") {
    // a sawtooth works with a tall chimney
    const w2 = 190, top = -270, t = [-190, -63.3, 63.3, 190], hh = 104;
    f = front(p, who, w2, top);
    f.solid = [p.path(`M${-w2} 0V${top - hh}L${t[1]} ${top}V${top - hh}L${t[2]} ${top}V${top - hh}L${t[3]} ${top}V0Z`)];
    f.main.push(p.path(`M${-w2} ${top}V${top - hh}L${t[1]} ${top}V${top - hh}L${t[2]} ${top}V${top - hh}L${t[3]} ${top}H${-w2}`));
    for (let i = 0; i < 3; i++) f.det.push(path_([1, 2, 3, 4, 5, 6].map((k) => {
      const x = t[i] + k * 17, y = top - hh + ((x - t[i]) / 126.7) * hh;
      if (i !== 1) return p.d(`M${x} ${y + 5}V${top - 3}`);
      const dx = x - (t[1] + 33.5), r = 33;
      return Math.abs(dx) >= r ? p.d(`M${x} ${y + 5}V${top - 3}`) : "";
    }).join("")));
    disc(t[1] + 33.5, top - 33, 21);
    f.main.push(p.path("M112 -332V-446H156V-300"));
    f.det.push(p.path("M106 -446H162V-458H106ZM112 -424H156M112 -416H156"));
    f.det.push(path_(range(-404, -339, 13).map((y, i) => p.d(`M112 ${y}H156M${i % 2 ? 127 : 141} ${y}V${y + 13}`)).join("")));
    f.det.push(p.path("M134 -466C124 -478 148 -486 137 -499C129 -509 146 -514 143 -524"));
    // brick courses at the sides of the window
    f.det.push(path_(range(-246, -30, 18).flatMap((y, i) => [[-184, -167 + (i % 2) * -5], [167 + (i % 2) * 5, 184]].map(([a, b]) => p.d(`M${a} ${y}H${b}`))).join("")));
    return f;
  }
  // a tall warehouse with a stepped gable and a hoist
  const w2 = 180, top = -290;
  f = front(p, who, w2, top);
  f.solid = [p.path(`M${-w2} 0V-322H-132V-366H-88V-410H-44V-446H44V-410H88V-366H132V-322H${w2}V0Z`)];
  f.main.push(p.path(`M${-w2} ${top}V-322H-132V-366H-88V-410H-44V-446H44V-410H88V-366H132V-322H${w2}V${top}`));
  f.det.push(p.path("M-188 -330H-124M-140 -374H-80M-96 -418H-36M-52 -454H52M80 -374H140M124 -330H188"));
  f.main.push(p.path("M-10 -420H124V-410H-10Z"));
  f.det.push(p.path("M112 -410V-356M112 -356C112 -343 99 -341 99 -352M62 -410L88 -384"));
  f.det.push(path_(range(-270, -36, 18).flatMap((y, i) => [[-175, -168 - (i % 2) * 2], [168 + (i % 2) * 2, 175]].map(([a, b]) => p.d(`M${a} ${y}H${b}`))).join("")));
  f.det.push(path_([[-122, -310], [-92, -310], [74, -310], [104, -310]].map(([x, y]) => p.d(`M${x} ${y}H${x + 18}V${y + 30}H${x}ZM${x + 9} ${y}V${y + 30}`)).join("")));
  disc(0, -340, 25);
  return f;
}

/** A picket fence from x1 to x2, standing on y: what neighbours who don't trust each other put up. */
export function fence(x1, x2, y, h = 74) {
  const n = Math.round((x2 - x1) / 21), st = (x2 - x1) / n, p = pen();
  const pk = Array.from({ length: n - 1 }, (_, i) => { const x = r1(x1 + st * (i + 1)); return p.path(`M${x - 6} ${y}V${y - h + 9}L${x} ${y - h}L${x + 6} ${y - h + 9}V${y}`); });
  return { main: pk, det: [p.path(`M${x1} ${y - h * 0.68}H${x2}M${x1} ${y - h * 0.6}H${x2}M${x1} ${y - h * 0.26}H${x2}M${x1} ${y - h * 0.18}H${x2}`)] };
}

// ------------------------------------------------------------------ the open ledger
/** An open book seen from the front, its middle at (ox, oy), w wide and h tall. */
export function book(ox, oy, w, h, { rules = 6, stack = 3, pad = 0.07, at = null } = {}) {
  const p = pen(ox, oy), W = w / 2, H = h / 2, b = h * 0.085;
  const page = (g) => `M0 ${-H + b}C${g * W * 0.16} ${-H - b * 0.55} ${g * W * 0.56} ${-H - b * 0.1} ${g * W} ${-H + b * 0.35}V${H - b * 0.45}C${g * W * 0.56} ${H - b * 0.9} ${g * W * 0.16} ${H - b * 1.35} 0 ${H + b * 0.2}Z`;
  const main = [p.path(page(-1)), p.path(page(1))];
  const det = [];
  for (let i = 1; i <= stack; i++) {
    const o = i * Math.max(3, h * 0.014);
    for (const g of [-1, 1]) det.push(p.path(`M${g * (W + o * 0.5)} ${-H + b * 0.35 + o}V${H - b * 0.45 + o}C${g * W * 0.56} ${H - b * 0.9 + o} ${g * W * 0.16} ${H - b * 1.35 + o} 0 ${H + b * 0.2 + o}`));
  }
  // the cover
  const o = (stack + 1.6) * Math.max(3, h * 0.014), e = W + o * 0.9;
  main.push(p.path(`M${-W - 2} ${-H + b * 0.35 + 2}L${-e} ${-H + b * 0.35 + 10}V${H - b * 0.3 + o}C${-W * 0.56} ${H - b * 0.8 + o} ${-W * 0.14} ${H - b * 1.2 + o} ${-h * 0.03} ${H + b * 0.3 + o}H${h * 0.03}C${W * 0.14} ${H - b * 1.2 + o} ${W * 0.56} ${H - b * 0.8 + o} ${e} ${H - b * 0.3 + o}V${-H + b * 0.35 + 10}L${W + 2} ${-H + b * 0.35 + 2}`));
  const x0 = -W + w * pad, x1 = -w * 0.035, ys = at ?? (rules ? Array.from({ length: rules }, (_, i) => -H + h * 0.2 + (i * h * 0.66) / Math.max(1, rules - 1)) : []);
  if (ys.length) {
    det.push(p.rows(x0, x1, ys));
    det.push(p.rows(-x1, -x0, ys));
  }
  // the shade of the fold
  det.push(path_([0.012, 0.022].flatMap((f) => [-1, 1].map((g) => p.d(`M${g * w * f} ${-H + b * (0.7 - f * 12)}V${H - b * (0.2 + f * 14)}`))).join("")));
  return { main, det, left: [ox + x0, ox + x1], right: [ox - x1, ox - x0], top: oy - H + h * 0.2, bottom: oy + H - h * 0.14, ys: ys.map((y) => oy + y) };
}

// ------------------------------------------------------------------ container 7
export const BOX = { w: 336, h: 132, dx: 40, dy: -24 };
/** Container 7; (ox, oy) is the bottom left corner of its front. */
export function container(ox, oy, s = 1) {
  const p = pen(ox, oy, s), { w, h, dx, dy } = BOX;
  const main = [
    p.rect(0, -h, w, h),
    p.path(`M0 ${-h}L${dx} ${-h + dy}H${w + dx}L${w} ${-h}`),
    p.path(`M${w + dx} ${-h + dy}V${dy}L${w} 0`),
  ];
  const panel = [w / 2 - 50, w / 2 + 50];
  const ribs = range(20, w - 20, 11.8).filter((x) => x < panel[0] - 6 || x > panel[1] + 6);
  const det = [
    p.path(`M0 ${-h + 11}H${w}M0 -11H${w}`),
    p.cols(-h + 16, -16, ribs),
    p.path(`M0 ${-h + 11}H14V${-h}M${w} ${-h + 11}H${w - 14}V${-h}M0 -11H14V0M${w} -11H${w - 14}V0`),
    path_(range(6, dx - 6, 7).map((x) => p.d(`M${w + x} ${(x / dx) * dy - 5}V${-h + (x / dx) * dy + 6}`)).join("")),
    p.path(`M${panel[0]} ${-h + 16}V-16M${panel[1]} ${-h + 16}V-16`),
  ];
  const solid = [p.path(`M0 0V${-h}L${dx} ${-h + dy}H${w + dx}V${dy}L${w} 0Z`)];
  const [tx, ty] = p.at(w / 2, -h / 2 + 35);
  const lbl = [display(tx, ty, "7", { anchor: "middle", size: 106 * s })];
  return { main, det, lbl, solid };
}

// ------------------------------------------------------------------ signatures
// Three hands. Each is one line of loops: [height, advance, width], leaning to the right.
const HANDS = {
  grower: { lean: 0.34, loops: [[52, 20, 17], [17, 17, 7], [15, 16, 7], [40, 15, 9], [16, 16, 7], [13, 22, 5]], tail: [[30, 4], [62, -9], [40, 13], [-70, 15]] },
  roaster: { lean: 0.18, loops: [[46, 24, 7], [19, 15, 9], [36, 15, 12], [36, 17, 12], [13, 13, 5], [13, 13, 5], [13, 13, 5]], tail: [[26, -14], [44, -38], [52, -20]] },
  importer: { lean: 0.5, loops: [[15, 12, 5], [58, 22, 20], [12, 15, 5], [14, 15, 6], [32, 13, 8], [12, 18, 4]], tail: [[22, 5], [44, -5], [66, 5], [92, -7]] },
};
/** A signature as one stroke, starting at (x, y) on its line; about 160 wide at s 1. */
export function signature(who, x, y, s = 1) {
  const h = HANDS[who], pts = [[0, -2]];
  let cx = 6;
  for (const [hh, adv, wd] of h.loops) {
    for (let i = 1; i <= 8; i++) {
      const t = i / 8, yy = -(hh / 2) * (1 - Math.cos(2 * Math.PI * t));
      pts.push([cx + adv * t + wd * Math.sin(2 * Math.PI * t) - yy * h.lean, yy]);
    }
    cx += adv;
  }
  for (const [dx, dy] of h.tail) pts.push([cx + dx, dy]);
  return path_(smooth(pts.map(([a, b]) => [x + a * s, y + b * s])));
}

// ------------------------------------------------------------------ the small program
export function gear(p, cx, cy, r, n, turn = 0) {
  let d = "";
  const step = (2 * Math.PI) / n, rr = r * 0.8;
  for (let i = 0; i < n; i++) {
    const a = turn + i * step;
    const q = (rad, f) => `${r1(cx + rad * Math.cos(a + f * step))} ${r1(cy + rad * Math.sin(a + f * step))}`;
    d += `${i ? "L" : "M"}${q(rr, -0.5)}L${q(rr, -0.28)}L${q(r, -0.17)}L${q(r, 0.17)}L${q(rr, 0.28)}`;
  }
  return [p.path(d + "Z"), p.circle(cx, cy, r * 0.3)];
}

/** The program as a small machine: a slot at the left, a window with its gears, a slot at the
 *  right. (ox, oy) is the middle. bent: someone has reached in and wired the answer. */
export function machine(ox, oy, s = 1, { bent = false } = {}) {
  const p = pen(ox, oy, s);
  const main = [p.path("M-116 -78Q-116 -90 -104 -90H104Q116 -90 116 -78V66H-116Z"), p.path("M-128 66H128V82H-128Z")];
  const det = [p.rect(-88, -66, 176, 108), p.path("M-100 82V94H-76V82M76 82V94H100V82"), p.path("M-116 -12H-140V6H-116M116 -12H140V6H116")];
  det.push(path_([[-102, -78], [102, -78], [-102, 54], [102, 54]].map(([x, y]) => p.d(`M${x - 4} ${y}H${x + 4}M${x} ${y - 4}V${y + 4}`)).join("")));
  const gears = [gear(p, -30, -8, 40, 12, 0.1), gear(p, 38, -18, 27, 8, 0.12)];
  const wire = [];
  if (bent) wire.push(p.path("M-140 -3C-118 -3 -112 -34 -84 -44C-44 -58 -18 -60 12 -56C46 -52 60 -30 84 -22C108 -14 118 -3 140 -3"), p.path("M-64 -62L-52 -44M-52 -62L-64 -44M58 -50L70 -32M70 -50L58 -32"));
  return { main, det, gears, wire };
}

// ------------------------------------------------------------------ paper
/** A sheet with a turned corner and a ruled head; (x, y) is its top left. */
export function sheet(x, y, w, h, { fold = 26, head = 44 } = {}) {
  const p = pen(x, y);
  return {
    main: [p.path(`M0 0H${w - fold}L${w} ${fold}V${h}H0Z`)],
    det: [p.path(`M${w - fold} 0V${fold}H${w}`), p.path(`M14 ${head}H${w - 14}`), p.path(`M14 ${head + 5}H${w - 14}`)],
  };
}

/** A fingerprint: ridges around a core, broken here and there. */
export function fingerprint(cx, cy, r, seed = 0) {
  const out = [], n = 11;
  for (let i = 0; i < n; i++) {
    const f = (i + 0.6) / n, rx = r * 0.74 * f, ry = r * f, lift = r * 0.16 * (1 - f);
    const gap = 0.5 - 0.3 * f, a0 = Math.PI / 2 + gap * (1 + 0.5 * Math.sin(i * 2.1 + seed)), a1 = 2.5 * Math.PI - gap * (1 + 0.5 * Math.cos(i * 1.7 + seed));
    const brk = i > 2 ? a0 + (a1 - a0) * (0.24 + 0.52 * ((i * 0.618 + seed * 0.37) % 1)) : null;
    const arc = (b0, b1) => {
      const k = Math.max(3, Math.ceil((b1 - b0) / 0.22)), pts = [];
      for (let j = 0; j <= k; j++) { const a = b0 + ((b1 - b0) * j) / k; pts.push([cx + rx * Math.cos(a) * (1 + (0.05 + 0.02 * seed) * Math.sin((3 + seed) * a + i)), cy + lift + ry * Math.sin(a)]); }
      return smooth(pts);
    };
    out.push(path_(brk ? arc(a0, brk - 0.09) : arc(a0, a1)));
    if (brk) out.push(path_(arc(brk + 0.09, a1)));
  }
  return out;
}
