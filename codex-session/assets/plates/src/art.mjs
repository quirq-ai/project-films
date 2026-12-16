// The engraved things of this film, each drawn once and used everywhere: the three clocks (what
// Codex did), the cloths over them, the thread with its slips and knots (what Codex knows), the
// ring that reads it, the shears that never close, and the label of the new thread.
//
// Every thing is one group <g class="O O-name"> with its own layers, painted in this order:
//   F      paper, so that a thing hides what is behind it (no line of its own)
//   L-con  construction   L-main  outline   L-det  shading and small parts
//   I      solid ink      L-acc   accent    L-lbl  words
// All of it is in screen pixels (a plate of this film is 1920 x 1080, mounted at 1).

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { P, r1, rand, line, circle, ellipse, rect, path_ } from "./lib.mjs";

export { P, r1, rand, line, circle, ellipse, rect, path_ };
export const rad = (d) => (d * Math.PI) / 180;
/** A point at distance r from (cx, cy); 0 is to the right, and the angle grows clockwise. */
export const pol = (cx, cy, r, deg) => [cx + r * Math.cos(rad(deg)), cy + r * Math.sin(rad(deg))];
export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const W = { "L-con": 1.2, "L-main": 2.5, "L-det": 1.25, "L-acc": 3.2 };
/** One thing. parts: { F, con, main, det, I, acc, lbl } (arrays); more: groups put in as they are. */
export function obj(name, parts, { id = "", more = "", w = {} } = {}) {
  const g = (cls, items, wide) => (items?.length ? `<g class="${cls}"${wide ? ` stroke-width="${wide}" stroke-linecap="round" stroke-linejoin="round"` : ` stroke="none"`}>${items.join("")}</g>` : "");
  return `<g class="O O-${name}"${id ? ` id="${id}"` : ""}>${g("F", parts.F)}${g("L-con", parts.con, w.con ?? W["L-con"])}${g("L-main", parts.main, w.main ?? W["L-main"])}${g("L-det", parts.det, w.det ?? W["L-det"])}${g("I", parts.I)}${g("L-acc", parts.acc, w.acc ?? W["L-acc"])}${more}${g("L-lbl", parts.lbl)}</g>`;
}
export const text = (x, y, s, { f = "mono", size = 22, anchor = "start", weight, ls, id, cls = "" } = {}) =>
  `<text x="${r1(x)}" y="${r1(y)}" font-size="${size}"${anchor === "start" ? "" : ` text-anchor="${anchor}"`}${weight ? ` font-weight="${weight}"` : ""}${ls ? ` letter-spacing="${ls}"` : ""}${id ? ` id="${id}"` : ""} class="${f}${cls ? " " + cls : ""}" fill="currentColor">${esc(s)}</text>`;

// ---------------------------------------------------------------- the clocks
/** An alarm clock on its two feet. It stands on y = cy + 1.2 R and is 2.76 R tall. The hands are
 *  groups of their own (hh, mh), drawn at twelve; a scene turns them about (cx, cy). */
