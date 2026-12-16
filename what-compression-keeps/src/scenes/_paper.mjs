// The one object of this film: the strip of paper the lighthouse writes its log on. The strip is
// the file, in every frame. Compression folds it (a fold can be opened again) and compaction tears
// it (a tear cannot). It is drawn in plate units over a plate, in an <svg class="ov"> with the
// plate's own view, three lines to a panel, one panel a minute, creased between the minutes.
//
// What moves lives in PAGE, which `motion` puts in front of a scene's own motion, because a
// scene's motion reaches the page as text and cannot see this file.

import fs from "node:fs";

export const DRAWN = JSON.parse(fs.readFileSync(new URL("../../lab/drawn.json", import.meta.url), "utf8"));
/** Three real lines of the log. */
export const minute = (t) => DRAWN.minutes[t];

/** Where plates sit: 1600x1000 at 0.9, so that plate y 100 to 850 is screen y 204 to 879. */
export const PL = { s: 0.9, x: 240, y: 114, w: 1440, h: 900 };
export const place = (m = PL) => `left:${m.x}px;top:${m.y}px;width:${m.w}px;height:${m.h}px`;
/** A plate point on the screen. */
export const on = (x, y, m = PL) => [Math.round(m.x + x * m.s), Math.round(m.y + y * m.s)];
export const ov = (body, cls = "", id = "") => `<svg class="ov ${cls}"${id ? ` id="${id}"` : ""} viewBox="0 0 1600 1000">${body}</svg>`;
const f = (n) => +n.toFixed(2);
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** The strip: its width, a line, a panel of three lines, its type. */
export const P = { w: 330, line: 36, h: 108, fs: 25, tx: 52 };
/** The zip is 6,948 of 43,334 bytes, and the folded strip is as tall as that of the open one. */
export const FOLDED = 6948 / 43334;

export const paperCss = (sc) => `
${sc} .pw { position: absolute; ${place()}; }
${sc} .ov { position: absolute; left: 0; top: 0; width: 100%; height: 100%; overflow: visible; fill: none; stroke: var(--ink); stroke-linecap: round; stroke-linejoin: round; }
${sc} .ov text { stroke: none; fill: var(--ink); font-family: "JetBrains Mono", monospace; }
${sc} .ov .dr { stroke-dasharray: 100 110; }
${sc} .ov text.it { font-family: var(--serif); font-style: italic; font-weight: var(--serif-w); fill: var(--ink2); }
${sc} .ov text.ds { font-family: var(--display); font-weight: var(--display-w); }
${sc} .ov text.mu { fill: var(--muted); }
${sc} .ov text.k { fill: var(--link); }
${sc} .ov .k { stroke: var(--link); }
${sc} .paper { filter: drop-shadow(0 10px 16px rgba(28,27,24,.15)); }
${sc} .paper .paper { filter: none; }
${sc} .strip .pp { fill: var(--surface); stroke: none; }
${sc} .strip .sd, ${sc} .strip .en { stroke: var(--ink); stroke-width: 2.1; vector-effect: non-scaling-stroke; }
${sc} .strip .cr { stroke: var(--ink2); stroke-width: 1.3; stroke-dasharray: 2 7; opacity: .75; }
${sc} .strip .fd { stroke: var(--ink); stroke-width: 1.7; opacity: 0; vector-effect: non-scaling-stroke; }
${sc} .strip .fo { stroke: var(--ink); stroke-width: 1.7; vector-effect: non-scaling-stroke; }
${sc} .strip .pp.dk { fill: color-mix(in oklab, var(--ink) 15%, var(--surface)); }
${sc} .strip .ho { fill: var(--bg); stroke: var(--ink2); stroke-width: 1.1; }
${sc} .strip text { font-size: ${P.fs}px; font-weight: 500; white-space: pre; }
${sc} .strip .sh { fill: var(--ink); stroke: none; opacity: 0; }
${sc} .strip .bd { fill: color-mix(in oklab, var(--link) 17%, var(--surface)); stroke: none; opacity: 0; }
${sc} .strip .on .bd { opacity: 1; }
${sc} .strip .on text { fill: var(--link); font-weight: 700; }
${sc} .strip .off text { fill: var(--muted); }
${sc} .strip .wr { stroke: var(--ink2); stroke-width: 3; opacity: .72; }
${sc} .strip .dots { fill: var(--muted); stroke: none; }
${sc} .strip text.more { fill: var(--muted); font-size: 21px; font-weight: 400; letter-spacing: 1px; }
${sc} .strip .rag { stroke: var(--ink); stroke-width: 2.1; }
${sc} .strip .rim { stroke: var(--ink2); stroke-width: 1.1; opacity: .7; }
${sc} .ghost { stroke: var(--ink2); stroke-width: 2; stroke-dasharray: 8 9; }
`;

