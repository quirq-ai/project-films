// The night round's lantern, shared by frames 16 to 19: a rail over the crates and a lantern on
// a runner. It is drawn over crate 1; STOPS are the moves that bring it over each crate.
import { FILES } from "./_stage.mjs";

export const STOPS = FILES.map((f) => f.cx - FILES[0].cx);
export const HOME = -118;
const X = FILES[0].cx, R = 330;

export const lampCss = (sc) => `
${sc} .rail .K, ${sc} .lamp [class^="L-"] { display: none; }
${sc} .rail .L-det { color: var(--ink2); }
${sc} .lamp { position: absolute; left: 0; top: 0; width: 1600px; height: 1000px; }
${sc} .glow { position: absolute; left: ${X - R}px; top: ${480 - R}px; width: ${2 * R}px; height: ${2 * R}px; border-radius: 50%; background: radial-gradient(closest-side, color-mix(in oklab, var(--ink) 30%, transparent), color-mix(in oklab, var(--ink) 13%, transparent) 38%, color-mix(in oklab, var(--ink) 4%, transparent) 72%, transparent); }
${sc} svg .cap { fill: color-mix(in oklab, var(--ink) 16%, var(--bg)); }
${sc} svg .glass { fill: color-mix(in oklab, var(--ink) 10%, var(--bg)); }
`;
export const rail = (ctx, p) => `<div class="st rail" id="${p}-rail">${ctx.plate("lantern")}</div>`;
export const lamp = (ctx, p) => `<div class="lamp" id="${p}-lamp"><div class="glow" id="${p}-glow"></div><div class="st">${ctx.plate("lantern")}</div></div>`;
