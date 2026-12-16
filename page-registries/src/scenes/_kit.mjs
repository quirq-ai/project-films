// Shared by the scenes: the two gates' fixed places on screen, paper tags on strings, small marks.
// Everything is drawn in screen pixels, in one <svg class="over"> that covers the frame.
import { FAMOUS, NAMES, ROAD } from "../../assets/plates/src/shore-geo.mjs";
import { PLAN } from "./_shore.mjs";

/** A point of the plan, on screen. */
export const S2 = ([x, y]) => [+(PLAN.x + x).toFixed(1), +(PLAN.y + y).toFixed(1)];
export const ROAD_AT = S2(ROAD), FAMOUS_AT = S2(FAMOUS);
const CH = 0.6; // JetBrains Mono: one letter is 0.6 of its size

/** A paper tag: the label of a thing. `side` is the end with the hole: "r", "l" or "t". */
export function tag({ id = "", x, y, text, side = "r", size = 24, h = 50, w, cls = "", sub = "" }) {
  const W = w ?? Math.round(text.length * size * CH + (side === "t" ? 44 : 62)), c = 13;
  const hole = side === "r" ? [x + W - 19, y + h / 2] : side === "l" ? [x + 19, y + h / 2] : [x + W / 2, y + 13];
  const p = side === "r" ? `M${x},${y}H${x + W - c}L${x + W},${y + c}V${y + h - c}L${x + W - c},${y + h}H${x}Z`
    : side === "l" ? `M${x + c},${y}H${x + W}V${y + h}H${x + c}L${x},${y + h - c}V${y + c}Z`
    : `M${x + c},${y}H${x + W - c}L${x + W},${y + c}V${y + h}H${x}V${y + c}Z`;
  const tx = side === "r" ? x + 18 : side === "l" ? x + 40 : x + W / 2, ty = side === "t" ? y + h - (sub ? 34 : 14) : y + h / 2 + size * 0.34;
  const anchor = side === "t" ? ' text-anchor="middle"' : "";
  return {
    hole, w: W, h,
    svg: `<g class="tag ${cls}"${id ? ` id="${id}"` : ""}><path class="tg" d="${p}"/><circle class="th" cx="${hole[0]}" cy="${hole[1]}" r="4.6"/><text class="tt" x="${tx}" y="${ty}" font-size="${size}"${anchor}>${text}</text>${sub}</g>`,
  };
}
/** A string from a to b that hangs a little. */
export const string = (a, b, sag = 12, id = "") => `<path class="str dr" pathLength="100"${id ? ` id="${id}"` : ""} d="M${a.join(",")}Q${((a[0] + b[0]) / 2).toFixed(1)},${((a[1] + b[1]) / 2 + sag).toFixed(1)} ${b.join(",")}"/>`;
/** The two gates' tags on the plan: under their names, on a string to the right. */
const under = (n, id, text) => tag({ id, x: PLAN.x + n.x - (text.length * 13.2 + 62), y: PLAN.y + n.y + 14, text, size: 22, h: 44 });
export const roadTag = (id, text = "ceremonial gate") => under(NAMES.road, id, text);
export const famousTag = (id, text = "building") => under(NAMES.famous, id, text);
/** The two names by themselves, for a frame whose picture is not the engraved plan. */
export const names = (id) => `<g id="${id}">${Object.values(NAMES).map((n) => `<path class="nl" d="M${S2(n.from)}L${S2(n.to)}"/><text class="nt" x="${PLAN.x + n.x}" y="${PLAN.y + n.y}" text-anchor="end">${n.text}</text>`).join("")}</g>`;
/** A small clearing under a sign, so that the lines of the plan stay out of it. */
export const clearing = ([x, y], r = 19) => `<circle class="clr" cx="${x}" cy="${y}" r="${r}"/>`;

export const kitCss = (s) => `
${s} .over { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: none; }
${s} .over .dr { stroke-dasharray: 100 110; stroke-linecap: round; }
${s} .tg { fill: var(--surface); stroke: var(--ink); stroke-width: 2; stroke-linejoin: round; }
${s} .th { fill: var(--bg); stroke: var(--ink); stroke-width: 1.8; }
${s} .tt { fill: var(--ink); font-family: "JetBrains Mono", monospace; font-weight: 500; }
${s} .str { stroke: var(--ink); stroke-width: 1.8; }
${s} .clr { fill: var(--bg); }
${s} .acc .tg, ${s} .acc .th { stroke: var(--link); } ${s} .acc .tt { fill: var(--link); }
${s} .sg { color: var(--ink); }
${s} .hot .sg, ${s} .sg.hot { color: var(--link); }
${s} .ringd { stroke: var(--link); stroke-width: 2.4; stroke-linecap: butt; }
${s} .row { position: absolute; background: color-mix(in oklab, var(--link) 13%, transparent); box-shadow: inset 0 0 0 2.4px var(--link); }
${s} .sp { position: absolute; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--ink2); white-space: nowrap; }
`;
/** A dashed ring: an empty place that waits. As many strokes as fit, so that it closes. */
export const dashRing = ([cx, cy], r, id = "", n = 16) => `<path class="ringd"${id ? ` id="${id}"` : ""} d="${Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * Math.PI, b = a + (Math.PI / n) * 1.1; return `M${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}A${r},${r} 0 0 1 ${(cx + r * Math.cos(b)).toFixed(1)},${(cy + r * Math.sin(b)).toFixed(1)}`; }).join("")}"/>`;

// ------------------------------------------------------------------ what the key has drawn on the plan
import { BENCH_SIGNS, FENCE_GATES, TOILETS } from "../../assets/plates/src/shore-geo.mjs";
import { sign } from "../../assets/plates/src/signs.mjs";
const SZ = 34;
const one = (kind, p, s, cls) => { const P = S2(p), Q = S2(s ?? p), far = Math.hypot(P[0] - Q[0], P[1] - Q[1]) > 4; return `<g class="th-${kind}">${far ? `<path class="tie" d="M${P}L${Q}"/><circle class="pt" cx="${P[0]}" cy="${P[1]}" r="2.6"/>` : ""}<circle class="clr" cx="${Q[0]}" cy="${Q[1]}" r="${kind === "fence" ? 15 : 19}"/>${sign(kind, Q[0], Q[1], kind === "fence" ? 24 : SZ, cls)}</g>`; };
export const benches = (cls = "") => BENCH_SIGNS.map(([p, s]) => one("bench", p, s, cls)).join("");
export const toilets = (cls = "") => TOILETS.map((p, i) => one("toilets", p, i ? [p[0] + 4, p[1] - 26] : [p[0] + 24, p[1] + 16], cls)).join("");
export const fences = (cls = "") => FENCE_GATES.map((p) => one("fence", p, null, cls)).join("");
/** The sign for a ceremonial gate at one of the two gates. */
export const gateSign = (at, id, cls = "hot", size = 40) => `<g id="${id}"><circle class="clr" cx="${at[0]}" cy="${at[1]}" r="${size * 0.64}"/>${sign("cgate", at[0], at[1], size, cls)}</g>`;
export const thingsCss = (s) => `
${s} .nl { stroke: var(--ink); stroke-width: 1.5; } ${s} .nt { fill: var(--ink); font: 500 17px "JetBrains Mono", monospace; letter-spacing: 2.5px; }
${s} .tie { stroke: var(--ink); stroke-width: 1.4; } ${s} .pt { fill: var(--ink); }
`;