export function clock(cx, cy, R, n = 0, { small = false } = {}) {
  const F = [], main = [], det = [], lbl = [];
  for (const s of [-1, 1]) {
    // a foot
    const a = pol(cx, cy, R - 1, 90 - s * 30), b = pol(cx, cy, R - 1, 90 - s * 47), tx = cx + s * R * 0.83, ty = cy + R * 1.2;
    const foot = `M${P(...a)}L${P(tx - s * 5, ty)}L${P(tx + s * 6, ty)}L${P(...b)}`;
    F.push(path_(foot + "Z"));
    main.push(path_(foot));
    // a bell: a dome on a short post, its knob, and the shade on its right
    const ang = -90 + s * 35, u = [Math.cos(rad(ang)), Math.sin(rad(ang))], v = [-u[1], u[0]], br = R * 0.35;
    const bc = pol(cx, cy, R * 1.1, ang), at = (p, q) => [bc[0] + u[0] * p + v[0] * q, bc[1] + u[1] * p + v[1] * q];
    const dome = `M${P(...at(0, -br))}A${r1(br)},${r1(br)} 0 0 1 ${P(...at(0, br))}Z`;
    F.push(path_(dome));
    main.push(path_(`M${P(...pol(cx, cy, R, ang))}L${P(...at(0, 0))}`), path_(dome), circle(...at(br + R * 0.05, 0), R * 0.05));
    let sh = "";
    for (let i = 1; i < (small ? 5 : 8); i++) {
      const t = i / (small ? 5 : 8), half = br * Math.sqrt(1 - t * t);
      sh += `M${P(...at(br * t, half * 0.94))}L${P(...at(br * t, half * (s > 0 ? 0.1 : 0.42)))}`;
    }
    det.push(path_(sh));
  }
  // the handle over both bells, and the hammer between them
  const k = (s) => [cx + s * R * 0.83, cy - R * 1.2];
  main.push(path_(`M${P(...k(-1))}C${P(cx - R * 0.66, cy - R * 1.68)} ${P(cx + R * 0.66, cy - R * 1.68)} ${P(...k(1))}`));
  main.push(path_(`M${P(cx, cy - R)}L${P(cx, cy - R * 1.17)}`), rect(cx - R * 0.12, cy - R * 1.27, R * 0.24, R * 0.1, 2));
  // case and face
  F.push(circle(cx, cy, R));
  main.push(circle(cx, cy, R), circle(cx, cy, R * 0.885));
  det.push(circle(cx, cy, R * 0.83), circle(cx, cy, R * 0.75));
  let min = "", hr = "", rim = "";
  for (let i = 0; i < 60; i++) (i % 5 ? (min += `M${P(...pol(cx, cy, R * 0.75, i * 6))}L${P(...pol(cx, cy, R * 0.83, i * 6))}`) : (hr += `M${P(...pol(cx, cy, R * 0.72, i * 6))}L${P(...pol(cx, cy, R * 0.83, i * 6))}`));
  for (let d = -38; d < 128; d += small ? 5 : 3.1) rim += `M${P(...pol(cx, cy, R * 0.9, d))}L${P(...pol(cx, cy, R * (0.955 + 0.04 * Math.sin(rad((d + 38) * 1.08))), d))}`;
  det.push(path_(rim));
  if (!small) det.push(path_(min));
  main.push(path_(hr));
  const sz = R * (small ? 0.33 : 0.275);
  for (let i = 1; i <= 12; i++) {
    if (small && i % 3) continue;
    const [x, y] = pol(cx, cy, R * 0.565, i * 30 - 90);
    lbl.push(text(x, y + sz * 0.33, String(i), { f: "display", size: r1(sz), anchor: "middle" }));
  }
  const hh = `M${P(cx - R * 0.032, cy + R * 0.13)}L${P(cx - R * 0.028, cy - R * 0.2)}C${P(cx - R * 0.13, cy - R * 0.27)} ${P(cx - R * 0.075, cy - R * 0.38)} ${P(cx, cy - R * 0.5)}C${P(cx + R * 0.075, cy - R * 0.38)} ${P(cx + R * 0.13, cy - R * 0.27)} ${P(cx + R * 0.028, cy - R * 0.2)}L${P(cx + R * 0.032, cy + R * 0.13)}Z`;
  const mh = `M${P(cx - R * 0.026, cy + R * 0.18)}L${P(cx - R * 0.012, cy - R * 0.74)}L${P(cx + R * 0.012, cy - R * 0.74)}L${P(cx + R * 0.026, cy + R * 0.18)}Z`;
  const more = `<g class="hands" stroke="none" data-c="${r1(cx)} ${r1(cy)}"><g class="hh h${n}">${path_(hh)}</g><g class="mh m${n}">${path_(mh)}</g>${circle(cx, cy, R * 0.055)}</g>`;
  return obj(`clock${n}`, { F, main, det, lbl }, { more, w: { main: small ? 2 : 2.5 } });
}

// ---------------------------------------------------------------- the cloth
/** A tea towel over a clock that stands on y = sy: two bumps where the bells are, a swag between
 *  them, and two feet under the hem. It hides the hands, not that a clock is there. */
