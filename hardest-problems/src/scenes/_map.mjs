// The map in a scene: the plate, every dot that has landed so far, the ten marks, their names.
// Positions come from assets/plates/src/map-geo.mjs, so nothing moves between frames.
//
// A dot that waits is a ring. A dot whose if is gone is full (and a light at night). A mark is a
// ring (open), half full (Yang-Mills), a ring with a core (Navier-Stokes: apparently settled) or
// full (its proof is checked).
//
//   mapHtml(ctx, "07", { dots: ["collatz", "twin"], lit: false, names: {...}, batches: {...} })
//   mapCss("#s07")
//   motion: withMap(function (tl, S, T, k, seg, el, M) { ... M.land("twin", at, dur) ... })
import { COUNT, DOT_R, MARKS, MARK_R, ORDER, SETS, SEVEN, dots, radius } from "../../assets/plates/src/map-geo.mjs";

export const PL = { s: 0.9, x: 240, y: 114, w: 1440, h: 900 };
/** The transform that puts plate point (px, py) at screen (sx, sy) at `z` times the plate's 0.9. */
export const view = (px, py, sx, sy, z = 1) => ({ x: +(sx - PL.x - px * PL.s * z).toFixed(1), y: +(sy - PL.y - py * PL.s * z).toFixed(1), scale: z });
/** Screen position of plate point (px, py) under a view. */
export const at = (v, px, py) => [PL.x + v.x + px * PL.s * v.scale, PL.y + v.y + py * PL.s * v.scale];

const f = (n) => Math.round(n * 10) / 10;
const pt = ([x, y]) => `M${f(x)} ${f(y)}h0`;
/** Split a run of dots into `n` groups that land one after another, from the middle out. */
const split = (list, n) => Array.from({ length: n }, (_, b) => list.filter((_, i) => Math.floor((i * n) / list.length) === b)).filter((l) => l.length);