/** Deterministic noise in [0, 1). */
const rnd = (i, seed = 1) => ((Math.sin(i * 127.1 + seed * 311.7) * 43758.5453) % 1 + 1) % 1;
/** The torn edge, left to right, as points around y 0. Both halves use the same one. */
export function rag(w = P.w, { seed = 3, amp = 8 } = {}) {
  const pts = [[0, f((rnd(0, seed) - 0.5) * amp)]];
  let x = 0, i = 1, drift = 0;
  while (x < w - 12) {
    x = Math.min(w - 6, x + 6 + 11 * rnd(i, seed));
    drift = drift * 0.72 + (rnd(i * 3, seed) - 0.5) * amp * 1.1;
    pts.push([f(x), f(drift + (i % 2 ? 1 : -1) * amp * (0.22 + 0.5 * rnd(i * 7, seed)))]);
    i++;
  }
  pts.push([w, f((rnd(99, seed) - 0.5) * amp)]);
  return pts;
}
/** The same edge moved up, its lowest point at `to`, so that it stays clear of the line below it. */
export const clear = (pts, to = 3) => { const low = Math.max(...pts.slice(2, -2).map((p) => p[1])); return pts.map(([x, y]) => [x, f(Math.min(to, y - low + to))]); };
const L = (pts, dy = 0) => pts.map(([x, y]) => `${x} ${f(y + dy)}`).join("L");

/** One panel. `lines`: three lines of the log ("" leaves a line out, null draws a ruled stroke), or
 *  { more: "2,865 lines" } where the strip is cut short with three dots. `rag`: its torn lower edge. */
function panel(lines, i, n, { id, w, holes, marks, torn }) {
  const { line, h, tx } = P, at = (k) => k * line + line * 0.69;
  const body = Array.isArray(lines)
    ? lines.map((t, k) => {
        if (t === "") return "";
        if (t === null) return `<path class="wr" d="M${tx} ${f(at(k) - 8)}h${f((w - 2 * tx) * (0.62 + 0.38 * rnd(i * 3 + k, 5)))}"/>`;
        const on = marks?.[t];
        return `<g class="ln${on ? ` ${on}` : ""}" id="${id}-p${i}l${k}"><rect class="bd" x="30" y="${f(k * line + 2)}" width="${w - 60}" height="${line - 4}" rx="4"/><text x="${tx}" y="${f(at(k))}">${esc(t)}</text></g>`;
      }).join("")
    : `<g class="dots"><circle cx="${w / 2}" cy="${h / 2 - 35}" r="3.4"/><circle cx="${w / 2}" cy="${h / 2 - 19}" r="3.4"/><circle cx="${w / 2}" cy="${h / 2 - 3}" r="3.4"/></g>${lines.more ? `<text class="more" x="${w / 2}" y="${h / 2 + 28}" text-anchor="middle">${esc(lines.more)}</text>` : ""}`;
  const hole = holes ? Array.from({ length: 6 }, (_, k) => `<circle class="ho" cx="15" cy="${9 + k * 18}" r="4.2"/><circle class="ho" cx="${w - 15}" cy="${9 + k * 18}" r="4.2"/>`).join("") : "";
  const low = torn ? `M0 -0.5H${w}V${f(h + torn[torn.length - 1][1])}L${L([...torn].reverse(), h)}Z` : `M0 -0.5H${w}V${h + 0.5}H0Z`;
  return `<g class="pn" transform="translate(0 ${i * h})"><path class="pp" d="${low}"/>${hole}${body}<path class="sh" d="${low}"/><path class="sd" d="M0 0V${torn ? f(h + torn[0][1]) : h}M${w} 0V${torn ? f(h + torn[torn.length - 1][1]) : h}"/>${i ? `<path class="cr" d="M4 0H${w - 4}"/><path class="fd" d="M0 0H${w}"/>` : `<path class="en" d="M0 0H${w}"/>`}${i === n - 1 ? (torn ? `<path class="rag" d="M${L(torn, h)}"/>` : `<path class="en" d="M0 ${h}H${w}"/>`) : ""}</g>`;
}

/** The whole strip, its top left corner at (x, y). PAGE.lay(#id, p) folds it: p 0 open, 1 folded.
 *  Move #id-m (it sits inside the placing group, so x and y are in strip units). */