export function cloth(cx, sy, R, n = 0) {
  const H = 2.9 * R, w = 1.17 * R, X = (u) => cx + u * w, Y = (v) => sy - v * H, pt = (u, v) => P(X(u), Y(v));
  const hemAt = (u) => 0.098 + 0.021 * Math.sin(u * 9.4 + n * 2.1) + 0.012 * Math.cos(u * 5 + n * 1.3);
  const row = (dv, k = 1) => Array.from({ length: 45 }, (_, i) => { const u = 1 - (2 * i) / 44; return pt(u * k, hemAt(u) + dv); });
  const hem = row(0);
  // from the right corner of the hem up over the right bell, the handle, the left bell, and down
  const right = `C${pt(0.93, 0.24)} ${pt(0.83, 0.42)} ${pt(0.84, 0.6)}C${pt(0.84, 0.7)} ${pt(0.99, 0.8)} ${pt(0.86, 0.9)}C${pt(0.76, 0.975)} ${pt(0.52, 0.955)} ${pt(0.36, 0.975)}C${pt(0.22, 0.993)} ${pt(0.1, 0.998)} ${pt(0, 0.996)}`;
  const left = `C${pt(-0.1, 0.998)} ${pt(-0.22, 0.993)} ${pt(-0.36, 0.975)}C${pt(-0.52, 0.955)} ${pt(-0.76, 0.975)} ${pt(-0.86, 0.9)}C${pt(-0.99, 0.8)} ${pt(-0.84, 0.7)} ${pt(-0.84, 0.6)}C${pt(-0.83, 0.42)} ${pt(-0.93, 0.24)} ${pt(-1, hemAt(-1))}`;
  const outline = `M${pt(1, hemAt(1))}${right}${left}`;
  const main = [path_(outline), path_(`M${hem.join("L")}`)], F = [], det = [];
  for (const s of [-1, 1]) { const x = cx + s * R * 0.83, f = `M${P(x - s * R * 0.2, Y(0.1))}L${P(x - s * 5, sy)}L${P(x + s * 6, sy)}L${P(x - s * R * 0.05, Y(0.1))}`; F.push(path_(f + "Z")); main.push(path_(f)); }
  for (const [dv, k] of [[0.075, 0.975], [0.095, 0.968], [0.15, 0.955]]) det.push(path_(`M${row(dv, k).join("L")}`));
  const bez = (p, t) => { const m = 1 - t; return [0, 1].map((k) => m ** 3 * p[0][k] + 3 * m * m * t * p[1][k] + 3 * m * t * t * p[2][k] + t ** 3 * p[3][k]); };
  // the folds fall from the bells; the shade lies on the right of each. [start, end, how dark]
  const folds = [[[-0.7, 0.82], -0.78, 0.5], [[-0.6, 0.78], -0.5, 1], [[-0.36, 0.8], -0.16, 0.8], [[0.3, 0.82], 0.16, 0.7], [[0.58, 0.79], 0.47, 1], [[0.71, 0.82], 0.78, 0.62]];
  folds.forEach(([a, u1, dark], i) => {
    const e = [u1, hemAt(u1) + 0.003], c = [a, [a[0] + (i < 3 ? 0.06 : -0.06), a[1] - 0.25], [u1 * 0.97, e[1] + 0.3], e];
    let d = "", sh = "";
    for (let j = 0; j <= 16; j++) d += `${j ? "L" : "M"}${pt(...bez(c, j / 16))}`;
    main.push(path_(d));
    for (let j = 1; j < 34; j++) {
      const t = j / 34, l = 0.15 * dark * Math.sin(Math.PI * Math.min(1, t * 0.9 + 0.08)) * (0.7 + 0.6 * rand(j, i + n * 7)), [x, y] = bez(c, t);
      if (x + l < 0.82) sh += `M${pt(x + 0.013, y)}L${pt(x + 0.013 + l, y - 0.013)}`;
    }
    det.push(path_(sh));
  });
  // the swags between the two bells
  main.push(path_(`M${pt(-0.6, 0.9)}C${pt(-0.4, 0.8)} ${pt(0.4, 0.8)} ${pt(0.6, 0.9)}`));
  det.push(path_(`M${pt(-0.5, 0.84)}C${pt(-0.3, 0.75)} ${pt(0.3, 0.75)} ${pt(0.5, 0.84)}`));
  let sh = "";
  for (let j = 2; j < 24; j++) { const t = j / 25, q = bez([[-0.6, 0.9], [-0.4, 0.8], [0.4, 0.8], [0.6, 0.9]], t); sh += `M${pt(q[0], q[1] - 0.006)}L${pt(q[0] + 0.018, q[1] - 0.012 - 0.026 * Math.sin(Math.PI * t))}`; }
  for (const s of [-1, 1]) for (let j = 0; j < 8; j++) sh += `M${pt(s * 0.66 + j * 0.022, 0.885 - j * 0.0075)}L${pt(s * 0.66 + j * 0.022 + 0.05, 0.86 - j * 0.009)}`;
  det.push(path_(sh));
  return obj(`cloth${n}`, { F: [...F, path_(outline + `L${[...hem].reverse().join("L")}Z`)], main, det }, { w: { main: 2.2 } });
}