/** The groups in which one problem's dots land: one dot each for a small cluster. */
export function landing(k, batches, jitter = 3) {
  const all = dots(k), n = batches ?? (all.length < 100 ? all.length : Math.round(all.length / 9));
  // within a small window the order is shuffled, so that a big cluster rains rather than winds
  const order = all.map((p, i) => [i + ((Math.sin(i * 127.1) * 43758.5453) % 1) * jitter * Math.max(1, all.length / n), p]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  return split(order, n);
}
/** One problem's dots. */
function cluster(k, { batches, lit }) {
  const all = dots(k);
  const ring = landing(k, batches).map((l) => { const d = l.map(pt).join(""); return `<g class="b"><path class="o" d="${d}"/><path class="i" d="${d}"/></g>`; }).join("");
  let out = `<g class="D D-${k}">${ring}</g>`;
  if (lit) {
    const { own, wide } = SETS[k];
    const part = (name, from, to) => (to > from ? `<g class="L L-${k}-${name}">${split(all.slice(from, to), Math.max(1, Math.round((to - from) / 12))).map((l) => { const d = l.map(pt).join(""); return `<g class="lg"><path class="gl" d="${d}"/><path class="l" d="${d}"/></g>`; }).join("")}</g>` : "");
    out += part("own", 0, own) + part("wide", own, own + wide);
  }
  return out;
}
/** A mark: ring, with a half, a core and a full state that a scene can fade in. */
function mark(k) {
  const { x, y } = MARKS[k], r = MARK_R;
  return `<g class="M M-${k}"><circle class="wave" cx="${x}" cy="${y}" r="${r + 6.5}"/><circle class="halo" cx="${x}" cy="${y}" r="${r + 6.5}"/><circle class="ring" cx="${x}" cy="${y}" r="${r}"/><path class="half" d="M${x} ${y - r}a${r} ${r} 0 0 0 0 ${2 * r}z"/><circle class="full" cx="${x}" cy="${y}" r="${r}"/><circle class="core" cx="${x}" cy="${y}" r="${r * 0.52}"/></g>`;
}
// The sheet runs on under a mask where a column, the HUD or the caption stands. The gate does not
// see masks, so the place names carry its mark for a meant overlap.
export function mapHtml(ctx, id, { dots: list = [], lit = false, marks = ORDER, names = {}, batches = {}, seven = false, extra = "", over = "", views = {} } = {}) {
  const label = ([k, o]) => { const m = MARKS[k], [dx, dy] = o.at; return `<text class="N N-${k}" x="${m.x + dx}" y="${m.y + dy}" text-anchor="${o.anchor ?? "middle"}" font-size="${o.size ?? 24}">${ctx.esc(o.text ?? m.name)}</text>${o.count ? `<text class="C C-${k}" style="font: var(--display-w) ${o.countSize ?? 48}px/1 var(--display)" x="${m.x + o.count[0]}" y="${m.y + o.count[1]}" text-anchor="${o.anchor ?? "middle"}">${COUNT[k]}</text>` : ""}`; };
  return `<div class="mapbox" data-layout-allow-overflow><div class="mapw" id="s${id}-map" data-views='${JSON.stringify(views)}'>${ctx.plate("map").replace(/<text /g, "<text data-layout-allow-overlap ")}${over}
<svg class="dots" viewBox="0 0 1600 1000">${list.map((k) => cluster(k, { batches: batches[k], lit })).join("")}${marks.map(mark).join("")}${seven ? `<g class="V"><path class="vo" d="${pt([SEVEN.x, SEVEN.y])}"/><path class="vi" d="${pt([SEVEN.x, SEVEN.y])}"/><path class="vl" d="${pt([SEVEN.x, SEVEN.y])}"/></g>` : ""}${Object.entries(names).map(label).join("")}${extra}</svg></div></div>`;
}
/** The sheet ends just inside the frame line. `right: [a, b]` fades it out from x = a to x = b
 *  instead, to leave room for a column; `left: [a, b]` fades it in, and `bottom: [a, b]` ends it higher than the caption asks for. */
export const mapCss = (s, { right = [1824, 1874], left = [46, 96], bottom = [842, 888] } = {}) => {
  const down = `linear-gradient(180deg, transparent 178px, #000 230px, #000 ${bottom[0]}px, transparent ${bottom[1]}px)`, side = `, linear-gradient(90deg, transparent ${left[0]}px, #000 ${left[1]}px, #000 ${right[0]}px, transparent ${right[1]}px)`;
  return `
/* the sheet fades out before the HUD and the caption, however near the camera is */
${s} .mapbox { position: absolute; inset: 0; mask-image: ${down}${side}; mask-composite: intersect; }
${s} .mapw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; transform-origin: 0 0; }
${s} .mapw .plate-svg, ${s} .mapw .dots { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
${s} .plate-map .L-main { color: color-mix(in oklab, var(--ink) 78%, var(--bg)); }
${s} .plate-map .L-det { color: color-mix(in oklab, var(--ink2) 62%, var(--bg)); }
${s} .plate-map .K-names { color: var(--ink2); }
${s} .plate-map .K-names text { stroke: var(--bg); stroke-width: 8px; stroke-linejoin: round; paint-order: stroke; stroke-dasharray: none; }
${s} .dots { fill: none; stroke-linecap: round; stroke-linejoin: round; }
${s} .dots .o { stroke: var(--ink); stroke-width: ${2 * DOT_R}; }
${s} .dots .i { stroke: var(--bg); stroke-width: ${2 * DOT_R - 2.7}; }
${s} .dots .l { stroke: var(--link); stroke-width: ${2 * DOT_R + 0.4}; }
${s} .dots .gl { stroke: var(--link); stroke-width: ${(6 * DOT_R).toFixed(1)}; opacity: 0.13; }
${s} .dots .wave { fill: none; stroke: var(--link); stroke-width: 2.6; vector-effect: non-scaling-stroke; opacity: 0; }
${s} .dots .halo { fill: var(--bg); stroke: var(--ink); stroke-width: 1.2; }
${s} .dots .ring { fill: var(--bg); stroke: var(--ink); stroke-width: 3; }
${s} .dots .half, ${s} .dots .full, ${s} .dots .core { fill: var(--link); opacity: 0; }
${s} .dots .vo { stroke: var(--link); stroke-width: 17; }
${s} .dots .vi { stroke: var(--bg); stroke-width: 10.5; }
${s} .dots .vl { stroke: var(--link); stroke-width: 17; opacity: 0; }
${s} .dots text { font-family: var(--serif); font-weight: var(--serif-w); font-style: italic; fill: var(--ink); stroke: var(--bg); stroke-width: 7px; stroke-linejoin: round; paint-order: stroke; }
`;
};
/** Motion helpers for the map, pasted in front of a scene's own motion (which runs as text). */
function kit(tl, S, T, k, seg, el) {
  const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
  return {
    /** Draw the chart on in `dur` seconds. */
    chart(at, dur, names = true) { k.drawPlate($(".plate-map"), at, dur, { lbl: 0.2, mainSpread: 0.5, detSpread: 0.6 }); tl.fromTo($(".K-names"), { opacity: 0 }, { opacity: names ? 1 : 0, duration: 0.5, ease: "none" }, at + dur * 0.3); },
    /** The whole sheet comes back as it was. */
    show(at, dur = 0.35) { tl.fromTo($(".mapw"), { opacity: 0 }, { opacity: 1, duration: dur, ease: "none" }, at); },
    /** Dots of one problem land, one group after another. */
    land(key, at, dur, from = 0) { const g = $$(`.D-${key} .b`).slice(from); const n = Math.max(1, g.length - 1), d = Math.max(0, dur - 0.14); tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: 0.14, ease: "none", stagger: (i) => d * (1 - Math.cbrt(1 - i / n)) }, at); }, // in step with the counters, which ease out
    /** Lights go on. */
    light(key, part, at, dur) { const g = $$(`.L-${key}-${part} .lg`); tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: Math.max(0, dur - 0.3) / Math.max(1, g.length - 1) }, at); },
    /** A mark arrives. */
    mark(key, at) { tl.fromTo($(`.M-${key}`), { opacity: 0, scale: 0.4, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.45, ease: "back.out(2)" }, at); },
    /** A mark becomes "half", "core" or "full". */
    state(key, what, at) { tl.fromTo($(`.M-${key} .${what}`), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, at); },
    /** A mark beats once: an open ring runs out from it, so that no dot is ever covered. */
    beat(key, at, to = 1.5) { tl.fromTo($(`.M-${key} .wave`), { scale: 1, opacity: 1, transformOrigin: "50% 50%" }, { scale: to + 0.6, opacity: 0, duration: 0.9, ease: "power1.out", immediateRender: false }, at); },
    name(key, at, dur = 0.4) { tl.fromTo($$(`.N-${key}, .C-${key}`), { opacity: 0 }, { opacity: 1, duration: dur, ease: "none" }, at); },
    /** Move the sheet from one view to another (views are made in the module, passed in data-*). */
    view(from, to, at, dur, ease = "power2.inOut") { tl.fromTo($(".mapw"), { ...from }, { ...to, duration: dur, ease, immediateRender: at <= S + 0.01 }, at); },
    /** The views a scene listed in mapHtml({ views }). */
    v: JSON.parse($(".mapw").dataset.views),
    $, $$,
  };
}
/** A scene's motion with the map kit as its seventh argument. */
export function withMap(fn) {
  const m = () => {};
  m.toString = () => `function (tl, S, T, k, seg, el) { const M = (${kit.toString()})(tl, S, T, k, seg, el); return (${fn.toString()})(tl, S, T, k, seg, el, M); }`;
  return m;
}
export { COUNT, MARKS, ORDER, SETS, SEVEN, radius };
