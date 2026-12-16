// The two meters, as frames 01, 15 and 18 show them: the plate "wall" mounted one to one, and the
// parts that move. The left meter counts what the four tries of this film's job used (lab/out.txt
// and tries.py: 152,225 tokens read, 2,469 written, 14.03 cents). It starts with the film and
// reaches its total when frame 15 says "in".
//
// mini() is the same wall for the frames in between, at the top of the screen beside the counter.

import { M1, M2, R, FACE, PIPE, OPEN, REG, CENT, DIAL, DISC } from "../../assets/plates/src/wall-geo.mjs";
import { rand, r1 } from "../../assets/plates/src/lib.mjs";
import { pl } from "./_motion.mjs";

export { M1, M2, R, PIPE };
export const USED = { read: 152225, wrote: 2469, all: 154694, cents: 14.03 };
export const WG = { USED, M1, M2, DIAL, DISC, LOOP: 420 };

// The words in the pipe: strokes of the length of words, the same 420 px again and again.
const words = () => {
  const one = [];
  let x = 4, i = 0;
  while (x < WG.LOOP - 14) { const w = Math.min(WG.LOOP - 10 - x, 9 + 34 * rand(i++, 4)); one.push([x, w]); x += w + 11; }
  let d = "";
  for (let o = PIPE.x0 - WG.LOOP; o < PIPE.x1; o += WG.LOOP) for (const [a, w] of one) d += `M${r1(o + a)},${(PIPE.a + PIPE.b) / 2}h${r1(w)}`;
  return d;
};

export const wallCss = (sc) => `
${sc} .wv { position: absolute; inset: 0; -webkit-mask-image: linear-gradient(90deg, transparent 44px, #000 150px, #000 1770px, transparent 1876px); mask-image: linear-gradient(90deg, transparent 44px, #000 150px, #000 1770px, transparent 1876px); }
${sc} .wl { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; transform-origin: 0 0; }
${sc} .wp { position: absolute; left: 0; top: 0; width: 1600px; height: 1000px; }
${sc} .plate-wall .K { color: var(--ink); }
${sc} .plate-wall .K .solid { fill: var(--bg); }
${sc} .plate-wall .K .dial { fill: var(--surface); }
${sc} .plate-wall .K-grain { color: color-mix(in oklab, var(--ink) 30%, transparent); }
${sc} .plate-wall .K-m1d, ${sc} .plate-wall .K-stubs, ${sc} .plate-wall .K-bracket { color: var(--ink2); }
${sc} .plate-wall .K-ring, ${sc} .plate-wall .K-m2, ${sc} .plate-wall .K-m2d { color: var(--link); }
${sc} .live { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
${sc} .live .flow { stroke: var(--ink2); stroke-width: 5; stroke-linecap: round; fill: none; }
${sc} .live .rim { stroke: var(--ink2); stroke-width: 1.4; fill: none; }
${sc} .live .rim .mk { stroke: var(--ink); stroke-width: 10; }
${sc} .live .hand { stroke: var(--ink); stroke-width: 3; stroke-linecap: round; fill: none; }
${sc} .live .hub { fill: var(--ink); }
${sc} .live text { font-family: "JetBrains Mono", monospace; fill: var(--ink); text-anchor: middle; }
${sc} .live .fg { font-weight: 600; font-size: 41px; font-variant-numeric: tabular-nums; }
${sc} .live .ct { font-weight: 600; font-size: 22px; }
${sc} .live .nm { font-weight: 500; font-size: 17px; letter-spacing: 2px; }
${sc} .live .sm { font-weight: 500; font-size: 13.5px; letter-spacing: 1.6px; fill: var(--ink2); }
${sc} .live .two text { fill: var(--link); }
${sc} .live .two .big { font-family: var(--display); font-weight: var(--display-w); font-size: 184px; }
`;

/** A name under each place. */
export const underCss = (sc) => `
${sc} .un { position: absolute; top: 694px; width: 520px; text-align: center; white-space: nowrap; }
${sc} .un b { display: block; font: var(--display-w) 58px/1 var(--display); color: var(--ink); }
${sc} .un i { display: block; margin-top: 12px; font: italic var(--serif-w) 30px/1 var(--serif); color: var(--ink2); }
${sc} .un.r b, ${sc} .un.r i { color: var(--link); }`;
export const under = (p, [a, b], [c, d]) => `<div class="un l" id="${p}-u1" style="left:${M1.x - 260}px"><b>${a}</b><i>${b}</i></div><div class="un r" id="${p}-u2" style="left:${M2.x - 260}px"><b>${c}</b><i>${d}</i></div>`;