// ---------------------------------------------------------------- the shelf and the paper things
/** A plank on two brackets. y is its upper edge; the paper strip with the file's lines goes on its front. */
export function plank(x0, x1, y, { h = 50, name = "plank", iron = true } = {}) {
  const main = [path_(`M${P(x0, y)}L${P(x1, y)}L${P(x1, y + h)}L${P(x0, y + h)}Z`)], det = [], F = [rect(x0, y, x1 - x0, h)];
  det.push(line(x0 + 2, y + 5, x1 - 2, y + 5));
  let grain = "";
  for (const [a, b] of [[x0 + 5, x0 + 150], [x1 - 150, x1 - 5]]) for (let i = 0; i < 5; i++) {
    const yy = y + 12 + (i * (h - 20)) / 4;
    grain += `M${P(a, yy)}C${P(a + 45, yy - 4 + 8 * rand(i, a))} ${P(b - 60, yy + 4 - 8 * rand(i, b))} ${P(b - 60 * rand(i, 3), yy)}`;
  }
  det.push(path_(grain));
  if (iron) for (const [x, s] of [[x0 + 46, 1], [x1 - 46, -1]]) {
    const Y = y + h;
    main.push(path_(`M${P(x, Y)}L${P(x, Y + 46)}`), path_(`M${P(x + s * 62, Y)}C${P(x + s * 58, Y + 30)} ${P(x + s * 34, Y + 40)} ${P(x + s * 12, Y + 40)}C${P(x + s * 2, Y + 40)} ${P(x + s * 2, Y + 26)} ${P(x + s * 12, Y + 26)}C${P(x + s * 20, Y + 26)} ${P(x + s * 20, Y + 34)} ${P(x + s * 13, Y + 34)}`));
  }
  return obj(name, { F, main, det });
}
/** The strip of paper on a plank's front: one field under each clock. */
export function strip(xs, y, pitch, names, { h = 38, name = "strip" } = {}) {
  const x0 = xs[0] - pitch / 2 + 4, x1 = xs[xs.length - 1] + pitch / 2 - 4, d = `M${P(x0, y)}L${P(x1, y)}L${P(x1 - 1, y + h)}L${P(x0 + 1, y + h)}Z`;
  const div = xs.slice(1).map((x) => `M${P(x - pitch / 2, y + 7)}L${P(x - pitch / 2, y + h - 7)}`).join("");
  return obj(name, { F: [path_(d)], main: [path_(d)], det: [path_(div)] }, { w: { main: 1.7 } });
}
/** The name and the hour of clock i, set under it. The hours are in groups of their own, t<i>-<k>. */
export function under(i, x, y, name, hours, { size = 25, mono = 21 } = {}) {
  const w = ({ breakfast: 3.72, swim: 2.1, lunch: 2.36 })[name] * size, g = size * 0.5, hw = Math.max(...hours.map((h) => h.length)) * mono * 0.6, x0 = x - (w + g + hw) / 2;
  return `<g class="O O-under${i} u${i}" stroke="none"><g class="L-lbl nm${i}">${text(x0, y, name, { f: "serif-i", size })}</g>${hours.map((h, k) => `<g class="L-lbl t${i} t${i}-${k}">${text(x0 + w + g, y - 0.5, h, { size: mono, weight: 600 })}</g>`).join("")}</g>`;
}
/** A sheet that stands on the shelf, its corner turned: a small file, one line a row. */
export function card(x, y, w, h, title, rows, { name = "card", size = 29, pitch = 35, head = 19, top = 34, f = "serif-i" } = {}) {
  const c = 24, d = `M${P(x, y)}L${P(x + w - c, y)}L${P(x + w, y + c)}L${P(x + w, y + h)}L${P(x, y + h)}Z`;
  const main = [path_(d), path_(`M${P(x + w - c, y)}L${P(x + w - c, y + c)}L${P(x + w, y + c)}`)], det = [], lbl = [text(x + 16, y + top, title, { size: head, weight: 600 })];
  let sh = "", rule = "";
  for (let i = 0; i < 26; i++) sh += `M${P(x + w + 1, y + c + 8 + i * ((h - c - 8) / 26))}l5,4`;
  for (let i = 0; i < w / 9 - 1; i++) sh += `M${P(x + 6 + i * 9, y + h + 1)}l5,4`;
  det.push(path_(sh));
  rows.forEach((_, i) => (rule += `M${P(x + 16, y + top + 18 + (i + 1) * pitch - 8)}L${P(x + w - 14, y + top + 18 + (i + 1) * pitch - 8)}`));
  det.push(path_(rule));
  const more = `<g class="rows" stroke="none">${rows.map((r, i) => `<g class="fr fr${i}">${text(x + 18, y + top + 18 + (i + 1) * pitch - 15, r, { f, size })}</g>`).join("")}</g>`;
  return obj(name, { F: [path_(d)], main, det, lbl }, { more });
}