export function strip({ id, x, y, s = 1, panels, w = P.w, holes = true, marks = {}, torn = null, cls = "" }) {
  const n = panels.length;
  return `<g transform="translate(${f(x)} ${f(y)})${s === 1 ? "" : ` scale(${s})`}"><g class="paper ${cls}" id="${id}-m"><g class="strip" id="${id}" data-h="${P.h}" data-w="${w}">${panels.map((l, i) => panel(l, i, n, { id, w, holes, marks, torn: torn && i === n - 1 ? torn : null })).join("")}</g></g></g>`;
}

/** What is left after the tear: one short piece, its top edge torn. (x, y) is where the crease was. */
export function stub({ id, x, y, s = 1, lines, w = P.w, holes = true, marks = {}, edge = rag(w), cls = "" }) {
  const { h } = P, d = `M${L(edge)}V${h}H0Z`;
  const inner = panel(lines, 0, 2, { id, w, holes, marks, torn: null })
    .replace(/<path class="pp"[^>]*\/>/, `<path class="pp" d="${d}"/>`)
    .replace(/<path class="sh"[^>]*\/>/, "")
    .replace(/<path class="sd"[^>]*\/>/, `<path class="sd" d="M0 ${edge[0][1]}V${h}M${w} ${edge[edge.length - 1][1]}V${h}"/>`)
    .replace(/<path class="en"[^>]*\/>/, `<path class="en" d="M0 ${h}H${w}"/><path class="rag" d="M${L(edge)}"/><path class="rim" d="M${L(edge.slice(1, -1).map(([a, b], i) => [a, b + 3.5 + 2.5 * rnd(i, 8)]))}"/>`);
  return `<g transform="translate(${f(x)} ${f(y)})${s === 1 ? "" : ` scale(${s})`}"><g class="paper ${cls}" id="${id}-m"><g class="strip" id="${id}" data-h="${h}" data-w="${w}">${inner}</g></g></g>`;
}

/** A strip that stays folded: a stack of fan-fold paper, (x, y) its lower left corner, h its exact
 *  height. It has the folded strip's own lean. Move or squeeze #id, which sits at that corner. */
export function pack({ id, x, y, w = P.w, h, s = 1, cls = "", tag = "" }) {
  const a = Math.acos(FOLDED), dx = 0.27 * P.h * Math.sin(a) * s, up = P.h * Math.cos(a) + 0.1 * P.h * Math.sin(a), lo = P.h * Math.cos(a) - 0.1 * P.h * Math.sin(a);
  const n = Math.max(1, Math.round(h / ((up + lo) * s))), q = h / (n * (up + lo)), W = w * s;
  let Y = -h, out = "";
  for (let i = 0; i < n; i++) {
    const a1 = Y + up * q, b1 = a1 + lo * q;
    out += `<path class="pp" d="M0 ${f(Y)}L${f(dx)} ${f(a1)}H${f(dx + W)}L${f(W)} ${f(Y)}Z"/><path class="pp dk" d="M${f(dx)} ${f(a1)}L0 ${f(b1)}H${f(W)}L${f(dx + W)} ${f(a1)}Z"/><path class="sd" d="M0 ${f(Y)}L${f(dx)} ${f(a1)}L0 ${f(b1)}M${f(W)} ${f(Y)}L${f(dx + W)} ${f(a1)}L${f(W)} ${f(b1)}"/><path class="fo" d="M${f(dx)} ${f(a1)}H${f(dx + W)}M0 ${f(b1)}H${f(W)}"/>`;
    Y = b1;
  }
  return `<g transform="translate(${f(x)} ${f(y)})"><g class="paper ${cls}" id="${id}"><g class="strip">${out}<path class="en" d="M0 ${f(-h)}H${f(W)}"/></g>${tag}</g></g>`;
}

/** The place a strip used to fill: a dashed outline of n panels. */
export const ghost = ({ id, x, y, s = 1, n, w = P.w, h = P.h * n }) => `<rect class="ghost" id="${id}" x="${f(x)}" y="${f(y)}" width="${f(w * s)}" height="${f(h * s)}" rx="3"/>`;

/** The line's end and the space, which have no letter of their own: drawn, at (x, y), size z. */
export const mark = (c, x, y, z) => c === "\n"
  ? `<path class="nl" d="M${f(x + z * 0.26)} ${f(y - z * 0.3)}v${f(z * 0.3)}h${f(-z * 0.5)}m${f(z * 0.17)} ${f(-z * 0.17)}l${f(-z * 0.17)} ${f(z * 0.17)}l${f(z * 0.17)} ${f(z * 0.17)}"/>`
  : `<path class="nl" d="M${f(x - z * 0.2)} ${f(y + z * 0.12)}v${f(z * 0.12)}h${f(z * 0.4)}v${f(-z * 0.12)}"/>`;