/** The wall. p: id prefix. ids: p-wl the camera, p-live all that moves, p-two the second meter's face. */
export const wall = (ctx, p) => {
  const x = M1.x, y = M1.y, u = M2.x;
  const rim = Array.from({ length: 24 }, (_, i) => `M${r1(x + DISC.x - 14 + i * 8)},${y + DISC.y + 2}v${DISC.h - 4}`).join("");
  const hand = (id, s) => `<g id="${p}-${id}"><path class="hand" d="M${x + s * DIAL.x},${y + DIAL.y + 8}V${y + DIAL.y - 27}"/></g><circle class="hub" cx="${x + s * DIAL.x}" cy="${y + DIAL.y}" r="4.6"/>`;
  return `<div class="wv" id="${p}-wv"><div class="wl" id="${p}-wl"><div class="wp">${ctx.plate("wall")}</div>
<svg class="live" id="${p}-live" viewBox="0 0 1920 1080"><defs><clipPath id="${p}-pc">${OPEN.map(([a, b]) => `<rect x="${a}" y="${PIPE.a + 3}" width="${b - a}" height="${PIPE.b - PIPE.a - 6}"/>`).join("")}</clipPath><clipPath id="${p}-dc"><rect x="${x + DISC.x + 3}" y="${y + DISC.y}" width="${DISC.w - 6}" height="${DISC.h}" rx="6"/></clipPath></defs>
<g clip-path="url(#${p}-pc)"><path class="flow" id="${p}-flow" d="${words()}"/></g>
<g id="${p}-one"><text class="nm" x="${x}" y="${y - 104}">WHAT AI USES</text>
${Array.from({ length: 6 }, (_, i) => `<text class="fg" id="${p}-d${i}" x="${x + REG.x + (i + 0.5) * REG.w}" y="${y + REG.y + 41}">0</text>`).join("")}
<text class="sm" x="${x + REG.x + 40}" y="${y + CENT.y + 21}">TOKENS</text><text class="ct" id="${p}-c" x="${x + CENT.x + CENT.w / 2}" y="${y + CENT.y + 23}">0.00¢</text>
${hand("hr", -1)}${hand("hw", 1)}
<text class="sm" x="${x - DIAL.x}" y="${y + DIAL.y + DIAL.r + 18}" id="${p}-lr">READ</text><text class="sm" x="${x + DIAL.x}" y="${y + DIAL.y + DIAL.r + 18}" id="${p}-lw">WRITTEN</text>
<g clip-path="url(#${p}-dc)" class="rim"><path id="${p}-rim" d="${rim}"/><path class="mk" id="${p}-mk" d="M${x + DISC.x - 20},${y + DISC.y}v${DISC.h}"/></g></g>
<g class="two" id="${p}-two"><text class="nm" x="${u}" y="${y - 104}">FINISHED</text><text class="nm" x="${u}" y="${y - 82}">AND CHECKED</text><text class="big" id="${p}-n" data-layout-allow-overlap x="${u}" y="${y + 80}">0</text><text class="nm" x="${u}" y="${y + 116}" id="${p}-jobs">JOBS</text></g>
</svg></div></div>`;
};

/** Everything that runs in the left meter, from the film's own clock, so that a frame takes over
 *  where the last one stopped. Runs in the page (withKit): G is WG. */
export function wallRuns(tl, S, T, k, p) {
  const $ = (s) => document.getElementById(p + "-" + s);
  const t1 = k.word(k.seg["15"], "in"), o = { p: 0 };
  const digits = [0, 1, 2, 3, 4, 5].map((i) => $("d" + i)), cents = $("c");
  const { M1, DIAL, USED, LOOP } = G;
  const show = () => {
    const t = S + o.p * T, v = Math.max(0, Math.min(1, (t - 0.3) / (t1 - 0.3)));
    const n = String(Math.round(USED.all * v)).padStart(6, "0");
    digits.forEach((e, i) => { if (e.textContent !== n[i]) e.textContent = n[i]; });
    if (cents) cents.textContent = (USED.cents * v).toFixed(2) + "¢";
    const turn = (id, a, s) => $(id).setAttribute("transform", `rotate(${(a % 360).toFixed(1)} ${M1.x + s * DIAL.x} ${M1.y + DIAL.y})`);
    turn("hr", ((USED.read * v) / 2000) * 360, -1);
    turn("hw", ((USED.wrote * v) / 100) * 360, 1);
    $("flow").setAttribute("transform", `translate(${((t * 84) % LOOP).toFixed(1)} 0)`);
    $("rim").setAttribute("transform", `translate(${((t * 52) % 8).toFixed(2)} 0)`);
    $("mk").setAttribute("transform", `translate(${((t * 52) % 170).toFixed(1)} 0)`);
  };
  show();
  tl.fromTo(o, { p: 0 }, { p: 1, duration: T, ease: "none", onUpdate: show }, S);
}