// ---------------------------------------------------------------- the thread
/** A twisted cord along a line of points (two for a straight piece). */
export function cord(pts, { w = 9, p = 13, name = "cord", id = "", fill = true, soft = false } = {}) {
  const L = [0];
  for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const len = L[L.length - 1];
  const at = (s) => {
    s = Math.max(0, Math.min(len, s));
    let i = 1;
    while (i < pts.length - 1 && L[i] < s) i++;
    const [a, b] = [pts[i - 1], pts[i]], t = (s - L[i - 1]) / (L[i] - L[i - 1] || 1);
    const dx = b[0] - a[0], dy = b[1] - a[1], q = Math.hypot(dx, dy) || 1;
    return { x: a[0] + dx * t, y: a[1] + dy * t, nx: -dy / q, ny: dx / q };
  };
  const off = (s, d) => { const o = at(s); return [o.x + o.nx * d, o.y + o.ny * d]; };
  const h = w / 2, n = Math.max(1, Math.round(len / p)), q = len / n;
  let a = `M${P(...off(0, h))}`, b = `M${P(...off(0, -h))}`, tw = "";
  for (let i = 0; i < n; i++) {
    const s = i * q;
    a += `Q${P(...off(s + q / 2, h + 1.7))} ${P(...off(s + q, h))}`;
    b += `Q${P(...off(s + q / 2, -h - 1.7))} ${P(...off(s + q, -h))}`;
    tw += `M${P(...off(s + q * 0.02, h))}C${P(...off(s + q * 0.5, h * 0.55))} ${P(...off(s + q * 0.5, -h * 0.55))} ${P(...off(s + q * 0.98, -h))}`;
  }
  const mid = pts.map((z, i) => `${i ? "L" : "M"}${P(...z)}`).join("");
  const under = fill ? `<g class="under" fill="none" stroke-width="${w + 1}" stroke-linejoin="round">${path_(mid)}</g>` : "";
  return `<g class="O O-${name} cord${soft ? " soft" : ""}"${id ? ` id="${id}"` : ""}>${under}<g class="L-main" stroke-width="1.7" stroke-linecap="round">${path_(a)}${path_(b)}</g><g class="L-det" stroke-width="1.3" stroke-linecap="round">${path_(tw)}</g></g>`;
}
/** Points along a cubic curve. */
export const curve = (a, b, c, d, n = 40) => Array.from({ length: n + 1 }, (_, i) => {
  const t = i / n, m = 1 - t;
  return [0, 1].map((k) => m ** 3 * a[k] + 3 * m * m * t * b[k] + 3 * m * t * t * c[k] + t ** 3 * d[k]);
});
/** The knot that closes a turn: the cord wound three times around itself. */
export function knot(x, y, s = 1, { name = "knot", id = "" } = {}) {
  const q = (dx, dy) => P(x + dx * s, y + dy * s), F = [], main = [];
  let t = "";
  for (const i of [1, 0, -1]) {
    const o = i * 8.2, k = i ? 13.5 : 16, d = `M${q(-k + 3, o - 1)}C${q(-k - 4, o + 1)} ${q(-k - 3, o + 9)} ${q(-k + 4, o + 8)}L${q(k - 3, o + 1)}C${q(k + 4, o - 1)} ${q(k + 3, o - 9)} ${q(k - 4, o - 8)}Z`;
    F.push(path_(d));
    main.push(`<g class="F" stroke="none">${path_(d)}</g>`, path_(d));
    for (let j = 0; j < 5; j++) t += `M${q(-8.5 + j * 4.6, o + 5.5 - j * 1.35)}l${r1(1.8 * s)},${r1(-5.6 * s)}`;
  }
  return obj(name, { F, main, det: [path_(t)] }, { id, w: { main: 1.8 } });
}
/** The peg: a turned knob on a small board, with the cord's loop around its neck. */
export function peg(x, y, { name = "peg", w = 176 } = {}) {
  const bx = x - w / 2, by = y - 21, bh = 42;
  const main = [rect(bx, by, w, bh, 4)], det = [], F = [rect(bx, by, w, bh, 4)];
  let g = "";
  for (let i = 0; i < 4; i++) g += `M${P(bx + 8, by + 9 + i * 8)}C${P(bx + w * 0.2, by + 5 + i * 8 + 6 * rand(i, 2))} ${P(x - 44, by + 13 + i * 8 - 6 * rand(i, 5))} ${P(x - 32, by + 9 + i * 8)}M${P(x + 32, by + 9 + i * 8)}C${P(x + 48, by + 5 + i * 8 + 6 * rand(i, 8))} ${P(bx + w * 0.8, by + 13 + i * 8 - 6 * rand(i, 11))} ${P(bx + w - 8, by + 9 + i * 8)}`;
  det.push(path_(g));
  for (const s of [-1, 1]) { const sx = x + s * (w / 2 - 16); main.push(circle(sx, y, 4.5)); det.push(path_(`M${P(sx - 3, y - 3)}L${P(sx + 3, y + 3)}`)); }
  const loop = cord([...curve([x + 1, y + 44], [x - 3, y + 30], [x - 22, y + 22], [x - 21, y], 12), ...curve([x - 21, y], [x - 20, y - 26], [x + 20, y - 26], [x + 21, y], 16).slice(1), ...curve([x + 21, y], [x + 22, y + 22], [x + 3, y + 30], [x - 1, y + 44], 12).slice(1)], { w: 6.5, p: 10, name: "loop", fill: false });
  let sh = "";
  for (let d = -30; d < 120; d += 12) sh += `M${P(...pol(x, y, 11, d))}L${P(...pol(x, y, 15, d))}`;
  const knob = obj("knob", { F: [circle(x, y, 17)], main: [circle(x, y, 17), circle(x, y, 9.5)], det: [path_(sh), circle(x, y, 3)] }, { w: { main: 2.2 } });
  return obj(name, { F, main, det }, { more: loop + knob, w: { main: 2.2 } });
}
/** A frayed end: the cord simply stops. */
export const fray = (x, y, { name = "fray" } = {}) => obj(name, { main: [], det: [path_(`M${P(x - 4, y)}C${P(x - 5, y + 8)} ${P(x - 11, y + 12)} ${P(x - 12, y + 22)}`), path_(`M${P(x - 1, y)}C${P(x - 2, y + 10)} ${P(x - 4, y + 16)} ${P(x - 3, y + 27)}`), path_(`M${P(x + 2, y)}C${P(x + 3, y + 9)} ${P(x + 4, y + 14)} ${P(x + 5, y + 23)}`), path_(`M${P(x + 4, y)}C${P(x + 6, y + 8)} ${P(x + 11, y + 11)} ${P(x + 13, y + 19)}`)] }, { w: { det: 1.7 } });