/** A line of the log letter by letter, one cell each, the first cell's corner at (x, y). Cell i is
 *  #<id>-c<i>, its letter #<id>-t<i>. `cls(i)` adds classes; `over`: a lit copy laid over another row. */
export function cells({ id, x, y, text, w = 80, h = w, z = w * 0.6, gap = 0, cls = () => "", over = false }) {
  return `<g class="cells" id="${id}-cells">${[...text].map((c, i) => {
    const X = x + i * (w + gap), cx = X + w / 2, cy = y + h / 2;
    const t = c === "\n" || c === " " ? mark(c, cx, cy, z) : `<text${over ? " data-layout-allow-overlap" : ""} x="${f(cx)}" y="${f(cy + z * 0.35)}" text-anchor="middle" font-size="${f(z)}">${esc(c)}</text>`;
    return `<g class="cell ${cls(i)}" id="${id}-c${i}"><rect x="${f(X)}" y="${f(y)}" width="${w}" height="${h}"/><g class="lt" id="${id}-t${i}">${t}</g></g>`;
  }).join("")}</g>`;
}
export const cellsCss = (sc) => `
${sc} .cell rect { fill: var(--surface); stroke: var(--ink2); stroke-width: 1.5; }
${sc} .cell text { font-weight: 500; }
${sc} .cell .nl { stroke: var(--muted); stroke-width: 2.4; }
`;

/** The bits of a letter, as the file holds it (plain ASCII, highest first). */
export const bitsOf = (c) => c.charCodeAt(0).toString(2).padStart(8, "0");

// ---------------------------------------------------------------- what runs in the page
const PAGE = `
  // a scene's own clock: draw(t) paints the moment t seconds after the scene began
  const clock = (draw) => { const o = { t: 0 }; draw(0); tl.fromTo(o, { t: 0 }, { t: T, duration: T, ease: "none", onUpdate: () => draw(o.t) }, S); };
  const ramp = (t, a, b) => { const x = Math.max(0, Math.min(1, (t - a) / (b - a))); return x * x * (3 - 2 * x); };
  const out = (t, a, b) => { const x = Math.max(0, Math.min(1, (t - a) / (b - a))); return 1 - Math.pow(1 - x, 3); };
  const back = (t, a, b, k = 1.2) => { const x = Math.max(0, Math.min(1, (t - a) / (b - a))) - 1; return 1 + (k + 1) * x * x * x + k * x * x; };
  // fold the strip: every panel leans by p, in turn away and back. from: the edge that stays put
  const lay = (g, ps, from = "bottom") => {
    const pn = g.__pn || (g.__pn = Array.from(g.children)), h = +g.dataset.h, each = typeof ps === "function";
    const key = each ? pn.map((_, i) => ps(i).toFixed(4)).join() : ps.toFixed(4);
    if (g.__key === key + from) return;
    g.__key = key + from;
    let x = 0, y = 0;
    const at = pn.map((_, i) => {
      const p = each ? ps(i) : ps, a = p * ${f(Math.acos(FOLDED) * 1000) / 1000}, d = i % 2 ? -1 : 1, dx = d * 0.27 * h * Math.sin(a), dy = h * Math.cos(a) + d * 0.1 * h * Math.sin(a), q = [x, y, dx / h, dy / h, p];
      x += dx; y += dy;
      return q;
    });
    const off = from === "bottom" ? pn.length * h - y : from === "middle" ? (pn.length * h - y) / 2 : 0;
    pn.forEach((e, i) => {
      const [X, Y, kx, ky, p] = at[i], c = e.__c || (e.__c = { sh: e.querySelector(".sh"), cr: e.querySelector(".cr"), fd: e.querySelector(".fd") });
      e.setAttribute("transform", "matrix(1 0 " + kx.toFixed(4) + " " + Math.max(0.0001, ky).toFixed(4) + " " + X.toFixed(2) + " " + (Y + off).toFixed(2) + ")");
      const q = Math.min(1, Math.abs(p) * 1.6);
      if (c.sh) c.sh.style.opacity = (i % 2 ? 0.17 * q : 0.03 * q).toFixed(3);
      if (c.cr) c.cr.style.opacity = (0.75 * (1 - q)).toFixed(3);
      if (c.fd) c.fd.style.opacity = q.toFixed(3);
    });
  };
`;
/** A scene's motion with the paper's own moves in front of it. */
export function motion(fn) {
  const src = fn.toString().trim().replace(/^(async\s+)?(?!function\b)([\w$]+)\s*\(/, "function $2(");
  const g = function () {};
  g.toString = () => `function (tl, S, T, k, seg, el) {${PAGE}  const $ = (s) => el.querySelector(s), w = (x, n) => k.word(seg, x, n);\n  return (${src})($, w);\n}`;
  return g;
}