// ---------------------------------------------------------------- the same wall, small
// At the top of the screen, beside the counter, in every frame between the big ones: the left
// meter's hand goes round, and the right place is empty until frame 15. It arrives by shrinking
// from the big wall's two places and goes back to them.
export const MINI = { a: [1402, 98], b: [1488, 98], r: 33 };
const FLY = 0.95; // how long the small wall lives on into the frame where the big one returns
export const miniCss = (id) => `
#${id} { position: absolute; inset: 0; pointer-events: none; }
#${id} svg { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--ink2); stroke-linecap: round; stroke-linejoin: round; }
#${id} svg * { vector-effect: non-scaling-stroke; }
#${id} .m { stroke-width: 2.4; } #${id} .d { stroke-width: 1.2; } #${id} .h { stroke: var(--ink); stroke-width: 2.8; }
#${id} .gap { stroke: var(--link); stroke-width: 2.4; stroke-dasharray: 7.4 6.4; stroke-linecap: butt; }
#${id} .in { stroke: var(--link); stroke-width: 2.6; } #${id} .in2 { stroke: var(--link); stroke-width: 1.2; }
#${id} text { stroke: none; fill: var(--link); font: var(--display-w) 47px/1 var(--display); text-anchor: middle; }`;
export const mini = (id, from, to, second) => {
  const r = MINI.r, at = ([x, y]) => `transform="translate(${x} ${y})"`;
  const tick = Array.from({ length: 12 }, (_, i) => { const t = (i * Math.PI) / 6; return `M${r1(24 * Math.sin(t))},${r1(-24 * Math.cos(t))}L${r1(20 * Math.sin(t))},${r1(-20 * Math.cos(t))}`; }).join("");
  const neck = `<path class="m" d="M-14,30V42M14,30V42"/>`;
  return `<div id="${id}" class="clip" data-start="${from}" data-duration="${+(to - from + FLY).toFixed(3)}" data-track-index="2"><svg id="${id}-v" viewBox="0 0 1920 1080"><path class="m" id="${id}-p" d="M1352,140H1538M1352,147H1538"/>
<g id="${id}-a" ${at(MINI.a)}>${neck}<circle class="m" r="${r}"/><circle class="d" r="${r - 6}"/><path class="d" d="${tick}"/><g id="${id}-h"><path class="h" d="M0,6V-18"/></g><circle r="3" style="fill:var(--ink);stroke:none"/></g>
<g id="${id}-b" ${at(MINI.b)}>${neck}${second ? `<circle class="in" r="${r}"/><circle class="in2" r="${r - 6}"/><text y="16">3</text>` : `<circle class="gap" r="${r}"/>`}</g></svg></div>`;
};
/** In the page: the small wall flies in from the big one's two places at \`from\`, its hand goes
 *  round all the time, and at \`to\` it flies back. */
export function miniRuns(tl, id, from, to) {
  const $ = (s) => document.getElementById(id + "-" + s);
  if (!$("v")) return;
  const mix = (a, b, q) => a + (b - a) * q, num = $("b").querySelector("text"), set = (q) => {
    // its 3 lands exactly on the big meter's 3
    if (num) { num.style.fontSize = mix(47, (184 * 33) / 178, q).toFixed(2) + "px"; num.setAttribute("y", mix(16, (80 * 33) / 178, q).toFixed(2)); }
    const s = mix(1, 178 / 33, q).toFixed(4);
    $("a").setAttribute("transform", `translate(${mix(1402, 352, q).toFixed(2)} ${mix(98, 408, q).toFixed(2)}) scale(${s})`);
    $("b").setAttribute("transform", `translate(${mix(1488, 1568, q).toFixed(2)} ${mix(98, 408, q).toFixed(2)}) scale(${s})`);
    const x0 = mix(1352, 60, q).toFixed(1), x1 = mix(1538, 1860, q).toFixed(1);
    $("p").setAttribute("d", `M${x0},${mix(140, 612, q).toFixed(1)}H${x1}M${x0},${mix(147, 638, q).toFixed(1)}H${x1}`);
  };
  const a = { q: 1 }, b = { q: 0 }, o = { p: 0 };
  tl.fromTo(a, { q: 1 }, { q: 0, duration: 0.9, ease: "power3.inOut", onUpdate: () => set(a.q) }, from);
  tl.fromTo(b, { q: 0 }, { q: 1, duration: 0.8, ease: "power3.inOut", immediateRender: false, onUpdate: () => set(b.q) }, to);
  tl.fromTo($("v"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, to + 0.68);
  const turn = () => $("h").setAttribute("transform", `rotate(${(((from + o.p * (to + 0.95 - from)) * 60) % 360).toFixed(1)})`);
  turn();
  tl.fromTo(o, { p: 0 }, { p: 1, duration: to + 0.95 - from, ease: "none", onUpdate: turn }, from);
}