/** Handwriting from far away: it says that something is written, not what. */
export function scrawl(x, y, w, seed = 1, size = 9) {
  let d = "", at = x, i = 0;
  while (at < x + w) {
    const word = 22 + 46 * rand(i, seed), end = Math.min(at + word, x + w);
    d += `M${P(at, y)}`;
    for (let q = at; q < end - 5; q += 7.5) d += `q${r1(2 + rand(i, q) * 1.4)},${r1(-size * (0.5 + 0.7 * rand(q, seed)))} 3.7,${r1(-size * 0.12)}t3.8,${r1(size * 0.12)}`;
    at = end + 11;
    i++;
  }
  return path_(d);
}
/** A slip of paper, pierced near one end and strung on the cord at x = hx. The cord comes down in
 *  front of it, goes in at the hole, and on behind it. `inner`: the words, put on the paper. */
export function slip({ id, hx, y, h, w, side = "L", seed = 1, inner = "", cls = "", inset = 30, cw = 9 }) {
  const x0 = side === "L" ? hx + inset - w : hx - inset, x1 = x0 + w, y1 = y + h;
  const j = (i) => (rand(i, seed) - 0.5) * 2.2;
  let d = `M${P(x0 + j(1), y + j(2))}`;
  const N = 7;
  for (let i = 1; i <= N; i++) d += `L${P(x0 + (w * i) / N + (i === N ? j(3) : 0), y + j(i + 3))}`;
  d += `L${P(x1 + j(21), y + h / 2)}`;
  for (let i = N; i >= 0; i--) d += `L${P(x0 + (w * i) / N + (i === 0 || i === N ? j(i + 12) : 0), y1 + j(i + 13))}`;
  d += `L${P(x0 + j(22), y + h / 2)}Z`;
  let sh = "";
  for (let i = 0; i < w / 8 - 1; i++) sh += `M${P(x0 + 5 + i * 8, y1 + 1.5)}l4.5,3.4`;
  for (let i = 0; i < h / 7 - 1; i++) sh += `M${P(x1 + 1.5, y + 6 + i * 7)}l4.5,3.4`;
  const cy = y + h / 2;
  const front = cord([[hx, y - 2], [hx, cy - 2]], { name: "front", w: cw, p: 12 });
  const hole = `<g class="I" stroke="none">${ellipse(hx, cy, cw * 0.78, cw * 0.62)}</g>`;
  const ring = `<g class="L-det" stroke-width="1.3">${circle(hx, cy, cw * 1.28)}</g>`;
  const mk = `<g class="mk" stroke="none">${rect(side === "L" ? x0 - 1 : x1 - 7, y - 1, 8, h + 2)}</g>`;
  return `<g class="slip ${cls}"${id ? ` id="${id}"` : ""}><g class="F" stroke="none">${path_(d)}</g><g class="L-main" stroke-width="2" stroke-linejoin="round">${path_(d)}</g><g class="L-det" stroke-width="1.2" stroke-linecap="round">${path_(sh)}</g>${mk}${hole}${ring}${front}<g class="words" stroke="none">${inner}</g></g>`;
}

/** The ring that reads: it lies around the cord. Its far half goes under the slips, its near half
 *  over them, so there are two groups that a scene moves together. */
export function ring(x, y, { rx = 31, ry = 11 } = {}) {
  const arc = (top, rr, ss) => `M${P(x - rr, y)}A${rr},${ss} 0 0 ${top ? 1 : 0} ${P(x + rr, y)}`;
  const half = (top) => `<g class="ringhalf ${top ? "far" : "near"}" fill="none" stroke-linecap="round"><path class="r0" stroke-width="12" d="${arc(top, rx, ry)}"/><path class="r1" stroke-width="7.5" d="${arc(top, rx, ry)}"/><path class="r2" stroke-width="1.6" d="${arc(top, rx + 0.5, ry - 1.2)}"/></g>`;
  return { far: half(true), near: half(false) };
}

// ---------------------------------------------------------------- the shears
/** Tailor's shears, pointing left, their screw at (x, y), opened by `open` degrees to each side.
 *  Two halves, so that the cord can pass between them: `back` goes under the cord, `front` over it. */
