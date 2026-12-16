// What the scenes share: the tower (always in the same place), the word card, the paper strip,
// and the small moves. Everything is in screen coordinates (see assets/plates/src/tower-geo.mjs).

import { MOUNT, box, yd, ROOM, SIGN, STRIP, T as TOWER } from "../../assets/plates/src/tower-geo.mjs";
export { MOUNT, box, yd, ROOM, SIGN, STRIP, TOWER };

export const r1 = (v) => Math.round(v * 10) / 10;

/** Strokes of an inline drawing need pathLength, as the plates' do. */
export const ink = (...items) => items.flat(9).join("").replace(/<(path|line|circle|ellipse|rect|polyline)\b(?![^>]*pathLength)/g, '<$1 pathLength="100"');
export const ov = (id, ...items) => `<svg class="ov" id="${id}" viewBox="0 0 1920 1080" width="1920" height="1080" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${ink(items)}</svg>`;

/** Styles for everything below, scoped to a scene. */
export const worldCss = (s) => `
${s} .pl { position: absolute; ${box(MOUNT)}; }
${s} .pl .solid { fill: var(--bg); }
${s} .pl .light { fill: var(--link); }
${s} .pl .K { color: var(--ink); }
${s} .tw .L-main > * { stroke-width: 2; }
${s} .tw .pt { stroke-width: 1.7; stroke: var(--ink); }
${s} .tw .thin { stroke-width: 1.5; }
${s} .tw .K-light { opacity: 0; }
${s} .tw.lit .K-light { opacity: 1; }
${s} .sign { position: absolute; left: ${SIGN.x}px; top: ${SIGN.y}px; width: ${SIGN.w}px; height: ${SIGN.h}px; display: grid; place-items: center; font: var(--display-w) 78px/1 var(--display); color: var(--ink); }
${s} .sign b { font-weight: inherit; grid-area: 1 / 1; line-height: 1; transform: translateY(1px); }
${s} .ov { position: absolute; left: 0; top: 0; overflow: visible; color: var(--ink); }
${s} .ov path, ${s} .ov line, ${s} .ov circle, ${s} .ov rect, ${s} .ov ellipse { stroke-dasharray: 100 110; }
${s} .ov .dash { stroke-dasharray: none; }
${s} .ov .a { stroke: var(--link); }
${s} .ov .c { stroke: var(--con); stroke-width: 1.4; }
${s} .ov .f { fill: var(--surface); }
${s} .ov .g { fill: var(--bg); }
${s} .ov .blk { fill: currentColor; stroke: none; }
${s} .strip { position: absolute; height: ${STRIP.h}px; background: var(--surface); border: 2px solid var(--ink); border-left: 0; box-shadow: 0 14px 22px -14px rgba(28,27,24,.45); display: flex; align-items: center; white-space: nowrap; font: 500 27px/1 "JetBrains Mono", monospace; letter-spacing: .2px; color: var(--ink); }
${s} .cd { position: absolute; background: var(--surface); border: calc(var(--w) * .0085 + 1.1px) solid var(--ink); border-radius: calc(var(--w) * .04); box-shadow: 0 2px 4px rgba(28,27,24,.14), 0 18px 30px -14px rgba(28,27,24,.5); color: var(--ink); }
${s} .cd.sp { border-color: var(--link); color: var(--link); }
${s} .cd span { position: absolute; left: 0; right: 0; top: 1%; height: 60%; display: grid; place-items: center; font: var(--display-w) calc(var(--w) * .31)/1 var(--display); white-space: nowrap; }
${s} .cd svg { position: absolute; left: 12%; width: 76%; bottom: 7%; height: 28%; overflow: visible; fill: none; stroke: currentColor; stroke-linecap: round; }
${s} .lab { position: absolute; font: 500 19px/1.3 "JetBrains Mono", monospace; letter-spacing: 2.6px; color: var(--muted); white-space: nowrap; }
${s} .lab.k { color: var(--ink2); }
${s} .it { position: absolute; font: italic var(--serif-w) 32px/1.24 var(--serif); color: var(--ink2); white-space: nowrap; }
${s} .dis { position: absolute; font: var(--display-w) 64px/1 var(--display); color: var(--ink); white-space: nowrap; }
${s} .blue { color: var(--link); }
${s} .r { text-align: right; }
${s} .m { text-align: center; }
`;

/** The tower, cut open (or its closed front), with the answer on its sign. */
export const tower = (ctx, { id, cls = "", plate = "tower", sign = "8", style = "" } = {}) =>
  `<div class="pl tw ${cls}" id="${id}" style="${style}">${ctx.plate(plate)}</div><div class="sign" id="${id}-sign">${[].concat(sign).map((s, i) => `<b id="${id}-n${i}" data-layout-allow-overlap>${s}</b>`).join("")}</div>`;

