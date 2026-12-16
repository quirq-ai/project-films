// The booth, as the night chapter uses it: always in the same place, with the figure's tag (its
// program) above its head and its number on the base. Only what a frame is about moves.
import { BOOTH, box, keyedCss, on } from "./_mount.mjs";
import { BASE, CX, FR, WIN, winEdge } from "../../assets/plates/src/booth-geo.mjs";

export const S = BOOTH.s;
const [cx, by] = on(BOOTH, [CX, BASE + 43]), [, ty] = on(BOOTH, [CX, 218]);
const L = 462, R = 1458; // where the side columns end and begin

export const boothCss = (sc) => `${keyedCss(sc)}
${sc} .pw { position: absolute; ${box(BOOTH)}; }
${sc} .plate-booth [class*="K-view"] { color: var(--ink2); }
${sc} .plate-booth [class*="K-sh-"] { color: var(--link); }
${sc} .plate-booth [class*="K-sh-"] .back { stroke: none; fill: var(--bg); }
${sc} .plate-booth .K-old { color: var(--ink2); }
${sc} .plate-booth .K-key-keep, ${sc} .plate-booth .K-cable, ${sc} .plate-booth .K-plug { color: var(--link); }
${sc} .plate-booth [class*="K-gate"] .back { stroke: none; }
${sc} .plate-booth .K-sh { color: var(--link); }
${sc} .num { position: absolute; left: ${cx - 126}px; top: ${by - 27}px; width: 252px; text-align: center; font: var(--display-w) 54px/1 var(--display); color: var(--ink); font-variant-numeric: tabular-nums; }
${sc} .who { position: absolute; left: ${cx - 130}px; top: ${ty}px; width: 260px; display: grid; place-items: center; }
${sc} .who span { grid-area: 1 / 1; padding: 10px 18px 11px; border: 2px solid var(--ink); border-radius: 8px; background: var(--bg); font: 600 25px/1 "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); white-space: nowrap; }
${sc} .who span.hot { border-color: var(--link); color: var(--link); padding-left: 34px; padding-right: 34px; }
${sc} .hd { position: absolute; left: 118px; top: 196px; font: var(--display-w) 56px/1 var(--display); color: var(--ink); white-space: nowrap; }
${sc} .hn { position: absolute; top: 218px; font: italic var(--serif-w) 31px/1.2 var(--serif); color: var(--ink2); white-space: nowrap; }
${sc} .wl { position: absolute; width: 340px; }
${sc} .wl.l { left: ${L - 340}px; text-align: right; }
${sc} .wl.r { left: ${R}px; text-align: left; }
${sc} .wl b { display: block; font: var(--display-w) 46px/1 var(--display); color: var(--ink); white-space: nowrap; }
${sc} .wl span { display: block; margin-top: 8px; font: 400 19px/1.25 "JetBrains Mono", monospace; letter-spacing: .3px; color: var(--link); white-space: nowrap; }
${sc} .wl i { display: block; margin-top: 10px; font: italic var(--serif-w) 27px/1.27 var(--serif); color: var(--ink2); }
`;

/** The plate, the figure's number and its tags. tags: [[id, text, hot]] */
export const booth = (ctx, p, { num = "92942", tags = [] } = {}) => `<div class="pw" id="${p}-pw">${ctx.plate("booth")}</div>
<div class="num" id="${p}-num" data-layout-allow-overlap>${num}</div>
<div class="who" id="${p}-who">${tags.map(([id, t, hot]) => `<span id="${p}-${id}"${hot ? ' class="hot"' : ""} data-layout-allow-overlap>${t}</span>`).join("")}</div>`;

/** Where a window's label goes: its side, its middle on the screen, and the line that joins them. */
export const win = (k) => {
  const [x, y] = on(BOOTH, winEdge(k)), s = WIN[k][0];
  return { side: s < 0 ? "l" : "r", y, line: s < 0 ? `M${L + 10},${y}H${x + 6}` : `M${R - 10},${y}H${x - 6}` };
};
export const JAMB = { l: on(BOOTH, [FR.x0 - 8, 0])[0], r: on(BOOTH, [FR.x1 + 8, 0])[0] };