export function shears(x, y, s = 1, open = 13) {
  const q = (dx, dy) => P(x + dx * s, y + dy * s);
  const halfOf = (m, name) => { // m 1: the blade above and its bow below; m -1: the other way
    const blade = `M${q(18, 11 * m)}L${q(-322, 3 * m)}C${q(-250, -17 * m)} ${q(-120, -31 * m)} ${q(-6, -27 * m)}C${q(30, -22 * m)} ${q(62, 4 * m)} ${q(112, 22 * m)}`;
    const bow = `C${q(150, 34 * m)} ${q(158, 12 * m)} ${q(206, 12 * m)}C${q(266, 12 * m)} ${q(318, 30 * m)} ${q(318, 64 * m)}C${q(318, 100 * m)} ${q(256, 112 * m)} ${q(206, 106 * m)}C${q(140, 98 * m)} ${q(96, 62 * m)} ${q(18, 11 * m)}Z`;
    const hole = `M${q(206, 34 * m)}C${q(252, 32 * m)} ${q(294, 44 * m)} ${q(294, 64 * m)}C${q(294, 84 * m)} ${q(250, 90 * m)} ${q(208, 85 * m)}C${q(166, 80 * m)} ${q(150, 64 * m)} ${q(152, 52 * m)}C${q(154, 40 * m)} ${q(176, 36 * m)} ${q(206, 34 * m)}Z`;
    const det = [];
    let sh = "", sh2 = "";
    det.push(path_(`M${q(-10, -11 * m)}C${q(-110, -16 * m)} ${q(-220, -11 * m)} ${q(-300, 0)}`));
    for (let i = 0; i < 46; i++) { const t = i / 46, xx = -292 + t * 276; sh += `M${q(xx, (-3 - 10 * Math.sin(Math.PI * Math.min(1, t * 0.62 + 0.04))) * m)}L${q(xx + 5, (-6.5 - 19 * Math.sin(Math.PI * Math.min(1, t * 0.6 + 0.02))) * m)}`; }
    for (let i = 0; i < 17; i++) sh2 += `M${q(226 + i * 5.4, (110 - i * i * 0.13) * m)}L${q(222 + i * 4.4, (95 - i * 0.7) * m)}`;
    det.push(path_(sh), path_(sh2));
    const paper = `<path fill-rule="evenodd" d="${blade}${bow}${hole}"/>`;
    return obj(name, { F: [paper], main: [path_(blade + bow), path_(hole)], det }, { w: { main: 2.6, det: 1.2 } });
  };
  const turn = (g, d) => `<g transform="rotate(${d} ${r1(x)} ${r1(y)})">${g}</g>`;
  const screw = obj("screw", { F: [circle(x, y, 13 * s)], main: [circle(x, y, 13 * s), path_(`M${q(-7, -6)}L${q(7, 6)}`)], det: [circle(x, y, 9 * s)] }, { w: { main: 2.2 } });
  return { back: turn(halfOf(-1, "half1"), -open), front: turn(halfOf(1, "half0"), open) + screw };
}

// ---------------------------------------------------------------- the label of the new thread
/** A strip of vellum, its left end cut to a point, with an eyelet for the cord. */
export function tag(x, y, w, h, { name = "tag", id = "", cut = 30, eye = 26 } = {}) {
  const d = `M${P(x, y + h / 2)}L${P(x + cut, y)}L${P(x + w, y)}L${P(x + w, y + h)}L${P(x + cut, y + h)}Z`;
  let sh = "";
  for (let i = 0; i < (w - cut) / 8 - 1; i++) sh += `M${P(x + cut + 6 + i * 8, y + h + 1.5)}l4.5,3.6`;
  for (let i = 0; i < h / 7.4 - 1; i++) sh += `M${P(x + w + 1.5, y + 7 + i * 7.4)}l4.5,3.6`;
  const ex = x + eye, ey = y + h / 2;
  return obj(name, { F: [path_(d)], main: [path_(d), circle(ex, ey, 9)], det: [path_(sh), circle(ex, ey, 13)], I: [circle(ex, ey, 5.5)] }, { id });
}

// ---------------------------------------------------------------- how papers were filed in 1736
/** Letters strung on a thread through their middles, a metal point at its upper end to pierce the
 *  next one, a knot and a strip of vellum at the lower end to hold them (Folger Library). */