// Which way each of the twelve dials leans, word by word. An example: the real patterns are
// thousands of numbers long.
export const PAT = {
  spider: [-38, 52, -14, 64, -58, 22, 46, -26, 60, -48, 12, -62],
  legs: [24, -56, 40, -18, 8, -44, -62, 30, -10, 54, -36, 16],
  eight: [58, 10, -50, 34, 46, -20, 14, -60, 28, -6, 62, -40],
  ant: [-12, 36, 60, -54, 20, 48, -34, 62, -46, 8, -24, 50],
  web: [42, -22, 10, 56, -44, 62, -8, 34, -58, 18, 48, -30],
  silk: [-60, 18, 44, -36, 62, -10, 28, -50, 12, -64, 38, 6],
  rain: [16, 60, -42, 26, -62, 34, -20, 54, 8, -34, -56, 46],
};
/** Twelve small dials, two rows of six, each a ring with a pointer, in a 228x58 box. */
export const pattern = (a, cls = "") => a.map((v, i) => {
  const x = 14 + (i % 6) * 40, y = 14 + Math.floor(i / 6) * 30, t = (v * Math.PI) / 180;
  return `<circle class="${cls}" cx="${x}" cy="${y}" r="11" stroke-width="1.8"/><path class="${cls}" d="M${x},${y}L${r1(x + 8.6 * Math.sin(t))},${r1(y - 8.6 * Math.cos(t))}" stroke-width="3.4"/>`;
}).join("");

/** A word card. The same drawing at every size (300 by 176); SPIDER is the only blue one. */
export const CARD = 176 / 300;
export const card = ({ id, x, y, w, word, cls = "", style = "" }) => {
  const h = r1(w * CARD), p = PAT[word];
  return `<div class="cd ${word === "spider" ? "sp" : ""} ${cls}" id="${id}" style="left:${r1(x)}px;top:${r1(y)}px;width:${r1(w)}px;height:${h}px;--w:${r1(w)}px;${style}" data-layout-allow-overlap><span data-layout-allow-overlap>${word ?? ""}</span>${p ? `<svg viewBox="0 0 228 58" preserveAspectRatio="xMidYMax meet">${pattern(p)}</svg>` : ""}</div>`;
};

// ---------------------------------------------------------------- what runs in the page
const moves = function (tl, S, T, k, seg, el) {
  const SH = "path,line,circle,ellipse,rect,polyline";
  const $ = (s) => el.querySelector(s);
  const $$ = (s) => (typeof s === "string" ? Array.from(el.querySelectorAll(s)) : [].concat(s));
  const w = (x, n) => k.word(seg, x, n);
  // a pivot has to be known to both ends of a move
  const org = (o) => (o.svgOrigin ? { svgOrigin: o.svgOrigin } : o.transformOrigin ? { transformOrigin: o.transformOrigin } : {});
  const strokes = (s) => $$(s).flatMap((e) => (e.matches(SH) ? [e] : Array.from(e.querySelectorAll(SH)))).filter((e) => e.getAttribute("stroke") !== "none");
  return {
    $, $$, w, strokes,
    end: seg.voStart + (seg.vo ? seg.vo.duration : 0),
    draw: (s, at, dur = 0.7, spread = 0.35, ease) => k.draw(strokes(s), at, dur, spread, ease),
    // a first move (it sets the state before it), and a later move of the same thing
    to: (s, a, b, at, dur = 0.6, ease = "power3.out", o = {}) => tl.fromTo($$(s), { ...a, ...org(o) }, { ...b, duration: dur, ease, ...o }, at),
    then: (s, a, b, at, dur = 0.6, ease = "power3.out", o = {}) => tl.fromTo($$(s), { ...a, ...org(o) }, { ...b, duration: dur, ease, immediateRender: false, ...o }, at),
    show: (s, at, dur = 0.35, stagger = 0) => tl.fromTo($$(s), { opacity: 0 }, { opacity: 1, duration: dur, ease: "none", stagger }, at),
    hide: (s, at, dur = 0.35, stagger = 0) => tl.fromTo($$(s), { opacity: 1 }, { opacity: 0, duration: dur, ease: "none", stagger, immediateRender: false }, at),
    // a scene's own clock: paint(t) draws the moment t seconds after the scene began
    clock: (paint) => { const o = { t: 0 }; paint(0); tl.fromTo(o, { t: 0 }, { t: T, duration: T, ease: "none", onUpdate: () => paint(o.t) }, S); },
    ramp: (t, a, b) => { const x = Math.max(0, Math.min(1, (t - a) / (b - a))); return x * x * (3 - 2 * x); },
  };
};
/** motion: act((a, tl, S, T, k, seg, el) => { ... }). The engine turns motion into text that
 *  runs alone, so the moves travel with it as text. */
export const act = (fn) => ({ toString: () => `(tl, S, T, k, seg, el) => (${fn})((${moves})(tl, S, T, k, seg, el), tl, S, T, k, seg, el)` });