export function oldFile(cx, y, { n = 9, w = 176, pitch = 27 } = {}) {
  const items = [], top = y + 74, bot = top + n * pitch + 34;
  const string = cord([[cx, y + 30], [cx, bot + 22]], { w: 5, p: 9, name: "string" });
  const point = obj("point", { F: [path_(`M${P(cx - 5, y + 34)}L${P(cx, y - 6)}L${P(cx + 5, y + 34)}Z`)], main: [path_(`M${P(cx - 5, y + 34)}L${P(cx, y - 6)}L${P(cx + 5, y + 34)}Z`)], det: [path_(`M${P(cx - 5, y + 26)}L${P(cx + 5, y + 26)}M${P(cx - 4, y + 20)}L${P(cx + 4, y + 20)}M${P(cx + 1, y + 14)}L${P(cx + 1, y + 2)}`)] }, { w: { main: 1.8 } });
  for (let i = n - 1; i >= 0; i--) {
    const yy = top + i * pitch, a = (rand(i, 4) - 0.5) * 13, ww = w * (0.86 + 0.26 * rand(i, 9)), hh = 42 + 12 * rand(i, 6), ox = (rand(i, 14) - 0.5) * 16;
    const x0 = cx - ww / 2 + ox, d = `M${P(x0, yy)}L${P(x0 + ww, yy + 1)}L${P(x0 + ww - 2, yy + hh)}L${P(x0 + 1, yy + hh - 1)}Z`;
    let wr = "", sh = "";
    for (let k = 0; k < 3; k++) wr += `M${P(x0 + 10, yy + 10 + k * 9)}L${P(x0 + ww * (0.36 + 0.06 * rand(k, i)), yy + 10 + k * 9)}M${P(x0 + ww * 0.58, yy + 10 + k * 9)}L${P(x0 + ww * (0.86 + 0.08 * rand(k, i + 3)), yy + 10 + k * 9)}`;
    for (let k = 0; k < ww / 8 - 1; k++) sh += `M${P(x0 + 5 + k * 8, yy + hh + 1)}l4,3`;
    items.push(`<g transform="rotate(${r1(a)} ${r1(cx)} ${r1(yy + 12)})">${obj("leaf", { F: [path_(d)], main: [path_(d)], det: [path_(wr), path_(sh)], I: [circle(cx, yy + 12, 3)] }, { w: { main: 1.7, det: 1 } })}</g>`);
  }
  const up = cord([[cx, y + 30], [cx, top + 12]], { w: 5, p: 9, name: "string2" });
  const ly = bot + 20, label = `M${P(cx - 20, ly)}L${P(cx + 18, ly - 3)}L${P(cx + 24, ly + 46)}L${P(cx - 16, ly + 50)}Z`;
  const foot = obj("foot", { F: [path_(label)], main: [path_(label), circle(cx, ly - 2, 5)], det: [path_(`M${P(cx - 9, ly + 15)}L${P(cx + 12, ly + 13)}M${P(cx - 8, ly + 24)}L${P(cx + 14, ly + 22)}M${P(cx - 7, ly + 33)}L${P(cx + 6, ly + 32)}`)] }, { w: { main: 1.8 } });
  return `<g class="O-oldfile O">${string}${items.join("")}${up}${point}${foot}</g>`;
}

// ---------------------------------------------------------------- the cupboard: your disk
/** Two open bays side by side under one cornice. */
export function cupboard(x, y, w, h, { mid = 0.5 } = {}) {
  const X1 = x + w, Y1 = y + h, mx = x + w * mid, b = 18;
  const main = [rect(x, y + 34, w, h - 34), rect(x + b, y + 34 + b, mx - x - b * 1.5, h - 34 - 2 * b), rect(mx + b / 2, y + 34 + b, X1 - mx - b * 1.5, h - 34 - 2 * b)];
  main.push(path_(`M${P(x - 18, y)}L${P(X1 + 18, y)}L${P(X1 + 18, y + 12)}C${P(X1 + 6, y + 14)} ${P(X1 + 4, y + 24)} ${P(X1, y + 34)}L${P(x, y + 34)}C${P(x - 4, y + 24)} ${P(x - 6, y + 14)} ${P(x - 18, y + 12)}Z`));
  const det = [line(x - 14, y + 12, X1 + 14, y + 12), line(x - 4, y + 24, X1 + 4, y + 24)];
  let g = "", s = "";
  for (let i = 0; i < 26; i++) { const yy = y + 40 + ((h - 46) * i) / 26; for (const xx of [x + 3, mx - b / 2 + 2, X1 - b + 3]) g += `M${P(xx, yy + 6 * rand(i, xx))}l${r1(b - 7)},${r1(4 * rand(i, 4) - 2)}`; }
  for (const [a, c] of [[x + b, mx - b / 2], [mx + b / 2, X1 - b]]) for (let i = 0; i < (c - a) / 13; i++) s += `M${P(a + 4 + i * 13, y + 34 + b + 3)}l7,${r1(9 - 3 * rand(i, 2))}`;
  det.push(path_(g), path_(s));
  return obj("cupboard", { main, det }, { w: { main: 2.4 } });
}

/** Writes assets/plates/<id>.svg: groups in the order they are painted. */
export function writeStage(id, title, groups) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" fill="none" stroke="currentColor" data-plate="${id}" aria-label="${esc(title)}">\n${groups.join("\n")}\n</svg>\n`;
  fs.writeFileSync(path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", `${id}.svg`), svg);
  console.log(`${id}.svg  ${(svg.length / 1024).toFixed(1)} KB`);
}
